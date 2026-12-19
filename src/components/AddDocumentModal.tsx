import { useEffect, useRef, useState } from 'react';
import { FileUp, Link2, StickyNote, X } from 'lucide-react';
import { AcademicYear, DocCategory, SemesterNumber, VaultDocument } from '../types';
import { DOC_CATEGORIES } from '../data/seedData';
import { formatBytes, saveUploadedFileBlob } from '../lib/storage';

interface AddDocumentModalProps {
  open: boolean;
  defaultYear?: AcademicYear;
  defaultSemester?: SemesterNumber;
  onClose: () => void;
  onAddDocument: (doc: VaultDocument) => void;
}

type AddMode = 'file' | 'link' | 'note';

export default function AddDocumentModal({
  open,
  defaultYear = 1,
  defaultSemester = 1,
  onClose,
  onAddDocument,
}: AddDocumentModalProps) {
  const [mode, setMode] = useState<AddMode>('file');
  const [title, setTitle] = useState('');
  const [year, setYear] = useState<AcademicYear>(defaultYear);
  const [semester, setSemester] = useState<SemesterNumber>(defaultSemester);
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState<DocCategory>('Theory Notes');
  const [description, setDescription] = useState('');
  const [important, setImportant] = useState(false);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [externalUrl, setExternalUrl] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setYear(defaultYear);
      setSemester(defaultSemester);
      setError(null);
      setSaving(false);
    }
  }, [open, defaultYear, defaultSemester]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const allowedSemesters = year === 1 ? [1, 2] : year === 2 ? [3, 4] : [5, 6];

  const handleFilePicked = (file: File | null) => {
    if (!file) return;
    setSelectedFile(file);
    setError(null);
    if (!title.trim()) {
      const cleanName = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ');
      setTitle(cleanName);
    }
  };

  const resetAndClose = () => {
    setTitle('');
    setSubject('');
    setDescription('');
    setImportant(false);
    setSelectedFile(null);
    setExternalUrl('');
    setNoteContent('');
    setError(null);
    setSaving(false);
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!title.trim()) {
      setError('Please enter a document title.');
      return;
    }

    const id = `doc-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const today = new Date().toISOString().slice(0, 10);

    if (mode === 'file') {
      if (!selectedFile) {
        setError('Please choose or drop a file to add.');
        return;
      }
      setSaving(true);
      try {
        const blobKey = `blob-${id}`;
        await saveUploadedFileBlob(blobKey, selectedFile);
        const newDoc: VaultDocument = {
          id,
          title: title.trim(),
          year,
          semester,
          subject: subject.trim() || 'General',
          category,
          sourceType: 'uploaded-file',
          blobKey,
          fileName: selectedFile.name,
          mimeType: selectedFile.type || 'application/octet-stream',
          fileSizeBytes: selectedFile.size,
          important,
          addedAt: today,
          description: description.trim() || `Uploaded file (${selectedFile.name}) for Year ${year}, Semester ${semester}.`,
        };
        onAddDocument(newDoc);
        resetAndClose();
      } catch {
        setError('Could not save this file in browser storage. Try a smaller file or save as a link.');
        setSaving(false);
      }
      return;
    }

    if (mode === 'link') {
      const trimmedUrl = externalUrl.trim();
      if (!trimmedUrl || !/^https?:\/\//i.test(trimmedUrl)) {
        setError('Please enter a valid URL starting with https:// or http://.');
        return;
      }
      const newDoc: VaultDocument = {
        id,
        title: title.trim(),
        year,
        semester,
        subject: subject.trim() || 'General',
        category,
        sourceType: 'external-link',
        url: trimmedUrl,
        important,
        addedAt: today,
        description: description.trim() || `Saved reference link for Year ${year}, Semester ${semester}.`,
      };
      onAddDocument(newDoc);
      resetAndClose();
      return;
    }

    if (!noteContent.trim()) {
      setError('Please add some content for your study note.');
      return;
    }
    const newDoc: VaultDocument = {
      id,
      title: title.trim(),
      year,
      semester,
      subject: subject.trim() || 'General',
      category,
      sourceType: 'note',
      noteContent: noteContent.trim(),
      important,
      addedAt: today,
      description:
        description.trim() ||
        noteContent.trim().slice(0, 120) + (noteContent.trim().length > 120 ? '…' : ''),
    };
    onAddDocument(newDoc);
    resetAndClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[2px]"
      onClick={resetAndClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-doc-title"
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 id="add-doc-title" className="font-display text-lg font-semibold text-slate-900">
              Add Document
            </h2>
            <p className="text-xs text-slate-500">
              Store files, reference links, or study notes organized by year and semester.
            </p>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
            aria-label="Close add document modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="max-h-[80vh] overflow-y-auto px-6 py-5 space-y-5">
          {/* Source Type Segmented Tabs */}
          <div className="grid grid-cols-3 gap-1 rounded-lg bg-slate-100 p-1">
            {[
              { id: 'file' as AddMode, label: 'Upload File', icon: FileUp },
              { id: 'link' as AddMode, label: 'Save Link', icon: Link2 },
              { id: 'note' as AddMode, label: 'Quick Note', icon: StickyNote },
            ].map((item) => {
              const Icon = item.icon;
              const active = mode === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setMode(item.id);
                    setError(null);
                  }}
                  className={`flex items-center justify-center gap-2 rounded-md px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Mode-Specific Input */}
          {mode === 'file' && (
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                handleFilePicked(e.dataTransfer.files?.[0] || null);
              }}
              onClick={() => fileInputRef.current?.click()}
              className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed px-6 py-7 text-center transition-colors ${
                isDragging
                  ? 'border-blue-600 bg-blue-50/70'
                  : 'border-slate-300 bg-slate-50 hover:border-slate-400 hover:bg-slate-100/70'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.md,.csv,.png,.jpg,.jpeg,.webp"
                onChange={(e) => handleFilePicked(e.target.files?.[0] || null)}
                className="hidden"
              />
              <FileUp className="h-6 w-6 text-blue-700" />
              {selectedFile ? (
                <div className="mt-2">
                  <p className="text-sm font-medium text-slate-900">{selectedFile.name}</p>
                  <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
                    {formatBytes(selectedFile.size)} · Click to replace file
                  </p>
                </div>
              ) : (
                <div className="mt-2">
                  <p className="text-sm font-medium text-slate-800">
                    Drop a PDF, Office file, image, or text document here
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Or click to browse · Saved privately in this browser
                  </p>
                </div>
              )}
            </div>
          )}

          {mode === 'link' && (
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Resource URL
              </label>
              <input
                type="url"
                value={externalUrl}
                onChange={(e) => setExternalUrl(e.target.value)}
                placeholder="https://ncert.nic.in/..."
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
              />
            </div>
          )}

          {mode === 'note' && (
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Note Content
              </label>
              <textarea
                rows={5}
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                placeholder="Write formulas, exam revision tips, viva questions, or lab observations..."
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm leading-6 text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
              />
            </div>
          )}

          {/* Common Metadata */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Document Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Data Structures Lab Record — Trees & Graphs"
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
                required
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Academic Year
              </label>
              <select
                value={year}
                onChange={(e) => {
                  const y = Number(e.target.value) as AcademicYear;
                  setYear(y);
                  const sems = y === 1 ? [1, 2] : y === 2 ? [3, 4] : [5, 6];
                  setSemester(sems[0] as SemesterNumber);
                }}
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
              >
                <option value={1}>Year 1 (2026–2027)</option>
                <option value={2}>Year 2 (2027–2028)</option>
                <option value={3}>Year 3 (2028–2029)</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Semester
              </label>
              <select
                value={semester}
                onChange={(e) => setSemester(Number(e.target.value) as SemesterNumber)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
              >
                {allowedSemesters.map((s) => (
                  <option key={s} value={s}>
                    Semester {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Subject / Course
              </label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g., Computer Fundamentals Lab"
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as DocCategory)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
              >
                {DOC_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Short Description (optional)
              </label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief note about what this file covers"
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
              />
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={important}
              onChange={(e) => setImportant(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-700"
            />
            Pin to Important Files for quick access
          </label>

          {error && (
            <p className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-3 border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={resetAndClose}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-blue-700 px-5 py-2 text-sm font-medium text-white hover:bg-blue-800 disabled:opacity-60 cursor-pointer"
            >
              {saving ? 'Saving…' : 'Save to Archive'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
