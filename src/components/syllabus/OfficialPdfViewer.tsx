import React, { useState, useRef, useEffect, useCallback } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import {
  BookOpen,
  Download,
  ExternalLink,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  ShieldCheck,
  FileText,
  Filter,
  CheckCircle,
  AlertCircle,
  Clock,
  Sparkles,
  Layers,
  GraduationCap,
  Loader2
} from 'lucide-react';
import { SyllabusDocument, AcademicYear, Subject } from '../../types';
import { api } from '../../services/api';
import collegeLogo from '../../assets/images/college_logo_emblem_1786263185389.jpg';

// Initialize PDF.js worker
if (typeof window !== 'undefined' && !pdfjsLib.GlobalWorkerOptions.workerSrc) {
  pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.js';
}

interface OfficialPdfViewerProps {
  document: SyllabusDocument | null;
  academicYear: AcademicYear;
  academicLevel: 'FY' | 'SY' | 'TY';
  selectedSemester?: number;
  availableSubjects?: Subject[];
  userRole?: string;
  onOpenSuperAdminUpload?: () => void;
}

export const OfficialPdfViewer: React.FC<OfficialPdfViewerProps> = ({
  document,
  academicYear,
  academicLevel,
  selectedSemester,
  availableSubjects = [],
  userRole,
  onOpenSuperAdminUpload
}) => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [showSubjectFilter, setShowSubjectFilter] = useState<boolean>(false);
  const [subjectFilterType, setSubjectFilterType] = useState<'ALL' | 'THEORY' | 'PRACTICAL'>('ALL');
  const [selectedSubjectInfo, setSelectedSubjectInfo] = useState<Subject | null>(null);

  // PDF.js State & Refs
  const viewerContainerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const renderTaskRef = useRef<any>(null);

  const [pdfDoc, setPdfDoc] = useState<any>(null);
  const [actualTotalPages, setActualTotalPages] = useState<number>(document?.pageCount || 4);
  const [isLoadingPdf, setIsLoadingPdf] = useState<boolean>(true);
  const [pdfLoadError, setPdfLoadError] = useState<string | null>(null);
  const [isRenderingPage, setIsRenderingPage] = useState<boolean>(false);

  const totalPages = actualTotalPages || document?.pageCount || 1;
  const pdfSourceUrl = document ? (document.pdfUrl || `/api/syllabus/pdf/${document.id}`) : '';

  // Reset page when document changes
  useEffect(() => {
    setCurrentPage(1);
    setZoomLevel(100);
    setSelectedSubjectInfo(null);
  }, [document?.id, selectedSemester]);

  // Load PDF document using PDF.js from the exact working URL
  useEffect(() => {
    if (!pdfSourceUrl) {
      setIsLoadingPdf(false);
      return;
    }

    let isMounted = true;
    setIsLoadingPdf(true);
    setPdfLoadError(null);

    const resolvedWorkerUrl = typeof window !== 'undefined'
      ? `${window.location.origin}/pdf.worker.min.js`
      : '/pdf.worker.min.js';

    if (!pdfjsLib.GlobalWorkerOptions.workerSrc) {
      pdfjsLib.GlobalWorkerOptions.workerSrc = resolvedWorkerUrl;
    }

    const resolvedUrl = typeof window !== 'undefined' && pdfSourceUrl.startsWith('/')
      ? `${window.location.origin}${pdfSourceUrl}`
      : pdfSourceUrl;

    // Detect cross-origin URL that would fail browser CORS in fetch()
    const isCrossOrigin =
      typeof window !== 'undefined' &&
      resolvedUrl.startsWith('http') &&
      !resolvedUrl.startsWith(window.location.origin);

    // If cross-origin, load via same-origin streaming route or proxy so CORS never blocks PDF.js
    const primaryUrl = isCrossOrigin
      ? (document?.id ? `/api/syllabus/pdf/${document.id}` : `/api/syllabus/proxy?url=${encodeURIComponent(resolvedUrl)}`)
      : resolvedUrl;

    const fallbackUrl = document?.id ? `/api/syllabus/pdf/${document.id}` : undefined;

    let activeLoadingTask: any = null;

    const attemptLoad = (urlToTry: string, allowFallback: boolean) => {
      const fullUrl = typeof window !== 'undefined' && urlToTry.startsWith('/')
        ? `${window.location.origin}${urlToTry}`
        : urlToTry;

      const token = api.getAuthToken();
      const loadingTask = pdfjsLib.getDocument({
        url: fullUrl,
        httpHeaders: token ? { Authorization: `Bearer ${token}` } : undefined,
        withCredentials: true,
        cMapUrl: 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/cmaps/',
        cMapPacked: true,
      });
      activeLoadingTask = loadingTask;

      loadingTask.promise
        .then(loadedDoc => {
          if (!isMounted) return;
          setPdfDoc(loadedDoc);
          setActualTotalPages(loadedDoc.numPages);
          setIsLoadingPdf(false);
          setPdfLoadError(null);
        })
        .catch(err => {
          if (!isMounted) return;
          if (allowFallback && fallbackUrl && fallbackUrl !== urlToTry) {
            console.warn(`PDF loading failed for ${urlToTry}, retrying with server stream endpoint: ${fallbackUrl}`);
            attemptLoad(fallbackUrl, false);
            return;
          }
          console.error('Failed to load PDF with PDF.js:', err);
          setPdfLoadError(err.message || 'Unable to render embedded PDF document.');
          setIsLoadingPdf(false);
        });
    };

    attemptLoad(primaryUrl, primaryUrl !== fallbackUrl);

    return () => {
      isMounted = false;
      if (activeLoadingTask) {
        activeLoadingTask.destroy().catch(() => {});
      }
    };
  }, [pdfSourceUrl, document?.id]);

  // Render current page to Canvas with vector crispness and zoom support
  useEffect(() => {
    if (!pdfDoc || !canvasRef.current) return;

    let isCancelled = false;
    setIsRenderingPage(true);

    if (renderTaskRef.current) {
      renderTaskRef.current.cancel();
      renderTaskRef.current = null;
    }

    pdfDoc.getPage(currentPage).then((page: any) => {
      if (isCancelled || !canvasRef.current) return;

      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');
      if (!context) return;

      // Base scale 1.5 * (zoomLevel / 100) ensures crisp text on high-DPI displays
      const scale = (zoomLevel / 100) * 1.5;
      const viewport = page.getViewport({ scale });

      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);

      const renderContext = {
        canvasContext: context,
        viewport: viewport,
      };

      const task = page.render(renderContext);
      renderTaskRef.current = task;

      task.promise
        .then(() => {
          if (!isCancelled) {
            setIsRenderingPage(false);
            renderTaskRef.current = null;
          }
        })
        .catch((err: any) => {
          if (err?.name !== 'RenderingCancelledException') {
            console.warn('PDF render error:', err);
          }
          if (!isCancelled) {
            setIsRenderingPage(false);
          }
        });
    }).catch((err: any) => {
      console.warn('PDF getPage error:', err);
      if (!isCancelled) {
        setIsRenderingPage(false);
      }
    });

    return () => {
      isCancelled = true;
      if (renderTaskRef.current) {
        renderTaskRef.current.cancel();
        renderTaskRef.current = null;
      }
    };
  }, [pdfDoc, currentPage, zoomLevel]);

  // Keyboard navigation listener (Left / Right arrow)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowLeft') {
        setCurrentPage(prev => Math.max(prev - 1, 1));
      } else if (e.key === 'ArrowRight') {
        setCurrentPage(prev => Math.min(prev + 1, totalPages));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [totalPages]);

  // Fullscreen change listener
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!window.document.fullscreenElement);
    };
    window.document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      window.document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const toggleFullscreen = async () => {
    if (!viewerContainerRef.current) return;
    try {
      if (!window.document.fullscreenElement) {
        await viewerContainerRef.current.requestFullscreen();
      } else {
        await window.document.exitFullscreen();
      }
    } catch (err) {
      console.warn('Fullscreen error:', err);
    }
  };

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 15, 200));
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 15, 50));
  };

  const handleZoomReset = () => {
    setZoomLevel(100);
  };

  const handlePrevPage = () => {
    setCurrentPage(prev => Math.max(prev - 1, 1));
  };

  const handleNextPage = () => {
    setCurrentPage(prev => Math.min(prev + 1, totalPages));
  };

  // If no document is uploaded / available for this level
  if (!document) {
    const isFY = academicLevel === 'FY' || academicYear.startsWith('FY');
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 sm:p-12 text-center space-y-6 shadow-xl">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
          <BookOpen className="w-8 h-8" />
        </div>

        <div className="max-w-md mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>Official Curriculum Status</span>
          </div>

          <h3 className="text-xl font-bold text-white">
            {isFY
              ? 'FY.B.Sc.IT Syllabus Unavailable'
              : `${academicLevel}.B.Sc.IT Syllabus Not Yet Uploaded`}
          </h3>

          <p className="text-sm text-slate-300 leading-relaxed font-medium">
            {isFY ? (
              <span className="text-amber-200 bg-amber-950/40 p-3 rounded-xl block border border-amber-800/40">
                &ldquo;FY syllabus is currently unavailable. The official FY syllabus will be added when it is provided.&rdquo;
              </span>
            ) : (
              `Official curriculum document for ${academicYear} is currently being processed by the Board of Studies.`
            )}
          </p>

          <p className="text-xs text-slate-400">
            The College Management System strictly displays verified official SPPU documents in original PDF format without text modification or manual reconstruction.
          </p>
        </div>

        {userRole === 'SUPER_ADMIN' && onOpenSuperAdminUpload && (
          <div className="pt-2">
            <button
              onClick={onOpenSuperAdminUpload}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-all shadow-lg shadow-blue-500/20 inline-flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              Upload Official {academicLevel} Syllabus PDF
            </button>
          </div>
        )}
      </div>
    );
  }

  // Filter theory vs practical subjects
  const filteredSubjects = availableSubjects.filter(sub => {
    if (subjectFilterType === 'THEORY') return sub.category !== 'PRACTICAL' && !sub.name.toLowerCase().includes('practical') && !sub.code.endsWith('P');
    if (subjectFilterType === 'PRACTICAL') return sub.category === 'PRACTICAL' || sub.name.toLowerCase().includes('practical') || sub.code.endsWith('P');
    return true;
  });

  const pdfUrlWithPage = `${document.pdfUrl || `/api/syllabus/pdf/${document.id}`}#page=${currentPage}&zoom=${zoomLevel}`;
  const downloadUrl = `/api/syllabus/download/${document.id}`;

  return (
    <div
      ref={viewerContainerRef}
      className={`flex flex-col bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 ${
        isFullscreen ? 'fixed inset-0 z-50 rounded-none border-none h-screen' : 'w-full'
      }`}
    >
      {/* Top Document Header & Official Badges */}
      <div className="p-4 sm:p-5 bg-slate-900/90 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img
            src={collegeLogo}
            alt="Official College Logo"
            className="w-11 h-11 rounded-xl object-cover border border-slate-700 shadow-md shadow-blue-500/20 shrink-0"
            referrerPolicy="no-referrer"
          />
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-blue-500/10 text-blue-400 border border-blue-500/20">
                {academicLevel}.B.Sc.IT
              </span>
              <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" /> Official SPPU Source Document
              </span>
              {selectedSemester && (
                <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-800 text-slate-300 border border-slate-700">
                  Semester {selectedSemester}
                </span>
              )}
            </div>
            <h3 className="text-sm sm:text-base font-bold text-white mt-1 leading-snug">
              {document.title}
            </h3>
            <p className="text-[11px] text-slate-400 flex items-center gap-2 mt-0.5">
              <span>Original File: <code className="text-blue-300 font-mono">{document.fileName}</code></span>
              <span>•</span>
              <span>Size: {document.fileSize}</span>
              <span>•</span>
              <span>Total Pages: {totalPages}</span>
            </p>
          </div>
        </div>

        {/* Quick Actions (Download / Open External) */}
        <div className="flex items-center gap-2 self-end md:self-center flex-wrap">
          {availableSubjects.length > 0 && (
            <button
              onClick={() => setShowSubjectFilter(prev => !prev)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 border cursor-pointer ${
                showSubjectFilter
                  ? 'bg-blue-600/20 text-blue-400 border-blue-500/30'
                  : 'bg-slate-800/80 text-slate-300 border-slate-700 hover:text-white'
              }`}
              title="Classify Theory and Practical-only subjects"
            >
              <Filter className="w-3.5 h-3.5" />
              <span>Subject Classifier</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => void api.openProtectedPdf(downloadUrl, document.fileName, true)}
            className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-blue-500/20 flex items-center gap-1.5 cursor-pointer"
            title="Download unmodified original PDF"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Download</span> Official PDF
          </button>

          <button
            type="button"
            onClick={() => void api.openProtectedPdf(`/api/syllabus/pdf/${document.id}`, document.fileName, false)}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold border border-slate-700 transition-all flex items-center gap-1.5 cursor-pointer"
            title="Open PDF directly in a new browser window"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Open in Tab</span>
          </button>
        </div>
      </div>

      {/* Optional Subject Navigation / Filter Drawer */}
      {showSubjectFilter && availableSubjects.length > 0 && (
        <div className="bg-slate-950 border-b border-slate-800 p-4 animate-in fade-in duration-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
            <div>
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-blue-400" />
                CMS Subject Classification Navigation
              </div>
              <p className="text-[11px] text-slate-400">
                Filter course titles between Theory and Practical-only subjects (The original PDF below remains 100% complete and unmodified)
              </p>
            </div>

            <div className="inline-flex rounded-lg bg-slate-900 p-1 border border-slate-800 text-xs">
              <button
                onClick={() => setSubjectFilterType('ALL')}
                className={`px-3 py-1 rounded-md font-semibold transition-all cursor-pointer ${
                  subjectFilterType === 'ALL' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                All Courses ({availableSubjects.length})
              </button>
              <button
                onClick={() => setSubjectFilterType('THEORY')}
                className={`px-3 py-1 rounded-md font-semibold transition-all cursor-pointer ${
                  subjectFilterType === 'THEORY' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Theory Courses
              </button>
              <button
                onClick={() => setSubjectFilterType('PRACTICAL')}
                className={`px-3 py-1 rounded-md font-semibold transition-all cursor-pointer ${
                  subjectFilterType === 'PRACTICAL' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Practical-Only Courses
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-48 overflow-y-auto pr-1">
            {filteredSubjects.map(sub => {
              const isPractical = sub.category === 'PRACTICAL' || sub.name.toLowerCase().includes('practical') || sub.code.endsWith('P');
              return (
                <div
                  key={sub.id || sub.code}
                  onClick={() => setSelectedSubjectInfo(sub)}
                  className={`p-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between text-left ${
                    selectedSubjectInfo?.code === sub.code
                      ? 'bg-blue-950/60 border-blue-500/50 shadow-md'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="min-w-0 pr-2">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-mono font-bold text-blue-400">{sub.code}</span>
                      <span
                        className={`text-[9px] font-bold px-1.5 py-0.2 rounded ${
                          isPractical
                            ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                            : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        }`}
                      >
                        {isPractical ? 'Practical-Only' : 'Theory'}
                      </span>
                    </div>
                    <div className="text-xs font-medium text-slate-200 truncate mt-0.5">{sub.name}</div>
                  </div>
                  <div className="text-[10px] font-semibold text-slate-400 whitespace-nowrap">
                    {sub.credits} Credits
                  </div>
                </div>
              );
            })}
          </div>

          {selectedSubjectInfo && (
            <div className="mt-3 p-3 rounded-xl bg-slate-900 border border-blue-500/30 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-blue-400 shrink-0" />
                <span className="text-slate-300">
                  <strong className="text-white">{selectedSubjectInfo.code} - {selectedSubjectInfo.name}</strong> is detailed in the official PDF below.
                </span>
              </div>
              <button
                onClick={() => setSelectedSubjectInfo(null)}
                className="text-[11px] text-slate-400 hover:text-white underline ml-2"
              >
                Dismiss
              </button>
            </div>
          )}
        </div>
      )}

      {/* PDF Interactive Control Toolbar */}
      <div className="bg-slate-950 px-4 py-2.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
        {/* Page Navigation */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={handlePrevPage}
            disabled={currentPage <= 1}
            className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 disabled:opacity-30 disabled:cursor-not-allowed border border-slate-800 transition-all cursor-pointer"
            title="Previous page"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-1 text-slate-400 px-2 font-mono">
            <span>Page</span>
            <input
              type="number"
              min={1}
              max={totalPages}
              value={currentPage}
              onChange={e => {
                const val = parseInt(e.target.value, 10);
                if (!isNaN(val) && val >= 1 && val <= totalPages) {
                  setCurrentPage(val);
                }
              }}
              className="w-12 text-center bg-slate-900 border border-slate-800 rounded px-1 py-0.5 text-white font-bold focus:outline-none focus:border-blue-500"
            />
            <span>of {totalPages}</span>
          </div>

          <button
            onClick={handleNextPage}
            disabled={currentPage >= totalPages}
            className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 disabled:opacity-30 disabled:cursor-not-allowed border border-slate-800 transition-all cursor-pointer"
            title="Next page"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Zoom Controls */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={handleZoomOut}
            disabled={zoomLevel <= 50}
            className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 disabled:opacity-30 disabled:cursor-not-allowed border border-slate-800 transition-all cursor-pointer"
            title="Zoom out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>

          <button
            onClick={handleZoomReset}
            className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 font-mono text-[11px] font-semibold transition-all cursor-pointer"
            title="Fit to page / Reset zoom"
          >
            {zoomLevel}%
          </button>

          <button
            onClick={handleZoomIn}
            disabled={zoomLevel >= 200}
            className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 disabled:opacity-30 disabled:cursor-not-allowed border border-slate-800 transition-all cursor-pointer"
            title="Zoom in"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
        </div>

        {/* View Options & Fullscreen */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={toggleFullscreen}
            className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition-all cursor-pointer flex items-center gap-1.5"
            title={isFullscreen ? 'Exit full screen' : 'View full screen'}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            <span className="hidden sm:inline">{isFullscreen ? 'Exit Fullscreen' : 'Full Screen'}</span>
          </button>
        </div>
      </div>

      {/* Main PDF Viewer Display Area - High-Resolution In-Browser Canvas Renderer */}
      <div
        className={`relative bg-slate-950 flex-1 overflow-auto flex flex-col items-center p-3 sm:p-6 ${
          isFullscreen ? 'h-[calc(100vh-120px)]' : 'h-[750px] min-h-[600px]'
        }`}
      >
        {isLoadingPdf && (
          <div className="flex-1 flex flex-col items-center justify-center p-12 space-y-4 text-center my-auto">
            <div className="relative">
              <div className="w-12 h-12 border-3 border-blue-500/20 rounded-full" />
              <div className="w-12 h-12 border-3 border-blue-500 border-t-transparent rounded-full animate-spin absolute inset-0" />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-bold text-white">Rendering Official SPPU Syllabus Document...</p>
              <p className="text-xs text-slate-400">Loading vector document pages directly from source</p>
            </div>
          </div>
        )}

        {pdfLoadError && (
          <div className="flex-1 flex flex-col items-center justify-center p-8 space-y-4 text-center max-w-md my-auto">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div className="space-y-1.5">
              <h4 className="text-sm font-bold text-white">Official Document Render Status</h4>
              <p className="text-xs text-slate-300 leading-relaxed">{pdfLoadError}</p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => void api.openProtectedPdf(`/api/syllabus/pdf/${document.id}`, document.fileName, false)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-blue-500/20 flex items-center gap-1.5 cursor-pointer"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Open PDF in Tab
              </button>
              <button
                type="button"
                onClick={() => void api.openProtectedPdf(downloadUrl, document.fileName, true)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold border border-slate-700 transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Download File
              </button>
            </div>
          </div>
        )}

        {!isLoadingPdf && !pdfLoadError && (
          <div className="relative flex flex-col items-center my-auto py-2">
            {isRenderingPage && (
              <div className="absolute top-4 right-4 z-20 px-3 py-1.5 rounded-lg bg-slate-900/90 border border-slate-700 text-xs text-blue-300 flex items-center gap-2 shadow-xl backdrop-blur-md animate-in fade-in duration-150">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-400" />
                <span className="font-medium">Rendering Page {currentPage} of {totalPages}...</span>
              </div>
            )}

            {/* Rendered Official PDF Page Canvas */}
            <div className="p-2 sm:p-4 bg-slate-900/70 rounded-2xl border border-slate-800 shadow-2xl overflow-auto max-w-full flex justify-center">
              <canvas
                ref={canvasRef}
                className="bg-white rounded shadow-2xl block mx-auto transition-opacity duration-150"
                style={{
                  opacity: isRenderingPage ? 0.85 : 1,
                  maxWidth: zoomLevel <= 100 ? '100%' : 'none',
                  height: 'auto'
                }}
              />
            </div>

            {/* Quick Page Indicator underneath */}
            <div className="mt-3 flex items-center gap-2 text-[11px] text-slate-400 font-mono">
              <span>Page {currentPage} of {totalPages}</span>
              <span>•</span>
              <span>Zoom: {zoomLevel}%</span>
              <span>•</span>
              <span className="text-slate-400">Use ← → keys to flip pages</span>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Footer Notice */}
      <div className="px-4 py-2 bg-slate-950/80 border-t border-slate-800 text-[11px] text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>Original SPPU curriculum document • Unmodified binary source preserved</span>
        </div>
        <div className="text-[10px] text-slate-400 font-mono">
          Ref ID: {document.id} • SPPU Board of Studies
        </div>
      </div>
    </div>
  );
};
