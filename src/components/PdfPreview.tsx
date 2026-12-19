import { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfjsWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

interface PdfPreviewProps {
  url: string;
  title: string;
  downloadFileName?: string;
}

interface PdfPageCanvasProps {
  pdfDoc: pdfjsLib.PDFDocumentProxy;
  pageNumber: number;
  scale: number;
}

function PdfPageCanvas({ pdfDoc, pageNumber, scale }: PdfPageCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [rendering, setRendering] = useState(true);

  useEffect(() => {
    let cancelled = false;
    let renderTask: pdfjsLib.RenderTask | null = null;

    const renderPage = async () => {
      setRendering(true);
      try {
        const page = await pdfDoc.getPage(pageNumber);
        if (cancelled) return;
        const canvas = canvasRef.current;
        if (!canvas) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = page.getViewport({ scale });
        const outputViewport = page.getViewport({ scale: scale * dpr });

        canvas.width = Math.floor(outputViewport.width);
        canvas.height = Math.floor(outputViewport.height);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        renderTask = page.render({
          canvas,
          canvasContext: ctx,
          viewport: outputViewport,
        });
        await renderTask.promise;
      } catch (err) {
        if ((err as { name?: string })?.name !== 'RenderingCancelledException') {
          // Handled silently per page
        }
      } finally {
        if (!cancelled) setRendering(false);
      }
    };

    renderPage();

    return () => {
      cancelled = true;
      if (renderTask) {
        renderTask.cancel();
      }
    };
  }, [pdfDoc, pageNumber, scale]);

  return (
    <div className="relative mx-auto w-fit overflow-hidden rounded-md border border-slate-300 bg-white shadow-sm">
      <canvas ref={canvasRef} className="block max-w-full h-auto" />
      {rendering && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/75 text-xs text-slate-500">
          Rendering page {pageNumber}…
        </div>
      )}
    </div>
  );
}

export default function PdfPreview({ url, title, downloadFileName }: PdfPreviewProps) {
  const [pdfDoc, setPdfDoc] = useState<pdfjsLib.PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [viewMode, setViewMode] = useState<'all' | 'single'>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [scale, setScale] = useState(1.25);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let loadingTask: pdfjsLib.PDFDocumentLoadingTask | null = null;

    setLoading(true);
    setError(false);
    setPdfDoc(null);
    setNumPages(0);
    setCurrentPage(1);

    const loadPdf = async () => {
      try {
        loadingTask = pdfjsLib.getDocument({ url });
        const doc = await loadingTask.promise;
        if (cancelled) {
          return;
        }
        setPdfDoc(doc);
        setNumPages(doc.numPages);
      } catch {
        if (!cancelled) {
          setError(true);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadPdf();

    return () => {
      cancelled = true;
      if (loadingTask) {
        loadingTask.destroy();
      }
    };
  }, [url]);

  const zoomOut = () => setScale((s) => Math.max(0.75, Math.round((s - 0.25) * 100) / 100));
  const zoomIn = () => setScale((s) => Math.min(2.25, Math.round((s + 0.25) * 100) / 100));

  return (
    <div className="flex h-full flex-col bg-slate-200/70">
      {/* PDF Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-white px-4 py-2 text-xs text-slate-700 print:hidden">
        <div className="flex items-center gap-2">
          {numPages > 0 && (
            <>
              <div className="inline-flex items-center gap-1 rounded-md bg-slate-100 p-0.5">
                <button
                  type="button"
                  onClick={() => setViewMode('all')}
                  className={`rounded px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                    viewMode === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  All Pages
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('single')}
                  className={`rounded px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                    viewMode === 'single' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Single Page
                </button>
              </div>

              {viewMode === 'single' ? (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={currentPage <= 1}
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    className="inline-flex h-7 w-7 items-center justify-center rounded border border-slate-200 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                    aria-label="Previous page"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                  <span className="px-2 font-mono tabular-nums text-[11px] text-slate-700">
                    Page {currentPage} / {numPages}
                  </span>
                  <button
                    type="button"
                    disabled={currentPage >= numPages}
                    onClick={() => setCurrentPage((p) => Math.min(numPages, p + 1))}
                    className="inline-flex h-7 w-7 items-center justify-center rounded border border-slate-200 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                    aria-label="Next page"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                  {numPages} {numPages === 1 ? 'page' : 'pages'}
                </span>
              )}
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          {!error && numPages > 0 && (
            <div className="flex items-center gap-1 border-r border-slate-200 pr-2">
              <button
                type="button"
                onClick={zoomOut}
                disabled={scale <= 0.75}
                className="inline-flex h-7 w-7 items-center justify-center rounded border border-slate-200 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                aria-label="Zoom out"
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setScale(1.25)}
                className="min-w-[44px] rounded px-1.5 py-1 text-center font-mono text-[11px] tabular-nums hover:bg-slate-100 cursor-pointer"
                title="Reset zoom"
              >
                {Math.round((scale / 1.25) * 100)}%
              </button>
              <button
                type="button"
                onClick={zoomIn}
                disabled={scale >= 2.25}
                className="inline-flex h-7 w-7 items-center justify-center rounded border border-slate-200 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                aria-label="Zoom in"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
          >
            <ExternalLink className="h-3 w-3" />
            Open PDF
          </a>
          <a
            href={url}
            download={downloadFileName || `${title}.pdf`}
            className="inline-flex items-center gap-1 rounded bg-blue-700 px-2.5 py-1 text-[11px] font-medium text-white hover:bg-blue-800 whitespace-nowrap"
          >
            <Download className="h-3 w-3" />
            Download
          </a>
        </div>
      </div>

      {/* Rendered PDF Pages Viewport */}
      <div className="flex-1 overflow-auto p-4 sm:p-6">
        {loading ? (
          <div className="flex h-full min-h-[300px] items-center justify-center text-sm text-slate-600">
            Loading PDF preview…
          </div>
        ) : error ? (
          <div className="flex h-full flex-col gap-4">
            <iframe
              src={url}
              title={title}
              className="min-h-[500px] w-full flex-1 rounded-lg border border-slate-300 bg-white"
            />
          </div>
        ) : pdfDoc ? (
          <div className="space-y-5">
            {(viewMode === 'single'
              ? [currentPage]
              : Array.from({ length: numPages }, (_, i) => i + 1)
            ).map((pageNum) => (
              <div key={pageNum} className="space-y-1.5">
                {viewMode === 'all' && (
                  <p className="text-center font-mono text-[11px] text-slate-500 tabular-nums">
                    Page {pageNum} of {numPages}
                  </p>
                )}
                <PdfPageCanvas pdfDoc={pdfDoc} pageNumber={pageNum} scale={scale} />
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
