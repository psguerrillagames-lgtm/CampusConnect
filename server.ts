import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import {
  INITIAL_CAMPUS_ITEMS,
  getFallbackIconForCategory,
  getRelatedItems,
} from './src/data/campusItems.ts';
import type { CampusItem, ItemCategory, ReportStatus } from './src/types.ts';

const ALLOWED_STATUSES = new Set<ReportStatus>(['lost', 'found', 'returned']);
const ALLOWED_REPORT_TYPES = new Set<'lost' | 'found'>(['lost', 'found']);
const ALLOWED_CATEGORIES = new Set<ItemCategory>([
  'electronics',
  'id-keys',
  'books-notes',
  'bags-bottles',
  'other',
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SAFE_DATA_IMAGE_REGEX =
  /^data:image\/(png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/;
const MAX_IMAGE_DATA_LENGTH = 2_200_000;

interface HandoffNote {
  id: string;
  reportId: string;
  note: string;
  createdAt: string;
}

class ValidationError extends Error {
  public readonly statusCode = 400;
  constructor(message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

class NotFoundError extends Error {
  public readonly statusCode = 404;
  constructor(message: string) {
    super(message);
    this.name = 'NotFoundError';
  }
}

function sanitizeText(value: unknown, fieldName: string, maxLen: number): string {
  if (typeof value !== 'string') {
    throw new ValidationError(`${fieldName} must be a string.`);
  }
  const trimmed = value.trim();
  if (trimmed.length === 0) {
    throw new ValidationError(`${fieldName} is required.`);
  }
  if (trimmed.length > maxLen) {
    throw new ValidationError(`${fieldName} exceeds maximum length of ${maxLen}.`);
  }
  return trimmed;
}

function validateOptionalImageUrl(value: unknown): string | undefined {
  if (value === undefined || value === null || value === '') return undefined;
  if (typeof value !== 'string') {
    throw new ValidationError('Image URL must be a string.');
  }
  const trimmed = value.trim();
  if (trimmed.length > MAX_IMAGE_DATA_LENGTH) {
    throw new ValidationError('Uploaded image is too large (max ~1.5MB).');
  }
  if (SAFE_DATA_IMAGE_REGEX.test(trimmed)) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.toLowerCase();
    const isPrivateHost =
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      host.startsWith('169.254.') ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(host);
    if (parsed.protocol === 'https:' && !isPrivateHost) {
      return trimmed;
    }
  } catch {
    // Invalid URL
  }
  throw new ValidationError('Invalid image format. Upload a PNG, JPG, or WEBP image.');
}

/**
 * In-memory Repository + Service mirroring the Java Spring Boot architecture
 * in /backend-java (Generic Repository -> Service -> SmartMatchEngine -> REST Controller).
 */
class CampusReportRepository {
  private readonly store = new Map<string, CampusItem>();
  private readonly handoffNotes = new Map<string, HandoffNote[]>();

  constructor(seed: CampusItem[]) {
    for (const item of seed) {
      this.store.set(item.id, { ...item });
    }
  }

  findAll(): CampusItem[] {
    return Array.from(this.store.values());
  }

  findById(id: string): CampusItem | undefined {
    return this.store.get(id);
  }

  save(item: CampusItem): CampusItem {
    // Insert newest first by rebuilding map order if new
    if (!this.store.has(item.id)) {
      const entries = Array.from(this.store.entries());
      this.store.clear();
      this.store.set(item.id, item);
      for (const [k, v] of entries) {
        this.store.set(k, v);
      }
    } else {
      this.store.set(item.id, item);
    }
    return item;
  }

  addHandoffNote(reportId: string, note: HandoffNote): HandoffNote {
    const existing = this.handoffNotes.get(reportId) ?? [];
    existing.push(note);
    this.handoffNotes.set(reportId, existing);
    return note;
  }
}

class CampusReportService {
  constructor(private readonly repository: CampusReportRepository) {}

  listReports(filters: {
    status?: string;
    category?: string;
    q?: string;
  }): CampusItem[] {
    const all = this.repository.findAll();
    const status = filters.status?.toLowerCase().trim();
    const category = filters.category?.toLowerCase().trim();
    const query = filters.q?.toLowerCase().trim();

    return all.filter((item) => {
      const matchesStatus =
        !status || status === 'all' || item.status === status;
      const matchesCategory =
        !category || category === 'all' || item.category === category;
      const matchesQuery =
        !query ||
        `${item.title} ${item.location} ${item.shortLocation} ${item.shortDescription} ${item.fullDescription}`
          .toLowerCase()
          .includes(query);
      return matchesStatus && matchesCategory && matchesQuery;
    });
  }

  getReportById(id: string): CampusItem {
    const found = this.repository.findById(id);
    if (!found) {
      throw new NotFoundError(`Campus report '${id}' not found.`);
    }
    return found;
  }

  getSmartMatches(id: string): CampusItem[] {
    const target = this.getReportById(id);
    return getRelatedItems(target, this.repository.findAll());
  }

  createReport(payload: Record<string, unknown>): CampusItem {
    const title = sanitizeText(payload.title, 'Title', 120);
    const location = sanitizeText(payload.location, 'Location', 140);
    const description = sanitizeText(payload.description, 'Description', 1000);
    const contactEmail = sanitizeText(payload.contactEmail, 'Contact email', 120);
    const reportedDateISO = sanitizeText(payload.reportedDateISO, 'Date', 20);

    if (!EMAIL_REGEX.test(contactEmail)) {
      throw new ValidationError('Please provide a valid contact email address.');
    }

    const reportType = payload.status;
    if (
      typeof reportType !== 'string' ||
      !ALLOWED_REPORT_TYPES.has(reportType as 'lost' | 'found')
    ) {
      throw new ValidationError("Report type must be either 'lost' or 'found'.");
    }

    const category = payload.category;
    if (
      typeof category !== 'string' ||
      !ALLOWED_CATEGORIES.has(category as ItemCategory)
    ) {
      throw new ValidationError('Please choose a valid item category.');
    }

    const imageUrl = validateOptionalImageUrl(payload.imageUrl);
    const id = `report-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const shortLocation = location.split(',')[0].trim() || location;
    const shortDescription =
      description.length > 95 ? `${description.slice(0, 92)}...` : description;

    const newItem: CampusItem = {
      id,
      title,
      status: reportType as 'lost' | 'found',
      originalStatus: reportType as 'lost' | 'found',
      category: category as ItemCategory,
      location,
      shortLocation,
      dateLabel: 'Just now',
      reportedTimeLabel: `Reported ${reportedDateISO} · Just now`,
      reportedDateISO,
      shortDescription,
      fullDescription: description,
      contactEmail,
      deskInfo: 'Student Welfare Desk · Ground Floor',
      imageUrl,
      imageAlt: title,
      fallbackIcon: getFallbackIconForCategory(category as ItemCategory),
      isUserSubmitted: true,
    };

    return this.repository.save(newItem);
  }

  updateStatus(id: string, requestedStatus?: unknown): CampusItem {
    const item = this.getReportById(id);
    let nextStatus: ReportStatus;
    if (
      typeof requestedStatus === 'string' &&
      ALLOWED_STATUSES.has(requestedStatus as ReportStatus)
    ) {
      nextStatus = requestedStatus as ReportStatus;
    } else {
      nextStatus = item.status === 'returned' ? item.originalStatus : 'returned';
    }
    const updated: CampusItem = { ...item, status: nextStatus };
    return this.repository.save(updated);
  }

  submitHandoffNote(id: string, payload: Record<string, unknown>): HandoffNote {
    this.getReportById(id);
    const note = sanitizeText(payload.note, 'Handoff note', 500);
    const record: HandoffNote = {
      id: `note-${Date.now()}`,
      reportId: id,
      note,
      createdAt: new Date().toISOString(),
    };
    return this.repository.addHandoffNote(id, record);
  }
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '3mb' }));

  const repository = new CampusReportRepository(INITIAL_CAMPUS_ITEMS);
  const reportService = new CampusReportService(repository);

  // REST API routes (mirrors backend-java CampusReportController)
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', service: 'atria-campusconnect-api' });
  });

  app.get('/api/reports', (req: Request, res: Response) => {
    const status = typeof req.query.status === 'string' ? req.query.status : undefined;
    const category =
      typeof req.query.category === 'string' ? req.query.category : undefined;
    const q = typeof req.query.q === 'string' ? req.query.q : undefined;
    const reports = reportService.listReports({ status, category, q });
    res.json({ items: reports, total: reports.length });
  });

  app.get('/api/reports/:id', (req: Request, res: Response, next: NextFunction) => {
    try {
      const report = reportService.getReportById(String(req.params.id));
      res.json(report);
    } catch (err) {
      next(err);
    }
  });

  app.get(
    '/api/reports/:id/matches',
    (req: Request, res: Response, next: NextFunction) => {
      try {
        const matches = reportService.getSmartMatches(String(req.params.id));
        res.json({ matches });
      } catch (err) {
        next(err);
      }
    }
  );

  app.post('/api/reports', (req: Request, res: Response, next: NextFunction) => {
    try {
      const body =
        req.body && typeof req.body === 'object'
          ? (req.body as Record<string, unknown>)
          : {};
      const created = reportService.createReport(body);
      res.status(201).json(created);
    } catch (err) {
      next(err);
    }
  });

  app.patch(
    '/api/reports/:id/status',
    (req: Request, res: Response, next: NextFunction) => {
      try {
        const body =
          req.body && typeof req.body === 'object'
            ? (req.body as Record<string, unknown>)
            : {};
        const updated = reportService.updateStatus(
          String(req.params.id),
          body.status
        );
        res.json(updated);
      } catch (err) {
        next(err);
      }
    }
  );

  app.post(
    '/api/reports/:id/handoff',
    (req: Request, res: Response, next: NextFunction) => {
      try {
        const body =
          req.body && typeof req.body === 'object'
            ? (req.body as Record<string, unknown>)
            : {};
        const record = reportService.submitHandoffNote(String(req.params.id), body);
        res.status(201).json(record);
      } catch (err) {
        next(err);
      }
    }
  );

  // Centralized API error handler (mirrors Java @RestControllerAdvice)
  app.use(
    '/api',
    (err: unknown, _req: Request, res: Response, _next: NextFunction) => {
      if (err instanceof ValidationError || err instanceof NotFoundError) {
        res.status(err.statusCode).json({ error: err.message });
        return;
      }
      res.status(500).json({ error: 'An unexpected server error occurred.' });
    }
  );

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CampusConnect server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
