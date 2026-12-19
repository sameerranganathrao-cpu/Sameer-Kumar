import { useMemo, useState } from 'react';
import {
  Download,
  ExternalLink,
  Eye,
  FilePlus2,
  FolderOpen,
  LayoutGrid,
  List,
  Pin,
  Search,
  Trash2,
} from 'lucide-react';
import { AcademicYear, DocCategory, SemesterNumber, VaultDocument } from '../types';
import { DOC_CATEGORIES, THREE_YEAR_PLAN } from '../data/seedData';
import { formatBytes, formatDate } from '../lib/storage';

interface ArchiveSectionProps {
  documents: VaultDocument[];
  importantOnly?: boolean;
  initialYearFilter?: AcademicYear | 'all';
  onYearFilterChange?: (year: AcademicYear | 'all') => void;
  onOpenDocument: (doc: VaultDocument) => void;
  onToggleImportant: (id: string) => void;
  onDeleteDocument: (doc: VaultDocument) => void;
  onOpenAddModal: (year?: AcademicYear, semester?: SemesterNumber) => void;
  onExportIndex: () => void;
  onOpenBcaRecord?: () => void;
}

export default function ArchiveSection({
  documents,
  importantOnly = false,
  initialYearFilter = 'all',
  onYearFilterChange,
  onOpenDocument,
  onToggleImportant,
  onDeleteDocument,
  onOpenAddModal,
  onExportIndex,
  onOpenBcaRecord,
}: ArchiveSectionProps) {
  const [yearFilter, setYearFilter] = useState<AcademicYear | 'all'>(initialYearFilter);
  const [semesterFilter, setSemesterFilter] = useState<SemesterNumber | 'all'>('all');
  const [categoryFilter, setCategoryFilter] = useState<DocCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

  // Keep local state in sync when parent changes year filter from overview cards
  const effectiveYear = onYearFilterChange ? initialYearFilter : yearFilter;

  const setYear = (next: AcademicYear | 'all') => {
    setSemesterFilter('all');
    if (onYearFilterChange) {
      onYearFilterChange(next);
    } else {
      setYearFilter(next);
    }
  };

  const filteredDocs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return documents.filter((doc) => {
      if (importantOnly && !doc.important) return false;
      if (effectiveYear !== 'all' && doc.year !== effectiveYear) return false;
      if (semesterFilter !== 'all' && doc.semester !== semesterFilter) return false;
      if (categoryFilter !== 'all' && doc.category !== categoryFilter) return false;
      if (q) {
        const hay = [
          doc.title,
          doc.subject,
          doc.category,
          doc.description,
          doc.fileName || '',
          `year ${doc.year}`,
          `semester ${doc.semester}`,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [documents, importantOnly, effectiveYear, semesterFilter, categoryFilter, searchQuery]);

  const availableSemesters = useMemo(() => {
    if (effectiveYear === 1) return [1, 2] as SemesterNumber[];
    if (effectiveYear === 2) return [3, 4] as SemesterNumber[];
    if (effectiveYear === 3) return [5, 6] as SemesterNumber[];
    return [1, 2, 3, 4, 5, 6] as SemesterNumber[];
  }, [effectiveYear]);

  const visiblePlans = useMemo(() => {
    if (effectiveYear === 'all') return THREE_YEAR_PLAN;
    return THREE_YEAR_PLAN.filter((p) => p.year === effectiveYear);
  }, [effectiveYear]);

  const handleActionLabel = (doc: VaultDocument) => {
    if (doc.sourceType === 'external-link') return 'Open Link';
    if (doc.sourceType === 'note') return 'Read Note';
    if (doc.sourceType === 'bundled-pdf' || doc.mimeType === 'application/pdf' || doc.fileName?.toLowerCase().endsWith('.pdf')) {
      return 'Preview PDF';
    }
    return 'Preview';
  };

  return (
    <div className="space-y-8 pt-6 sm:pt-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900">
            {importantOnly ? 'Important Files' : '3-Year Document Archive'}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            {importantOnly
              ? 'Fast access to every pinned record, manual, and study resource across your 3-year program.'
              : 'Browse, filter, upload, and organize PDFs, office documents, links, and revision notes across all six semesters.'}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          {onOpenBcaRecord && (
            <button
              type="button"
              onClick={onOpenBcaRecord}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap cursor-pointer"
            >
              1st Sem BCA Lab Record
            </button>
          )}
          {!importantOnly && (
            <button
              type="button"
              onClick={onExportIndex}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              Export Index
            </button>
          )}
          <button
            type="button"
            onClick={() =>
              onOpenAddModal(
                effectiveYear === 'all' ? 1 : effectiveYear,
                semesterFilter === 'all'
                  ? effectiveYear === 2
                    ? 3
                    : effectiveYear === 3
                      ? 5
                      : 1
                  : semesterFilter,
              )
            }
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-medium text-white hover:bg-blue-800 whitespace-nowrap cursor-pointer"
          >
            <FilePlus2 className="h-3.5 w-3.5" />
            Add Document
          </button>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Year Segmented Control */}
        <div className="inline-flex w-fit items-center gap-1 rounded-lg bg-slate-200/70 p-1">
          {(
            [
              { value: 'all', label: 'All Years' },
              { value: 1, label: 'Year 1' },
              { value: 2, label: 'Year 2' },
              { value: 3, label: 'Year 3' },
            ] as const
          ).map((tab) => {
            const active = effectiveYear === tab.value;
            return (
              <button
                key={String(tab.value)}
                type="button"
                onClick={() => setYear(tab.value)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Search, Semester, Category & Layout */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 min-w-[200px] sm:flex-none sm:w-60">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by title or subject…"
              className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
            />
          </div>

          <select
            value={semesterFilter}
            onChange={(e) =>
              setSemesterFilter(e.target.value === 'all' ? 'all' : (Number(e.target.value) as SemesterNumber))
            }
            aria-label="Filter by semester"
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
          >
            <option value="all">All Semesters</option>
            {availableSemesters.map((s) => (
              <option key={s} value={s}>
                Semester {s}
              </option>
            ))}
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as DocCategory | 'all')}
            aria-label="Filter by category"
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
          >
            <option value="all">All Categories</option>
            {DOC_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-0.5">
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-label="List view"
              className={`rounded-md p-1.5 transition-colors cursor-pointer ${
                viewMode === 'list' ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <List className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
              className={`rounded-md p-1.5 transition-colors cursor-pointer ${
                viewMode === 'grid' ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Document Results */}
      {filteredDocs.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white px-6 py-12 text-center">
          <FolderOpen className="mx-auto h-8 w-8 text-slate-400" />
          <h2 className="mt-3 font-display text-lg font-semibold text-slate-900">
            {importantOnly
              ? 'No pinned files match these filters'
              : `No documents saved in ${effectiveYear === 'all' ? 'this view' : `Year ${effectiveYear}`} yet`}
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            {importantOnly
              ? 'Pin any file from Overview so it stays ready here.'
              : 'Upload a PDF, Office file, link, or study note to start building this section.'}
          </p>
          <button
            type="button"
            onClick={() =>
              onOpenAddModal(
                effectiveYear === 'all' ? 1 : effectiveYear,
                effectiveYear === 2 ? 3 : effectiveYear === 3 ? 5 : 1,
              )
            }
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-xs font-medium text-white hover:bg-blue-800 cursor-pointer"
          >
            <FilePlus2 className="h-3.5 w-3.5" />
            Add First Document
          </button>
        </div>
      ) : viewMode === 'list' ? (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-500">
                  <th className="px-5 py-3">Document</th>
                  <th className="px-4 py-3">Year / Sem</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Added</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredDocs.map((doc) => (
                  <tr key={doc.id} className="transition-colors hover:bg-slate-50/80">
                    <td className="px-5 py-4">
                      <div className="min-w-0 max-w-md">
                        <button
                          type="button"
                          onClick={() => onOpenDocument(doc)}
                          className="text-left font-medium text-slate-900 hover:text-blue-700 cursor-pointer"
                        >
                          {doc.title}
                        </button>
                        <p className="mt-0.5 truncate text-xs text-slate-500">
                          {doc.subject}
                          {doc.pageCount ? ` · ${doc.pageCount} pages` : ''}
                          {doc.fileSizeBytes ? ` · ${formatBytes(doc.fileSizeBytes)}` : ''}
                          {doc.sourceType === 'note' ? ' · Study Note' : ''}
                          {doc.sourceType === 'external-link' ? ' · External Link' : ''}
                        </p>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-xs text-slate-600 whitespace-nowrap tabular-nums">
                      Year {doc.year} · Sem {doc.semester}
                    </td>
                    <td className="px-4 py-4 text-xs text-slate-600 whitespace-nowrap">
                      {doc.category}
                    </td>
                    <td className="px-4 py-4 text-xs text-slate-500 whitespace-nowrap tabular-nums">
                      {formatDate(doc.addedAt)}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => onToggleImportant(doc.id)}
                          title={doc.important ? 'Unpin document' : 'Pin as important'}
                          aria-label={doc.important ? `Unpin ${doc.title}` : `Pin ${doc.title}`}
                          className={`inline-flex h-8 w-8 items-center justify-center rounded-md transition-colors cursor-pointer ${
                            doc.important
                              ? 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                              : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700'
                          }`}
                        >
                          <Pin className="h-3.5 w-3.5" />
                        </button>

                        {doc.sourceType === 'bundled-pdf' && doc.url && (
                          <>
                            <a
                              href={doc.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="Open raw PDF"
                              aria-label={`Open ${doc.title} directly`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                            <a
                              href={doc.url}
                              download={doc.fileName || `${doc.title}.pdf`}
                              title="Download PDF"
                              aria-label={`Download ${doc.title}`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                            >
                              <Download className="h-3.5 w-3.5" />
                            </a>
                          </>
                        )}

                        {!doc.isBundled && (
                          <button
                            type="button"
                            onClick={() => onDeleteDocument(doc)}
                            title="Delete document"
                            aria-label={`Delete ${doc.title}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-red-50 hover:text-red-700 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => onOpenDocument(doc)}
                          className="ml-1 inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap cursor-pointer"
                        >
                          {doc.sourceType === 'external-link' ? (
                            <ExternalLink className="h-3 w-3" />
                          ) : (
                            <Eye className="h-3 w-3" />
                          )}
                          {handleActionLabel(doc)}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredDocs.map((doc) => (
            <article
              key={doc.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span>
                    Year {doc.year} · Sem {doc.semester} · {doc.category}
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleImportant(doc.id)}
                    aria-label={doc.important ? `Unpin ${doc.title}` : `Pin ${doc.title}`}
                    className={`cursor-pointer ${
                      doc.important ? 'text-blue-700' : 'text-slate-300 hover:text-slate-600'
                    }`}
                  >
                    <Pin className="h-3.5 w-3.5" />
                  </button>
                </div>
                <h3 className="mt-2 font-display text-base font-semibold text-slate-900">
                  {doc.title}
                </h3>
                <p className="mt-1.5 text-xs leading-5 text-slate-600 line-clamp-3">
                  {doc.description}
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
                <span className="text-xs text-slate-500 tabular-nums">
                  {doc.pageCount
                    ? `${doc.pageCount} pages`
                    : doc.fileSizeBytes
                      ? formatBytes(doc.fileSizeBytes)
                      : formatDate(doc.addedAt)}
                </span>
                <div className="flex items-center gap-2">
                  {doc.sourceType === 'bundled-pdf' && doc.url && (
                    <>
                      <a
                        href={doc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:bg-slate-50"
                        title="Open raw PDF"
                        aria-label={`Open ${doc.title} directly`}
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={doc.url}
                        download={doc.fileName || `${doc.title}.pdf`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:bg-slate-50"
                        title="Download PDF"
                        aria-label={`Download ${doc.title}`}
                      >
                        <Download className="h-3.5 w-3.5" />
                      </a>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => onOpenDocument(doc)}
                    className="inline-flex items-center gap-1 rounded-md bg-blue-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-800 whitespace-nowrap cursor-pointer"
                  >
                    <Eye className="h-3 w-3" />
                    {handleActionLabel(doc)}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Structured 3-Year Semester Folders (only in Archive view) */}
      {!importantOnly && (
        <section className="pt-4">
          <div className="border-b border-slate-200 pb-3">
            <h2 className="font-display text-xl font-semibold text-slate-900">
              Semester Folders ({effectiveYear === 'all' ? 'Years 1–3' : `Year ${effectiveYear}`})
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Click “Add to folder” on any semester to file syllabi, lab records, assignments, or exam prep notes directly into place.
            </p>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {visiblePlans.flatMap((plan) =>
              plan.semesters.map((sem) => {
                const count = documents.filter(
                  (d) => d.year === plan.year && d.semester === sem.semester,
                ).length;
                return (
                  <div
                    key={`${plan.year}-${sem.semester}`}
                    className="flex items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-slate-500">
                        {plan.label} · {plan.academicSpan} ·{' '}
                        <span className="tabular-nums">
                          {count} {count === 1 ? 'file' : 'files'}
                        </span>
                      </p>
                      <h3 className="mt-1 font-display text-base font-semibold text-slate-900">
                        {sem.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-600">
                        {sem.focusAreas.join(' · ')}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenAddModal(plan.year, sem.semester)}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Add to folder
                    </button>
                  </div>
                );
              }),
            )}
          </div>
        </section>
      )}
    </div>
  );
}
