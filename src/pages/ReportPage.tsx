import { useState } from 'react';
import { getFallbackIconForCategory } from '../data/campusItems';
import {
  CampusItem,
  ItemCategory,
  REPORT_CATEGORY_OPTIONS,
} from '../types';

interface ReportPageProps {
  onSubmitReport: (item: CampusItem) => Promise<string>;
  onBrowseReports: () => void;
  onViewCreatedItem: (id: string) => void;
}

interface FormErrors {
  title?: boolean;
  category?: boolean;
  date?: boolean;
  location?: boolean;
  description?: boolean;
  email?: boolean;
}

export function ReportPage({
  onSubmitReport,
  onBrowseReports,
  onViewCreatedItem,
}: ReportPageProps) {
  const [reportType, setReportType] = useState<'lost' | 'found'>('lost');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ItemCategory | ''>('');
  const [date, setDate] = useState('2026-12-07');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [email, setEmail] = useState('');
  const [fileName, setFileName] = useState('');
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | undefined>(
    undefined
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedItemId, setSubmittedItemId] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setFileName('');
      setImagePreviewUrl(undefined);
      return;
    }
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImagePreviewUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {
      title: !title.trim(),
      category: !category,
      date: !date.trim(),
      location: !location.trim(),
      description: !description.trim(),
      email: !email.trim() || !email.includes('@'),
    };

    setErrors(nextErrors);
    const hasError = Object.values(nextErrors).some(Boolean);
    if (hasError || !category) return;

    setSubmitting(true);
    const id = `report-${Date.now()}`;
    const trimmedLocation = location.trim();
    const shortLoc = trimmedLocation.split(',')[0].trim() || trimmedLocation;
    const trimmedDesc = description.trim();
    const shortDesc =
      trimmedDesc.length > 95 ? `${trimmedDesc.slice(0, 92)}...` : trimmedDesc;

    const newItem: CampusItem = {
      id,
      title: title.trim(),
      status: reportType,
      originalStatus: reportType,
      category,
      location: trimmedLocation,
      shortLocation: shortLoc,
      dateLabel: 'Just now',
      reportedTimeLabel: `Reported ${date} · Just now`,
      reportedDateISO: date,
      shortDescription: shortDesc,
      fullDescription: trimmedDesc,
      contactEmail: email.trim(),
      deskInfo: 'Student Welfare Desk · Ground Floor',
      imageUrl: imagePreviewUrl,
      imageAlt: title.trim(),
      fallbackIcon: getFallbackIconForCategory(category),
      isUserSubmitted: true,
    };

    try {
      const createdId = await onSubmitReport(newItem);
      setSubmittedItemId(createdId);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setReportType('lost');
    setTitle('');
    setCategory('');
    setDate('2026-12-07');
    setLocation('');
    setDescription('');
    setEmail('');
    setFileName('');
    setImagePreviewUrl(undefined);
    setErrors({});
    setSubmittedItemId(null);
  };

  if (submittedItemId) {
    return (
      <div className="max-w-2xl w-full mx-auto px-gutter-md md:px-gutter-lg py-section animate-page-enter">
        <section
          id="success-card"
          className="bg-surface-container-lowest rounded-md border border-outline-variant p-gutter-xl shadow-sm text-center flex flex-col items-center gap-gutter-md animate-page-enter"
        >
          <span className="w-14 h-14 rounded-full bg-found-container text-on-found-container flex items-center justify-center">
            <span className="material-symbols-outlined text-[28px]" aria-hidden="true">
              check_circle
            </span>
          </span>
          <h1 className="font-headline text-[24px] leading-8 tracking-[-0.4px] font-bold text-on-surface">
            Report submitted
          </h1>
          <p className="font-body text-[15px] leading-[23px] text-on-surface-variant max-w-md">
            Your report is now listed on Atria CampusConnect. Other students can view it in Browse Reports.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-sm">
            <button
              type="button"
              onClick={onBrowseReports}
              className="cursor-target min-h-[44px] inline-flex items-center justify-center px-gutter-lg rounded-md bg-primary text-on-primary font-label text-[14px] font-semibold hover:bg-primary-container transition-colors whitespace-nowrap"
            >
              Browse reports
            </button>
            <button
              type="button"
              onClick={() => onViewCreatedItem(submittedItemId)}
              className="cursor-target min-h-[44px] inline-flex items-center justify-center px-gutter-lg rounded-md bg-surface-container-lowest border border-outline-variant text-on-surface font-label text-[14px] font-semibold hover:border-amber transition-colors whitespace-nowrap"
            >
              View report
            </button>
            <button
              id="reset-form-btn"
              type="button"
              onClick={handleReset}
              className="cursor-target min-h-[44px] inline-flex items-center justify-center px-gutter-lg rounded-md bg-surface-container-low text-on-surface font-label text-[14px] font-semibold hover:bg-surface-container transition-colors whitespace-nowrap"
            >
              Submit another
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="max-w-2xl w-full mx-auto px-gutter-md md:px-gutter-lg py-section animate-page-enter">
      <section
        id="form-card"
        className="bg-surface-container-lowest rounded-md border border-outline-variant p-gutter-lg md:p-gutter-xl shadow-sm"
      >
        <header className="mb-gutter-xl">
          <h1 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] tracking-[-0.5px] md:tracking-[-0.75px] font-bold text-on-surface">
            Report a lost or found item
          </h1>
          <p className="font-body text-[15px] leading-[23px] text-on-surface-variant mt-gutter-xs">
            All reports are visible to verified Atria students and faculty.
          </p>
        </header>

        <form id="report-form" noValidate onSubmit={handleSubmit} className="flex flex-col gap-gutter-lg">
          {/* Type */}
          <div>
            <span className="block font-label text-[13px] leading-[18px] font-semibold text-on-surface-variant mb-gutter-sm">
              Report type *
            </span>
            <div
              role="tablist"
              aria-label="Report type"
              className="grid grid-cols-2 p-1 rounded-md bg-surface-container-low border border-outline-variant gap-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={reportType === 'lost'}
                onClick={() => setReportType('lost')}
                className={`cursor-target min-h-[44px] rounded-sm font-label text-[14px] font-semibold transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber ${
                  reportType === 'lost'
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Lost Item
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={reportType === 'found'}
                onClick={() => setReportType('found')}
                className={`cursor-target min-h-[44px] rounded-sm font-label text-[14px] font-semibold transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber ${
                  reportType === 'found'
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Found Item
              </button>
            </div>
          </div>

          {/* Title */}
          <div className="field-group">
            <label
              htmlFor="field-title"
              className="block font-label text-[13px] leading-[18px] font-semibold text-on-surface mb-gutter-xs"
            >
              Item title *
            </label>
            <input
              id="field-title"
              type="text"
              required
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (errors.title) setErrors((prev) => ({ ...prev, title: false }));
              }}
              aria-invalid={errors.title ? 'true' : undefined}
              placeholder="e.g., Silver MacBook Air M2 or Student ID Card"
              className={`w-full min-h-[48px] px-gutter-md rounded-md bg-surface-container-lowest border ${
                errors.title ? 'border-error' : 'border-outline-variant'
              } text-on-surface placeholder:text-outline font-body text-[15px] focus:border-amber focus:ring-2 focus:ring-amber/20 focus:outline-none transition-colors duration-200`}
            />
            {errors.title && (
              <p className="animate-error-in mt-gutter-xs font-label text-[13px] font-semibold text-error" role="alert">
                Please enter a clear title for the item.
              </p>
            )}
          </div>

          {/* Category & Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="field-group">
              <label
                htmlFor="field-category"
                className="block font-label text-[13px] leading-[18px] font-semibold text-on-surface mb-gutter-xs"
              >
                Category *
              </label>
              <select
                id="field-category"
                required
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value as ItemCategory | '');
                  if (errors.category) setErrors((prev) => ({ ...prev, category: false }));
                }}
                aria-invalid={errors.category ? 'true' : undefined}
                className={`w-full min-h-[48px] px-gutter-md rounded-md bg-surface-container-lowest border ${
                  errors.category ? 'border-error' : 'border-outline-variant'
                } text-on-surface font-body text-[15px] focus:border-amber focus:ring-2 focus:ring-amber/20 focus:outline-none`}
              >
                <option value="">Select category</option>
                {REPORT_CATEGORY_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              {errors.category && (
                <p className="animate-error-in mt-gutter-xs font-label text-[13px] font-semibold text-error" role="alert">
                  Please choose a category.
                </p>
              )}
            </div>

            <div className="field-group">
              <label
                htmlFor="field-date"
                className="block font-label text-[13px] leading-[18px] font-semibold text-on-surface mb-gutter-xs"
              >
                Date *
              </label>
              <input
                id="field-date"
                type="date"
                required
                value={date}
                onChange={(e) => {
                  setDate(e.target.value);
                  if (errors.date) setErrors((prev) => ({ ...prev, date: false }));
                }}
                aria-invalid={errors.date ? 'true' : undefined}
                className={`w-full min-h-[48px] px-gutter-md rounded-md bg-surface-container-lowest border ${
                  errors.date ? 'border-error' : 'border-outline-variant'
                } text-on-surface font-body text-[15px] focus:border-amber focus:ring-2 focus:ring-amber/20 focus:outline-none`}
              />
              {errors.date && (
                <p className="animate-error-in mt-gutter-xs font-label text-[13px] font-semibold text-error" role="alert">
                  Please select the date.
                </p>
              )}
            </div>
          </div>

          {/* Location */}
          <div className="field-group">
            <label
              htmlFor="field-location"
              className="block font-label text-[13px] leading-[18px] font-semibold text-on-surface mb-gutter-xs"
            >
              Atria campus location *
            </label>
            <input
              id="field-location"
              type="text"
              required
              value={location}
              onChange={(e) => {
                setLocation(e.target.value);
                if (errors.location) setErrors((prev) => ({ ...prev, location: false }));
              }}
              aria-invalid={errors.location ? 'true' : undefined}
              placeholder="e.g., Central Library 2nd Floor, ASKB Auditorium, Main Canteen"
              className={`w-full min-h-[48px] px-gutter-md rounded-md bg-surface-container-lowest border ${
                errors.location ? 'border-error' : 'border-outline-variant'
              } text-on-surface placeholder:text-outline font-body text-[15px] focus:border-amber focus:ring-2 focus:ring-amber/20 focus:outline-none`}
            />
            {errors.location && (
              <p className="animate-error-in mt-gutter-xs font-label text-[13px] font-semibold text-error" role="alert">
                Please specify where on campus the item was lost or found.
              </p>
            )}
          </div>

          {/* Description */}
          <div className="field-group">
            <label
              htmlFor="field-desc"
              className="block font-label text-[13px] leading-[18px] font-semibold text-on-surface mb-gutter-xs"
            >
              Description *
            </label>
            <textarea
              id="field-desc"
              rows={3}
              required
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                if (errors.description) setErrors((prev) => ({ ...prev, description: false }));
              }}
              aria-invalid={errors.description ? 'true' : undefined}
              placeholder="Include color, brand, stickers, or any identifying marks..."
              className={`w-full px-gutter-md py-gutter-sm rounded-md bg-surface-container-lowest border ${
                errors.description ? 'border-error' : 'border-outline-variant'
              } text-on-surface placeholder:text-outline font-body text-[15px] focus:border-amber focus:ring-2 focus:ring-amber/20 focus:outline-none`}
            />
            {errors.description && (
              <p className="animate-error-in mt-gutter-xs font-label text-[13px] font-semibold text-error" role="alert">
                Please add a short description.
              </p>
            )}
          </div>

          {/* Contact Email */}
          <div className="field-group">
            <label
              htmlFor="field-email"
              className="block font-label text-[13px] leading-[18px] font-semibold text-on-surface mb-gutter-xs"
            >
              Contact email *
            </label>
            <input
              id="field-email"
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: false }));
              }}
              aria-invalid={errors.email ? 'true' : undefined}
              placeholder="yourname@atria.edu.in"
              className={`w-full min-h-[48px] px-gutter-md rounded-md bg-surface-container-lowest border ${
                errors.email ? 'border-error' : 'border-outline-variant'
              } text-on-surface placeholder:text-outline font-body text-[15px] focus:border-amber focus:ring-2 focus:ring-amber/20 focus:outline-none`}
            />
            {errors.email && (
              <p className="animate-error-in mt-gutter-xs font-label text-[13px] font-semibold text-error" role="alert">
                Enter a valid contact email address.
              </p>
            )}
          </div>

          {/* Optional Image Upload */}
          <div>
            <label
              htmlFor="field-image"
              className="block font-label text-[13px] leading-[18px] font-semibold text-on-surface mb-gutter-xs"
            >
              Optional photo
            </label>
            <label
              htmlFor="field-image"
              className="cursor-target flex items-center justify-center gap-gutter-sm min-h-[64px] px-gutter-md rounded-md border border-dashed border-outline-variant bg-surface-container-low/60 hover:border-amber cursor-pointer transition-colors duration-200"
            >
              <span className="material-symbols-outlined text-[20px] text-outline" aria-hidden="true">
                add_a_photo
              </span>
              <span className="font-body text-[15px] text-on-surface-variant truncate">
                {fileName || 'Attach an item photo (JPG or PNG)'}
              </span>
              <input
                id="field-image"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="sr-only"
              />
            </label>
            {imagePreviewUrl && (
              <div className="mt-gutter-sm flex items-center justify-between gap-gutter-sm p-gutter-xs rounded-sm border border-outline-variant bg-surface-container-low">
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <img
                    src={imagePreviewUrl}
                    alt="Uploaded item preview"
                    className="w-12 h-12 rounded-sm object-cover shrink-0"
                  />
                  <span className="font-body text-[13px] text-on-surface-variant truncate">
                    {fileName}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setFileName('');
                    setImagePreviewUrl(undefined);
                  }}
                  className="min-h-[36px] px-gutter-sm font-label text-[13px] font-semibold text-on-surface-variant hover:text-error"
                >
                  Remove
                </button>
              </div>
            )}
          </div>

          <div className="pt-gutter-sm flex justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="cursor-target inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-xl rounded-md bg-atria-red text-on-atria-red shadow-md hover:bg-atria-red-hover hover:-translate-y-0.5 active:scale-[0.98] disabled:opacity-60 transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-atria-red focus-visible:ring-offset-2 whitespace-nowrap"
            >
              <span className="font-label text-[14px] leading-5 font-semibold">
                {submitting ? 'Submitting...' : 'Submit report'}
              </span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                send
              </span>
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
