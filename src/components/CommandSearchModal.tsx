import { useEffect, useMemo, useRef, useState } from 'react';
import { FileText, Pin, Search, X } from 'lucide-react';
import { VaultDocument } from '../types';

interface CommandSearchModalProps {
  open: boolean;
  documents: VaultDocument[];
  onClose: () => void;
  onSelectDocument: (doc: VaultDocument) => void;
}

export default function CommandSearchModal({
  open,
  documents,
  onClose,
  onSelectDocument,
}: CommandSearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const trimmed = query.trim().toLowerCase();

  const matchedDocs = useMemo(() => {
    if (!trimmed) return documents;
    return documents.filter((doc) =>
      [doc.title, doc.subject, doc.category, doc.description, `year ${doc.year}`, `sem ${doc.semester}`, doc.fileName || '']
        .join(' ')
        .toLowerCase()
        .includes(trimmed),
    );
  }, [documents, trimmed]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/45 px-4 pt-16 sm:pt-24 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Quick search"
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3.5">
          <Search className="h-4 w-4 text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search documents, BCA lab records, notes…"
            className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3 space-y-2">
          {matchedDocs.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500">
              No matching documents found for “{query}”.
            </div>
          ) : (
            <div>
              <p className="px-2 pb-1.5 text-xs font-medium text-slate-500">
                Documents ({matchedDocs.length})
              </p>
              <div className="space-y-0.5">
                {matchedDocs.map((doc) => (
                  <button
                    key={doc.id}
                    type="button"
                    onClick={() => {
                      onSelectDocument(doc);
                      onClose();
                    }}
                    className="flex w-full items-start gap-3 rounded-lg px-2.5 py-2.5 text-left transition-colors hover:bg-slate-100 cursor-pointer"
                  >
                    <FileText className="mt-0.5 h-4 w-4 text-blue-700 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-slate-900 truncate">
                          {doc.title}
                        </span>
                        {doc.important && (
                          <Pin className="h-3 w-3 text-blue-700 shrink-0" />
                        )}
                      </div>
                      <p className="mt-0.5 text-xs text-slate-500">
                        Year {doc.year} · Sem {doc.semester} · {doc.category}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
