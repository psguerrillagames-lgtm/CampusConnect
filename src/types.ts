export type ReportStatus = 'lost' | 'found' | 'returned';

export type ItemCategory =
  | 'electronics'
  | 'id-keys'
  | 'books-notes'
  | 'bags-bottles'
  | 'other';

export type AppView = 'home' | 'browse' | 'details' | 'report' | 'my-reports';

export interface CampusItem {
  id: string;
  title: string;
  status: ReportStatus;
  originalStatus: 'lost' | 'found';
  category: ItemCategory;
  location: string;
  shortLocation: string;
  dateLabel: string;
  reportedTimeLabel: string;
  reportedDateISO: string;
  shortDescription: string;
  fullDescription: string;
  contactEmail: string;
  deskInfo: string;
  imageUrl?: string;
  imageAlt?: string;
  fallbackIcon: string;
  isUserSubmitted?: boolean;
}

export const CATEGORY_LABELS: Record<ItemCategory, string> = {
  electronics: 'Electronics',
  'id-keys': 'ID & Keys',
  'books-notes': 'Books & Lab Notes',
  'bags-bottles': 'Bags & Bottles',
  other: 'Other',
};

export const REPORT_CATEGORY_OPTIONS: { value: ItemCategory; label: string }[] = [
  { value: 'electronics', label: 'Electronics' },
  { value: 'id-keys', label: 'ID & Keys' },
  { value: 'books-notes', label: 'Books & Lab Notes' },
  { value: 'bags-bottles', label: 'Bags & Water Bottles' },
  { value: 'other', label: 'Other' },
];
