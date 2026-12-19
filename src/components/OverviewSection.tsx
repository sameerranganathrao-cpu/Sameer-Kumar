import { useState } from 'react';
import {
  ArrowDown,
  Download,
  ExternalLink,
  Eye,
  FilePlus2,
  Pin,
  Search,
  Trash2,
} from 'lucide-react';
import { AcademicYear, SemesterNumber, VaultDocument } from '../types';
import { BUNDLED_DOCUMENTS, STUDENT_PROFILE } from '../data/seedData';
import { formatBytes, formatDate } from '../lib/storage';
import PdfPreview from './PdfPreview';

interface OverviewSectionProps {
  documents: VaultDocument[];
  onOpenDocument: (doc: VaultDocument) => void;
  onToggleImportant: (id: string) => void;
  onDeleteDocument: (doc: VaultDocument) => void;
  onOpenAddModal: (year?: AcademicYear, semester?: SemesterNumber) => void;
  onNavigateImportant: () => void;
  onOpenSearch: () => void;
  onOpenBcaRecord: () => void;
}

function isPdfDoc(doc: VaultDocument): boolean {
  return (
    doc.sourceType === 'bundled-pdf' ||
    doc.mimeType === 'application/pdf' ||
    Boolean(doc.fileName?.toLowerCase().endsWith('.pdf'))
  );
}

