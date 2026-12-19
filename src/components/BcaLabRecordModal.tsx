import { useEffect, useState } from 'react';
import { Download, Printer, X } from 'lucide-react';
import { GuideItem } from '../types';
import { BUNDLED_DOCUMENTS, GUIDE_GROUPS, STUDENT_PROFILE } from '../data/seedData';
import PdfPreview from './PdfPreview';

interface BcaLabRecordModalProps {
  open: boolean;
  guides: GuideItem[];
  onClose: () => void;
}

type RecordTab = 'index' | 'part-a' | 'part-b';

export default function BcaLabRecordModal({
  open,
  guides,
  onClose,
}: BcaLabRecordModalProps) {
  const [activeTab, setActiveTab] = useState<RecordTab>('index');

  const partADoc = BUNDLED_DOCUMENTS.find((d) => d.id === 'doc-part-a-hardware')!;
  const partBDoc = BUNDLED_DOCUMENTS.find((d) => d.id === 'doc-part-b-practicals')!;

  useEffect(() => {
    if (!open) return;
    setActiveTab('index');
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const partAGuides = guides.filter((g) => g.group === 'part-a');
  const partBGuides = guides.filter((g) => g.group !== 'part-a');
  const totalPages = (partADoc.pageCount || 0) + (partBDoc.pageCount || 0);

  const handlePrint = () => {
    setActiveTab('index');
    setTimeout(() => window.print(), 60);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-3 sm:p-6 backdrop-blur-[2px] print:static print:bg-white print:p-0"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="bca-record-title"
    >
      <div
        className="flex h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl print:h-auto print:max-w-none print:rounded-none print:border-0 print:shadow-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 sm:px-6 print:border-b-2 print:border-slate-900">
          <div className="min-w-0 flex-1">
            <h2
              id="bca-record-title"
              className="font-display text-lg sm:text-xl font-semibold text-slate-900"
            >
              1st Sem BCA Lab Record
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {STUDENT_PROFILE.name} · Roll {STUDENT_PROFILE.rollNo} · {STUDENT_PROFILE.currentCourse} · Part A & Part B ({totalPages} pages total)
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0 print:hidden">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save as PDF
            </button>

            <a
              href={partADoc.url}
              download={partADoc.fileName}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" />
              Part A
            </a>

            <a
              href={partBDoc.url}
              download={partBDoc.fileName}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3 py-2 text-xs font-medium text-white hover:bg-blue-800 whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" />
              Part B
            </a>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
              aria-label="Close BCA 1st Sem Lab Record"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Tab Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-2.5 sm:px-6 print:hidden">
          <div className="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 p-1">
            {(
              [
                { id: 'index', label: 'Complete Index (27 Experiments)' },
                { id: 'part-a', label: 'Part A PDF (2 pages)' },
                { id: 'part-b', label: 'Part B PDF (7 pages)' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto bg-slate-100 print:overflow-visible print:bg-white">
          {activeTab === 'index' && (
            <div className="mx-auto max-w-5xl space-y-8 p-5 sm:p-8 print:max-w-none print:p-4">
              {/* Record Metadata Header */}
              <div className="rounded-xl border border-slate-200 bg-white p-6 print:rounded-none print:border-slate-300">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 text-sm">
                  <div>
                    <p className="text-xs text-slate-500">Student Name</p>
                    <p className="mt-1 font-semibold text-slate-900">{STUDENT_PROFILE.name}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Roll / Reg. No.</p>
                    <p className="mt-1 font-mono font-semibold text-slate-900 tabular-nums">
                      {STUDENT_PROFILE.rollNo}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Program & Semester</p>
                    <p className="mt-1 font-semibold text-slate-900">BCA · Year 1, Sem 1</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Academic Year</p>
                    <p className="mt-1 font-mono font-semibold text-slate-900 tabular-nums">2026</p>
                  </div>
                </div>
              </div>

              {/* Part A Table */}
              <section className="overflow-hidden rounded-xl border border-slate-200 bg-white print:rounded-none print:border-slate-300">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3.5">
                  <div>
                    <h3 className="font-display text-base font-semibold text-slate-900">
                      Part A: Theory & Hardware Foundations
                    </h3>
                    <p className="text-xs text-slate-500">5 experiments · 2 pages</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('part-a')}
                    className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-blue-700 hover:bg-blue-50 cursor-pointer print:hidden"
                  >
                    Preview Part A PDF
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[520px] border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500">
                        <th className="px-5 py-2.5 font-medium w-20">No.</th>
                        <th className="px-4 py-2.5 font-medium">Experiment Title</th>
                        <th className="px-5 py-2.5 font-medium text-right w-24">Page</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {partAGuides.map((g) => (
                        <tr key={g.id} className="hover:bg-slate-50/70">
                          <td className="px-5 py-3 font-mono text-slate-500 tabular-nums">A.{g.number}</td>
                          <td className="px-4 py-3 font-medium text-slate-900">{g.title}</td>
                          <td className="px-5 py-3 text-right font-mono text-slate-600 tabular-nums">
                            {g.sourcePage}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Part B Table */}
              <section className="overflow-hidden rounded-xl border border-slate-200 bg-white print:rounded-none print:border-slate-300">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3.5">
                  <div>
                    <h3 className="font-display text-base font-semibold text-slate-900">
                      Part B: Hands-On Practical Record
                    </h3>
                    <p className="text-xs text-slate-500">
                      22 practicals across MS-Word, MS-Excel, MS-PowerPoint, Internet Search & Flowgorithm · 7 pages
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('part-b')}
                    className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-blue-700 hover:bg-blue-50 cursor-pointer print:hidden"
                  >
                    Preview Part B PDF
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[520px] border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500">
                        <th className="px-5 py-2.5 font-medium w-28">Section</th>
                        <th className="px-4 py-2.5 font-medium">Practical Title</th>
                        <th className="px-5 py-2.5 font-medium text-right w-24">Page</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {partBGuides.map((g) => {
                        const groupShort = GUIDE_GROUPS.find((grp) => grp.key === g.group)?.shortLabel || g.group;
                        return (
                          <tr key={g.id} className="hover:bg-slate-50/70">
                            <td className="px-5 py-3 text-slate-600 whitespace-nowrap">
                              {groupShort} #{g.number}
                            </td>
                            <td className="px-4 py-3 font-medium text-slate-900">{g.title}</td>
                            <td className="px-5 py-3 text-right font-mono text-slate-600 tabular-nums">
                              {g.sourcePage}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {activeTab === 'part-a' && partADoc.url && (
            <PdfPreview
              url={partADoc.url}
              title={partADoc.title}
              downloadFileName={partADoc.fileName}
            />
          )}

          {activeTab === 'part-b' && partBDoc.url && (
            <PdfPreview
              url={partBDoc.url}
              title={partBDoc.title}
              downloadFileName={partBDoc.fileName}
            />
          )}
        </div>
      </div>
    </div>
  );
}
