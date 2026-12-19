import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Pencil,
  Pin,
  Trash2,
  X,
} from 'lucide-react';
import { AcademicYear, DocCategory, SemesterNumber, VaultDocument } from '../types';
import { DOC_CATEGORIES } from '../data/seedData';
import { formatBytes, formatDate, getUploadedFileBlob } from '../lib/storage';
import PdfPreview from './PdfPreview';

interface DocumentViewerModalProps {
  doc: VaultDocument | null;
  onClose: () => void;
  onToggleImportant: (id: string) => void;
  onUpdateDocument: (doc: VaultDocument) => void;
  onDeleteDocument: (doc: VaultDocument) => void;
  onNotify: (msg: string) => void;
}

export default function DocumentViewerModal({
  doc,
  onClose,
  onToggleImportant,
  onUpdateDocument,
  onDeleteDocument,
  onNotify,
}: DocumentViewerModalProps) {
  const [resolvedUrl, setResolvedUrl] = useState<string | null>(null);
  const [textPreview, setTextPreview] = useState<string | null>(null);
  const [loadingBlob, setLoadingBlob] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [copiedNote, setCopiedNote] = useState(false);

  const [editTitle, setEditTitle] = useState('');
  const [editYear, setEditYear] = useState<AcademicYear>(1);
  const [editSemester, setEditSemester] = useState<SemesterNumber>(1);
  const [editSubject, setEditSubject] = useState('');
  const [editCategory, setEditCategory] = useState<DocCategory>('Lab Record');
  const [editDescription, setEditDescription] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (!doc) return;
    setIsEditing(false);
    setConfirmDelete(false);
    setEditTitle(doc.title);
    setEditYear(doc.year);
    setEditSemester(doc.semester);
    setEditSubject(doc.subject);
    setEditCategory(doc.category);
    setEditDescription(doc.description);
    setTextPreview(null);

    let objectUrl: string | null = null;
    let cancelled = false;

    const load = async () => {
      if (doc.sourceType === 'bundled-pdf' && doc.url) {
        setResolvedUrl(doc.url);
        return;
      }
      if (doc.sourceType === 'external-link' && doc.url) {
        setResolvedUrl(doc.url);
        return;
      }
      if (doc.sourceType === 'note') {
        setResolvedUrl(null);
        setTextPreview(doc.noteContent || '');
        return;
      }
      if (doc.sourceType === 'uploaded-file' && doc.blobKey) {
        setLoadingBlob(true);
        try {
          const blob = await getUploadedFileBlob(doc.blobKey);
          if (cancelled) return;
          if (!blob) {
            setResolvedUrl(null);
            return;
          }
          objectUrl = URL.createObjectURL(blob);
          setResolvedUrl(objectUrl);

          const isText =
            doc.mimeType?.startsWith('text/') ||
            doc.fileName?.toLowerCase().endsWith('.md') ||
            doc.fileName?.toLowerCase().endsWith('.txt') ||
            doc.fileName?.toLowerCase().endsWith('.csv');
          if (isText) {
            const content = await blob.text();
            if (!cancelled) setTextPreview(content);
          }
        } catch {
          if (!cancelled) setResolvedUrl(null);
        } finally {
          if (!cancelled) setLoadingBlob(false);
        }
      }
    };

    load();

    return () => {
      cancelled = true;
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [doc]);

  useEffect(() => {
    if (!doc) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [doc, onClose]);

  if (!doc) return null;

  const isPdf =
    doc.sourceType === 'bundled-pdf' ||
    doc.mimeType === 'application/pdf' ||
    doc.fileName?.toLowerCase().endsWith('.pdf');
  const isImage = doc.mimeType?.startsWith('image/');

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editTitle.trim()) return;
    onUpdateDocument({
      ...doc,
      title: editTitle.trim(),
      year: editYear,
      semester: editSemester,
      subject: editSubject.trim() || 'General',
      category: editCategory,
      description: editDescription.trim(),
    });
    setIsEditing(false);
    onNotify('Document details updated.');
  };

  const handleDownloadNote = () => {
    const blob = new Blob([`${doc.title}\n\n${doc.noteContent || ''}`], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${doc.title.replace(/[^a-z0-9-_]+/gi, '_')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyText = async () => {
    if (!textPreview) return;
    try {
      await navigator.clipboard.writeText(textPreview);
      setCopiedNote(true);
      setTimeout(() => setCopiedNote(false), 1800);
    } catch {
      onNotify('Could not copy text to clipboard.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-3 sm:p-6 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="viewer-title"
    >
      <div
        className="flex h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 sm:px-6">
          <div className="min-w-0 flex-1">
            <h2
              id="viewer-title"
              className="font-display text-lg sm:text-xl font-semibold text-slate-900 truncate"
            >
              {doc.title}
            </h2>
            <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
              <span>Year {doc.year}</span>
              <span aria-hidden="true">·</span>
              <span>Semester {doc.semester}</span>
              <span aria-hidden="true">·</span>
              <span>{doc.subject}</span>
              <span aria-hidden="true">·</span>
              <span>{doc.category}</span>
              {doc.pageCount && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{doc.pageCount} pages</span>
                </>
              )}
              {doc.fileSizeBytes ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{formatBytes(doc.fileSizeBytes)}</span>
                </>
              ) : null}
              <span aria-hidden="true">·</span>
              <span>Added {formatDate(doc.addedAt)}</span>
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleImportant(doc.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                doc.important
                  ? 'border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Pin className="h-3.5 w-3.5" />
              {doc.important ? 'Pinned' : 'Pin'}
            </button>

            <button
              type="button"
              onClick={() => setIsEditing((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Pencil className="h-3.5 w-3.5" />
              Edit
            </button>

            {resolvedUrl && (doc.sourceType === 'bundled-pdf' || doc.sourceType === 'uploaded-file') && (
              <a
                href={resolvedUrl}
                download={doc.fileName || `${doc.title}.pdf`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0"
              >
                <Download className="h-3.5 w-3.5" />
                Download
              </a>
            )}

            {doc.sourceType === 'note' && (
              <button
                type="button"
                onClick={handleDownloadNote}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                Export TXT
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
              aria-label="Close document viewer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Optional Quick Metadata Editor */}
        {isEditing && (
          <form
            onSubmit={handleSaveEdit}
            className="border-b border-slate-200 bg-slate-50 px-5 py-4 sm:px-6"
          >
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-slate-700">Title</label>
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
                  required
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">Academic Year</label>
                <select
                  value={editYear}
                  onChange={(e) => {
                    const y = Number(e.target.value) as AcademicYear;
                    setEditYear(y);
                    const allowed = y === 1 ? [1, 2] : y === 2 ? [3, 4] : [5, 6];
                    if (!allowed.includes(editSemester)) {
                      setEditSemester(allowed[0] as SemesterNumber);
                    }
                  }}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
                >
                  <option value={1}>Year 1 (2026–27)</option>
                  <option value={2}>Year 2 (2027–28)</option>
                  <option value={3}>Year 3 (2028–29)</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">Semester</label>
                <select
                  value={editSemester}
                  onChange={(e) => setEditSemester(Number(e.target.value) as SemesterNumber)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
                >
                  {(editYear === 1 ? [1, 2] : editYear === 2 ? [3, 4] : [5, 6]).map((sem) => (
                    <option key={sem} value={sem}>
                      Semester {sem}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">Subject / Course</label>
                <input
                  type="text"
                  value={editSubject}
                  onChange={(e) => setEditSubject(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">Category</label>
                <select
                  value={editCategory}
                  onChange={(e) => setEditCategory(e.target.value as DocCategory)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
                >
                  {DOC_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-slate-700">Summary / Notes</label>
                <input
                  type="text"
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
                />
              </div>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <div>
                {!doc.isBundled && (
                  confirmDelete ? (
                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-red-700 font-medium">Remove this document?</span>
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteDocument(doc);
                          onClose();
                        }}
                        className="rounded-md bg-red-600 px-2.5 py-1.5 font-medium text-white hover:bg-red-700 cursor-pointer"
                      >
                        Confirm Delete
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDelete(false)}
                        className="rounded-md px-2 py-1.5 text-slate-600 hover:text-slate-900 cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(true)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-red-700 hover:text-red-800 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete Document
                    </button>
                  )
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-800 cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Secondary Action Strip for Summary & Open Raw File */}
        {(doc.description || (resolvedUrl && isPdf)) && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/60 px-5 py-2.5 sm:px-6 text-xs text-slate-600">
            <p className="max-w-3xl truncate">{doc.description}</p>
            <div className="flex items-center gap-4 shrink-0">
              {resolvedUrl && (doc.sourceType === 'bundled-pdf' || doc.sourceType === 'external-link') && (
                <a
                  href={resolvedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-slate-900 whitespace-nowrap"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Open Directly
                </a>
              )}
            </div>
          </div>
        )}

        {/* Main Viewer Area */}
        <div className="relative flex-1 overflow-auto bg-slate-100">
          {loadingBlob ? (
            <div className="flex h-full items-center justify-center p-8 text-sm text-slate-500">
              Loading file preview...
            </div>
          ) : doc.sourceType === 'note' ? (
            <div className="mx-auto max-w-3xl p-6 sm:p-10">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">Study Note</span>
                <button
                  type="button"
                  onClick={handleCopyText}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  {copiedNote ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedNote ? 'Copied' : 'Copy Note'}
                </button>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 text-sm leading-7 text-slate-800 whitespace-pre-wrap">
                {textPreview || 'No note content added yet.'}
              </div>
            </div>
          ) : doc.sourceType === 'external-link' && doc.url ? (
            <div className="flex h-full flex-col items-center justify-center p-8 text-center">
              <div className="max-w-lg rounded-xl border border-slate-200 bg-white p-8">
                <ExternalLink className="mx-auto h-8 w-8 text-blue-700" />
                <h3 className="mt-4 font-display text-lg font-semibold text-slate-900">
                  External Reference Link
                </h3>
                <p className="mt-2 break-all font-mono text-xs text-slate-500">{doc.url}</p>
                <p className="mt-3 text-sm text-slate-600">{doc.description}</p>
                <a
                  href={doc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-800"
                >
                  Visit Resource
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          ) : isPdf && resolvedUrl ? (
            <PdfPreview
              url={resolvedUrl}
              title={doc.title}
              downloadFileName={doc.fileName || `${doc.title}.pdf`}
            />
          ) : isImage && resolvedUrl ? (
            <div className="flex h-full items-center justify-center p-6">
              <img
                src={resolvedUrl}
                alt={doc.title}
                referrerPolicy="no-referrer"
                className="max-h-full max-w-full rounded-lg border border-slate-200 bg-white object-contain shadow-sm"
              />
            </div>
          ) : textPreview !== null ? (
            <div className="mx-auto max-w-4xl p-6">
              <pre className="overflow-auto rounded-xl border border-slate-200 bg-white p-6 font-mono text-xs leading-6 text-slate-800">
                {textPreview}
              </pre>
            </div>
          ) : (
            <div className="flex h-full flex-col items-center justify-center p-8 text-center">
              <div className="max-w-md rounded-xl border border-slate-200 bg-white p-8">
                <FileText className="mx-auto h-9 w-9 text-slate-400" />
                <h3 className="mt-4 font-display text-lg font-semibold text-slate-900">
                  {doc.fileName || doc.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  {resolvedUrl
                    ? 'Inline preview is not available for this file type. Download the file to open it in its native app.'
                    : 'This file was stored locally in another browser session or cleared from browser storage.'}
                </p>
                {resolvedUrl && (
                  <a
                    href={resolvedUrl}
                    download={doc.fileName || doc.title}
                    className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-800"
                  >
                    <Download className="h-4 w-4" />
                    Download File
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