export default function OverviewSection({
  documents,
  onOpenDocument,
  onToggleImportant,
  onDeleteDocument,
  onOpenAddModal,
  onNavigateImportant,
  onOpenSearch,
  onOpenBcaRecord,
}: OverviewSectionProps) {
  const importantDocs = documents.filter((d) => d.important);
  const directPdfDocs = documents.filter((d) => d.sourceType === 'bundled-pdf' && d.url);
  const labPages = BUNDLED_DOCUMENTS.reduce((sum, d) => sum + (d.pageCount || 0), 0);
  const [selectedPdfId, setSelectedPdfId] = useState<string>(directPdfDocs[0]?.id || 'doc-part-a-hardware');

  const activePdfDoc =
    directPdfDocs.find((d) => d.id === selectedPdfId) || directPdfDocs[0] || BUNDLED_DOCUMENTS[0];

  const scrollToReader = (docId?: string) => {
    if (docId) setSelectedPdfId(docId);
    const el = document.getElementById('direct-pdf-reader');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="space-y-12">
      {/* Editorial Hero */}
      <section className="pt-8 sm:pt-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-sm font-medium text-slate-500">
              {STUDENT_PROFILE.program} · {STUDENT_PROFILE.cohort} · Roll {STUDENT_PROFILE.rollNo}
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.1rem,4.2vw,3.25rem)] font-bold leading-[1.08] tracking-tight text-slate-900 text-balance">
              Direct access to your BCA 1st Sem PDFs and important files.
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
              Read Part A and Part B right below without popups, open any raw PDF directly, download copies, or add new documents anytime.
            </p>

            {/* Quick Search & Direct PDF Actions */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={onOpenSearch}
                className="flex w-full max-w-sm items-center justify-between gap-3 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-left text-sm text-slate-500 transition-colors hover:border-slate-400 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
              >
                <span className="flex items-center gap-2.5 truncate">
                  <Search className="h-4 w-4 text-slate-400 shrink-0" />
                  <span className="truncate">Search documents…</span>
                </span>
                <kbd className="hidden sm:inline-block rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[11px] text-slate-500 shrink-0">
                  ⌘K
                </kbd>
              </button>

              <button
                type="button"
                onClick={() => scrollToReader()}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Read PDFs Now
                <ArrowDown className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onOpenBcaRecord}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Full Index & Print
              </button>
            </div>
          </div>

          <div className="hidden lg:block lg:col-span-4 lg:text-right">
            <p className="text-xs font-medium text-slate-500">Student Record</p>
            <p className="mt-1 font-display text-lg font-semibold text-slate-900">
              {STUDENT_PROFILE.name}
            </p>
            <p className="mt-0.5 font-mono text-xs text-slate-600 tabular-nums">
              {STUDENT_PROFILE.rollNo} · {STUDENT_PROFILE.currentCourse}
            </p>
          </div>
        </div>

        {/* 4-column summary row */}
        <div className="mt-8 grid grid-cols-2 divide-y divide-slate-200 border-y border-slate-200 bg-white lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          <div className="px-5 py-4">
            <p className="text-xs font-medium text-slate-500">Total Documents</p>
            <p className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums">
              {documents.length}
            </p>
          </div>
          <div className="border-l border-slate-200 px-5 py-4 lg:border-l-0">
            <p className="text-xs font-medium text-slate-500">Important Pinned</p>
            <p className="mt-1 font-display text-2xl font-bold text-blue-700 tabular-nums">
              {importantDocs.length}
            </p>
          </div>
          <div className="px-5 py-4">
            <p className="text-xs font-medium text-slate-500">1st Sem BCA PDFs</p>
            <p className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums">
              {labPages} pages
            </p>
          </div>
          <div className="border-l border-slate-200 px-5 py-4 lg:border-l-0">
            <p className="text-xs font-medium text-slate-500">Lab Practicals</p>
            <p className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums">
              27
            </p>
          </div>
        </div>
      </section>

      {/* DIRECT ON-PAGE PDF READER */}
      {activePdfDoc && activePdfDoc.url && (
        <section id="direct-pdf-reader" className="scroll-mt-20" aria-labelledby="reader-heading">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <h2 id="reader-heading" className="font-display text-2xl font-semibold tracking-tight text-slate-900">
                Direct PDF Access
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Switch between Part A and Part B to read inline, open the raw PDF directly, or download.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {directPdfDocs.map((pdf) => {
                const isSelected = pdf.id === activePdfDoc.id;
                const shortTitle = pdf.id === 'doc-part-a-hardware' ? 'Part A: Hardware & OS (2p)' : 'Part B: Practicals (7p)';
                return (
                  <button
                    key={pdf.id}
                    type="button"
                    onClick={() => setSelectedPdfId(pdf.id)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      isSelected
                        ? 'bg-slate-900 text-white'
                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {shortTitle}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3 sm:px-5">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-slate-900">
                  {activePdfDoc.title}
                </p>
                <p className="text-xs text-slate-500">
                  Year {activePdfDoc.year} · Sem {activePdfDoc.semester} · {activePdfDoc.pageCount} pages
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={activePdfDoc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Direct Link
                </a>
                <a
                  href={activePdfDoc.url}
                  download={activePdfDoc.fileName || `${activePdfDoc.title}.pdf`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-800 whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download PDF
                </a>
              </div>
            </div>

            <div className="h-[680px] w-full">
              <PdfPreview
                url={activePdfDoc.url}
                title={activePdfDoc.title}
                downloadFileName={activePdfDoc.fileName}
              />
            </div>
          </div>
        </section>
      )}

      {/* Easy Access: Important Files */}
      <section aria-labelledby="important-heading">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h2 id="important-heading" className="font-display text-2xl font-semibold tracking-tight text-slate-900">
              Important Files
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Quick links to open, read, or download your pinned files directly.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={onOpenBcaRecord}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-slate-900 whitespace-nowrap cursor-pointer"
            >
              Full BCA 1st Sem Index
            </button>
            <button
              type="button"
              onClick={onNavigateImportant}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-blue-800 whitespace-nowrap cursor-pointer"
            >
              View all pinned ({importantDocs.length})
            </button>
          </div>
        </div>

        {importantDocs.length === 0 ? (
          <div className="mt-6 rounded-xl border border-slate-200 bg-white px-6 py-10 text-center">
            <p className="text-sm text-slate-600">No important files pinned yet.</p>
            <button
              type="button"
              onClick={() => onOpenAddModal(1, 1)}
              className="mt-3 text-sm font-medium text-blue-700 hover:text-blue-800 cursor-pointer"
            >
              Add a document
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {importantDocs.slice(0, 4).map((doc) => {
              const pdf = isPdfDoc(doc);
              return (
                <article
                  key={doc.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <p className="text-xs text-slate-500">
                        Year {doc.year} · Sem {doc.semester} · {doc.category}
                        {doc.pageCount ? ` · ${doc.pageCount} pages` : ''}
                      </p>
                      <button
                        type="button"
                        onClick={() => onToggleImportant(doc.id)}
                        className="text-blue-700 hover:text-slate-500 transition-colors cursor-pointer shrink-0"
                        title="Unpin from Important Files"
                        aria-label={`Unpin ${doc.title}`}
                      >
                        <Pin className="h-4 w-4" />
                      </button>
                    </div>

                    <h3 className="mt-2 font-display text-lg font-semibold text-slate-900">
                      {doc.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {doc.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <span className="text-xs text-slate-500">
                      Updated {formatDate(doc.addedAt)}
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      {doc.sourceType === 'bundled-pdf' && doc.url && (
                        <>
                          <a
                            href={doc.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            Open PDF
                          </a>
                          <a
                            href={doc.url}
                            download={doc.fileName || `${doc.title}.pdf`}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                          >
                            <Download className="h-3.5 w-3.5" />
                            Download
                          </a>
                        </>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          doc.sourceType === 'bundled-pdf'
                            ? scrollToReader(doc.id)
                            : onOpenDocument(doc)
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-medium text-white hover:bg-blue-800 whitespace-nowrap cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        {pdf ? 'Read Inline' : doc.sourceType === 'note' ? 'Read Note' : 'Preview'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* All Documents List */}
      <section aria-labelledby="documents-heading">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h2 id="documents-heading" className="font-display text-2xl font-semibold tracking-tight text-slate-900">
              All Documents
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Every bundled PDF record and uploaded file, link, or study note saved in this browser.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenAddModal(1, 1)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap cursor-pointer"
          >
            <FilePlus2 className="h-3.5 w-3.5" />
            Add Document
          </button>
        </div>

        <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left">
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
                {documents.map((doc) => {
                  const pdf = isPdfDoc(doc);
                  return (
                    <tr key={doc.id} className="transition-colors hover:bg-slate-50/80">
                      <td className="px-5 py-4">
                        <button
                          type="button"
                          onClick={() => onOpenDocument(doc)}
                          className="text-left font-medium text-slate-900 hover:text-blue-700 cursor-pointer"
                        >
                          {doc.title}
                        </button>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {doc.subject}
                          {doc.pageCount ? ` · ${doc.pageCount} pages` : ''}
                          {doc.fileSizeBytes ? ` · ${formatBytes(doc.fileSizeBytes)}` : ''}
                        </p>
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
                            {doc.sourceType === 'external-link'
                              ? 'Open'
                              : doc.sourceType === 'note'
                                ? 'Read'
                                : pdf
                                  ? 'Preview PDF'
                                  : 'Preview'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
