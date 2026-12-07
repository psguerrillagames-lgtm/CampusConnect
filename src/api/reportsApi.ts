import { CampusItem, ItemCategory } from '../types';

export interface CreateReportPayload {
  title: string;
  status: 'lost' | 'found';
  category: ItemCategory;
  location: string;
  reportedDateISO: string;
  description: string;
  contactEmail: string;
  imageUrl?: string;
}

export async function fetchCampusReports(): Promise<CampusItem[]> {
  const res = await fetch('/api/reports');
  if (!res.ok) {
    throw new Error('Failed to load campus reports.');
  }
  const data = (await res.json()) as { items?: CampusItem[] };
  return Array.isArray(data.items) ? data.items : [];
}

export async function createCampusReport(
  payload: CreateReportPayload
): Promise<CampusItem> {
  const res = await fetch('/api/reports', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Could not submit report.');
  }
  return data as CampusItem;
}

export async function toggleReportStatus(id: string): Promise<CampusItem> {
  const res = await fetch(`/api/reports/${encodeURIComponent(id)}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({}),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Could not update report status.');
  }
  return data as CampusItem;
}

export async function sendHandoffNote(id: string, note: string): Promise<void> {
  const res = await fetch(`/api/reports/${encodeURIComponent(id)}/handoff`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ note }),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || 'Could not send handoff note.');
  }
}
