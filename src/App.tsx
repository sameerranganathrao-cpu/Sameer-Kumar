import { useCallback, useEffect, useState } from 'react';
import Header from './components/Header';
import OverviewSection from './components/OverviewSection';
import ArchiveSection from './components/ArchiveSection';
import DocumentViewerModal from './components/DocumentViewerModal';
import AddDocumentModal from './components/AddDocumentModal';
import CommandSearchModal from './components/CommandSearchModal';
import BcaLabRecordModal from './components/BcaLabRecordModal';
import {
  AcademicYear,
  AppSection,
  SemesterNumber,
  VaultDocument,
} from './types';
import { STUDENT_PROFILE, USER_GUIDES } from './data/seedData';
import {
  deleteUploadedFileBlob,
  loadDocuments,
  saveDocuments,
} from './lib/storage';

export default function App() {
  const [activeSection, setActiveSection] = useState<AppSection>('overview');
  const [documents, setDocuments] = useState<VaultDocument[]>(() => loadDocuments());

  const [viewingDoc, setViewingDoc] = useState<VaultDocument | null>(null);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [addDefaults, setAddDefaults] = useState<{ year: AcademicYear; semester: SemesterNumber }>({
    year: 1,
    semester: 1,
  });
  const [searchOpen, setSearchOpen] = useState(false);
  const [bcaRecordOpen, setBcaRecordOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const notify = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // Persist documents
  useEffect(() => {
    saveDocuments(documents);
  }, [documents]);

  // Global Cmd/Ctrl + K quick search shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleOpenAddModal = (year: AcademicYear = 1, semester: SemesterNumber = 1) => {
    setAddDefaults({ year, semester });
    setAddModalOpen(true);
  };

  const handleAddDocument = (doc: VaultDocument) => {
    setDocuments((prev) => [doc, ...prev]);
    notify(`Added “${doc.title}” to Year ${doc.year}, Semester ${doc.semester}.`);
  };

  const handleToggleImportant = (id: string) => {
    setDocuments((prev) => {
      const target = prev.find((d) => d.id === id);
      if (target) {
        notify(
          target.important
            ? `Removed “${target.title}” from Important Files.`
            : `Pinned “${target.title}” to Important Files.`,
        );
      }
      return prev.map((d) => (d.id === id ? { ...d, important: !d.important } : d));
    });
    setViewingDoc((prev) => (prev && prev.id === id ? { ...prev, important: !prev.important } : prev));
  };

  const handleUpdateDocument = (updated: VaultDocument) => {
    setDocuments((prev) => prev.map((d) => (d.id === updated.id ? updated : d)));
    setViewingDoc(updated);
  };

  const handleDeleteDocument = async (doc: VaultDocument) => {
    if (doc.isBundled) return;
    if (doc.blobKey) {
      try {
        await deleteUploadedFileBlob(doc.blobKey);
      } catch {
        // Ignore IndexedDB cleanup error
      }
    }
    setDocuments((prev) => prev.filter((d) => d.id !== doc.id));
    notify(`Removed “${doc.title}”.`);
  };

  const handleExportIndex = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      student: STUDENT_PROFILE,
      documentCount: documents.length,
      documents: documents.map(({ blobKey: _blobKey, ...rest }) => rest),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cs-study-vault-index-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Exported document index backup (JSON).');
  };

  return (
    <div className="min-h-screen bg-[#F6F7F9] text-slate-900 flex flex-col">
      <Header
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        onOpenAddModal={() => handleOpenAddModal(1, 1)}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 pb-20 sm:px-6 lg:px-8">
        {activeSection === 'overview' && (
          <OverviewSection
            documents={documents}
            onOpenDocument={(doc) => setViewingDoc(doc)}
            onToggleImportant={handleToggleImportant}
            onDeleteDocument={handleDeleteDocument}
            onOpenAddModal={handleOpenAddModal}
            onNavigateImportant={() => {
              setActiveSection('important');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenSearch={() => setSearchOpen(true)}
            onOpenBcaRecord={() => setBcaRecordOpen(true)}
          />
        )}

        {activeSection === 'important' && (
          <ArchiveSection
            documents={documents}
            importantOnly
            onOpenDocument={(doc) => setViewingDoc(doc)}
            onToggleImportant={handleToggleImportant}
            onDeleteDocument={handleDeleteDocument}
            onOpenAddModal={handleOpenAddModal}
            onExportIndex={handleExportIndex}
            onOpenBcaRecord={() => setBcaRecordOpen(true)}
          />
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            CS Study Vault · {STUDENT_PROFILE.name} ({STUDENT_PROFILE.rollNo}) · {STUDENT_PROFILE.cohort}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => setBcaRecordOpen(true)}
              className="hover:text-slate-900 cursor-pointer"
            >
              1st Sem BCA Lab Record
            </button>
            <button
              type="button"
              onClick={handleExportIndex}
              className="hover:text-slate-900 cursor-pointer"
            >
              Export Index
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="hover:text-slate-900 cursor-pointer"
            >
              Quick Search
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <DocumentViewerModal
        doc={viewingDoc}
        onClose={() => setViewingDoc(null)}
        onToggleImportant={handleToggleImportant}
        onUpdateDocument={handleUpdateDocument}
        onDeleteDocument={handleDeleteDocument}
        onNotify={notify}
      />

      <AddDocumentModal
        open={addModalOpen}
        defaultYear={addDefaults.year}
        defaultSemester={addDefaults.semester}
        onClose={() => setAddModalOpen(false)}
        onAddDocument={handleAddDocument}
      />

      <CommandSearchModal
        open={searchOpen}
        documents={documents}
        onClose={() => setSearchOpen(false)}
        onSelectDocument={(doc) => setViewingDoc(doc)}
      />

      <BcaLabRecordModal
        open={bcaRecordOpen}
        guides={USER_GUIDES}
        onClose={() => setBcaRecordOpen(false)}
      />

      {/* Minimal Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-medium text-white shadow-lg"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
