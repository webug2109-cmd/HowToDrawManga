import { Fragment, useEffect, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Download,
  Grid2X2,
} from 'lucide-react';
import { ExportModal } from './components/ExportModal';
import {
  CoverPage,
  HowToUsePage,
  TableOfContentsPage,
} from './components/FrontMatterPages';
import { InspectModal } from './components/InspectModal';
import { LessonDirectoryModal } from './components/LessonDirectoryModal';
import { LessonPage } from './components/LessonPage';
import { PracticePage } from './components/PracticePage';
import { LESSONS, Lesson, SECTIONS } from './data/bookData';
import { buildStandaloneBookHtml, downloadTextFile } from './utils/exportBook';

type ViewMode = 'spread' | 'print';

const STORAGE_SKETCHES_KEY = 'inkline_manga_sketches_v1';
const STORAGE_COMPLETED_KEY = 'inkline_manga_completed_v1';

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('spread');
  // spreadIndex: 0 = Cover (p.1), 1 = Front Matter (pp.2-3), 2..65 = Lessons 1..64
  const [spreadIndex, setSpreadIndex] = useState<number>(2);
  const [directoryOpen, setDirectoryOpen] = useState(false);
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [inspectedLesson, setInspectedLesson] = useState<Lesson | null>(null);
  const [includeSketchesInPrint, setIncludeSketchesInPrint] = useState(true);
  const [pendingPrint, setPendingPrint] = useState(false);

  const [sketches, setSketches] = useState<Record<number, string>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_SKETCHES_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const [completedLessons, setCompletedLessons] = useState<
    Record<number, boolean>
  >(() => {
    try {
      const raw = localStorage.getItem(STORAGE_COMPLETED_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const handleSaveSketch = (lessonNum: number, dataUrl: string | null) => {
    setSketches((prev) => {
      const next = { ...prev };
      if (dataUrl) {
        next[lessonNum] = dataUrl;
      } else {
        delete next[lessonNum];
      }
      try {
        localStorage.setItem(STORAGE_SKETCHES_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors gracefully
      }
      return next;
    });
  };

  const handleToggleComplete = (lessonNum: number) => {
    setCompletedLessons((prev) => {
      const next = { ...prev, [lessonNum]: !prev[lessonNum] };
      try {
        localStorage.setItem(STORAGE_COMPLETED_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const handleImportBackup = (data: {
    sketches: Record<number, string>;
    completedLessons: Record<number, boolean>;
  }) => {
    setSketches(data.sketches);
    setCompletedLessons(data.completedLessons);
    try {
      localStorage.setItem(STORAGE_SKETCHES_KEY, JSON.stringify(data.sketches));
      localStorage.setItem(
        STORAGE_COMPLETED_KEY,
        JSON.stringify(data.completedLessons)
      );
    } catch {
      // Ignore storage errors
    }
  };

  const triggerPrint = () => {
    if (viewMode !== 'print') {
      setViewMode('print');
      setPendingPrint(true);
    } else {
      window.print();
    }
  };

  useEffect(() => {
    if (!pendingPrint || viewMode !== 'print') return;
    const timer = window.setTimeout(() => {
      setPendingPrint(false);
      window.print();
    }, 150);
    return () => window.clearTimeout(timer);
  }, [pendingPrint, viewMode]);

  useEffect(() => {
    if (viewMode !== 'spread' || directoryOpen || inspectedLesson || exportModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowLeft') {
        setSpreadIndex((prev) => Math.max(0, prev - 1));
      } else if (e.key === 'ArrowRight') {
        setSpreadIndex((prev) => Math.min(65, prev + 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [viewMode, directoryOpen, inspectedLesson, exportModalOpen]);

  const activeLesson: Lesson | null =
    spreadIndex >= 2 ? LESSONS[spreadIndex - 2] : null;
  const completedCount = Object.values(completedLessons).filter(Boolean).length;

  const jumpToLesson = (lessonNum: number) => {
    setViewMode('spread');
    setSpreadIndex(lessonNum + 1);
  };

  return (
    <div className="min-h-screen bg-[#F7F3F2] text-[#1C1B1C] flex flex-col">
      {/* Three-Zone Top Bar (Hidden on Print) */}
      <header className="no-print bg-white border-b-2 border-black px-6 py-3.5">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-8">
          <a
            href="#cover"
            onClick={(e) => {
              e.preventDefault();
              setViewMode('spread');
              setSpreadIndex(0);
            }}
            className="font-headline text-[24px] leading-none tracking-tight text-black whitespace-nowrap shrink-0"
          >
            Inkline Manga
          </a>

          <nav
            className="hidden md:flex items-center gap-6 text-[14px] font-semibold text-[#5F5E5F]"
            aria-label="Workbook sections"
          >
            <button
              type="button"
              onClick={() => {
                setViewMode('spread');
                setSpreadIndex(0);
              }}
              className={`whitespace-nowrap shrink-0 cursor-pointer pb-0.5 transition-colors ${
                viewMode === 'spread' && spreadIndex === 0
                  ? 'text-black border-b-2 border-black'
                  : 'hover:text-black'
              }`}
            >
              Cover
            </button>
            <button
              type="button"
              onClick={() => {
                setViewMode('spread');
                setSpreadIndex(1);
              }}
              className={`whitespace-nowrap shrink-0 cursor-pointer pb-0.5 transition-colors ${
                viewMode === 'spread' && spreadIndex === 1
                  ? 'text-black border-b-2 border-black'
                  : 'hover:text-black'
              }`}
            >
              Front Matter
            </button>
            <button
              type="button"
              onClick={() => {
                setViewMode('spread');
                if (spreadIndex < 2) setSpreadIndex(2);
              }}
              className={`whitespace-nowrap shrink-0 cursor-pointer pb-0.5 transition-colors ${
                viewMode === 'spread' && spreadIndex >= 2
                  ? 'text-black border-b-2 border-black'
                  : 'hover:text-black'
              }`}
            >
              Workbook Spread
            </button>
            <button
              type="button"
              onClick={() => setViewMode('print')}
              className={`whitespace-nowrap shrink-0 cursor-pointer pb-0.5 transition-colors ${
                viewMode === 'print'
                  ? 'text-black border-b-2 border-black'
                  : 'hover:text-black'
              }`}
            >
              Print Book
            </button>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setExportModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 text-[12px] font-semibold uppercase tracking-wider text-white bg-black hover:bg-[#1E3A8A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4" />
              <span>Save / Export</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Strip */}
      <div className="no-print md:hidden bg-white border-b border-[#C8C5CB] px-4 py-2 flex items-center justify-between gap-2 overflow-x-auto">
        <button
          type="button"
          onClick={() => {
            setViewMode('spread');
            setSpreadIndex(0);
          }}
          className={`px-2.5 py-1 text-[12px] font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
            viewMode === 'spread' && spreadIndex === 0
              ? 'bg-black text-white'
              : 'text-[#5F5E5F]'
          }`}
        >
          Cover
        </button>
        <button
          type="button"
          onClick={() => {
            setViewMode('spread');
            setSpreadIndex(1);
          }}
          className={`px-2.5 py-1 text-[12px] font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
            viewMode === 'spread' && spreadIndex === 1
              ? 'bg-black text-white'
              : 'text-[#5F5E5F]'
          }`}
        >
          Contents
        </button>
        <button
          type="button"
          onClick={() => {
            setViewMode('spread');
            if (spreadIndex < 2) setSpreadIndex(2);
          }}
          className={`px-2.5 py-1 text-[12px] font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
            viewMode === 'spread' && spreadIndex >= 2
              ? 'bg-black text-white'
              : 'text-[#5F5E5F]'
          }`}
        >
          Workbook
        </button>
        <button
          type="button"
          onClick={() => setViewMode('print')}
          className={`px-2.5 py-1 text-[12px] font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
            viewMode === 'print' ? 'bg-black text-white' : 'text-[#5F5E5F]'
          }`}
        >
          Print Book
        </button>
      </div>

      {/* Spread Mode Workspace Toolbar */}
      {viewMode === 'spread' && (
        <div className="no-print bg-[#FDF8F8] border-b border-[#C8C5CB] px-4 sm:px-6 py-3">
          <div className="max-w-[1440px] mx-auto flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSpreadIndex((prev) => Math.max(0, prev - 1))}
                  disabled={spreadIndex === 0}
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-white border border-black text-[12px] font-semibold uppercase tracking-wider text-black hover:bg-black hover:text-white disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-black transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Prev</span>
                </button>

                <button
                  type="button"
                  onClick={() => setDirectoryOpen(true)}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white border border-black text-[12px] font-semibold uppercase tracking-wider text-black hover:bg-[#F7F3F2] transition-colors cursor-pointer whitespace-nowrap tabular-nums"
                >
                  <Grid2X2 className="w-4 h-4" />
                  <span>
                    {spreadIndex === 0
                      ? 'Cover · Page 01'
                      : spreadIndex === 1
                        ? 'Front Matter · Pages 02–03'
                        : `Lesson ${String(activeLesson!.num).padStart(2, '0')} / 64 · Pages ${String(
                            activeLesson!.leftPage
                          ).padStart(2, '0')}–${String(
                            activeLesson!.rightPage
                          ).padStart(2, '0')}`}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setSpreadIndex((prev) => Math.min(65, prev + 1))}
                  disabled={spreadIndex === 65}
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-white border border-black text-[12px] font-semibold uppercase tracking-wider text-black hover:bg-black hover:text-white disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-black transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-3 text-[13px] text-[#5F5E5F] tabular-nums">
                <span>{completedCount} / 64 Completed</span>
                <span aria-hidden="true">·</span>
                <span>131 Pages Total</span>
              </div>
            </div>

            {/* 9-Section Quick Jump Bar */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
              {SECTIONS.map((sec) => {
                const isCurrentSec = activeLesson?.sectionId === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => jumpToLesson(sec.firstLesson)}
                    className={`px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isCurrentSec
                        ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                        : 'bg-white text-[#47464B] border-[#C8C5CB] hover:border-black hover:text-black'
                    }`}
                  >
                    {sec.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-6">
        {viewMode === 'spread' ? (
          <div className="max-w-[1440px] mx-auto">
            {spreadIndex === 0 && (
              <div className="max-w-3xl mx-auto">
                <CoverPage onStartWorkbook={() => setSpreadIndex(1)} />
              </div>
            )}

            {spreadIndex === 1 && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
                <HowToUsePage />
                <TableOfContentsPage onSelectSection={jumpToLesson} />
              </div>
            )}

            {activeLesson && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
                <LessonPage
                  lesson={activeLesson}
                  isCompleted={Boolean(completedLessons[activeLesson.num])}
                  onToggleComplete={handleToggleComplete}
                  onInspectImage={(l) => setInspectedLesson(l)}
                />
                <PracticePage
                  lesson={activeLesson}
                  savedSketch={sketches[activeLesson.num]}
                  onSaveSketch={handleSaveSketch}
                />
              </div>
            )}
          </div>
        ) : (
          <div id="print-book-root" className="flex flex-col">
            {/* Screen-only Print Instructions Banner matching the Stitch design */}
            <aside className="no-print max-w-3xl w-full mx-auto mb-6 bg-white border border-black p-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <BookOpen className="w-5 h-5 text-black shrink-0" />
                <p className="text-[14px] leading-[21px] text-[#1C1B1C]">
                  Print-ready 8.5 × 11 in layout: use{' '}
                  <strong>File → Print → Save as PDF</strong> or click Print Now.
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <label className="inline-flex items-center gap-2 text-[12px] font-semibold text-[#47464B] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={includeSketchesInPrint}
                    onChange={(e) => setIncludeSketchesInPrint(e.target.checked)}
                    className="accent-black w-4 h-4"
                  />
                  <span>Include sketches</span>
                </label>
                <button
                  type="button"
                  onClick={() => {
                    const html = buildStandaloneBookHtml(
                      sketches,
                      includeSketchesInPrint
                    );
                    downloadTextFile(
                      html,
                      'How-to-Draw-Manga-131-Pages.html',
                      'text/html;charset=utf-8'
                    );
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-black text-white text-[11px] font-semibold uppercase tracking-wider hover:bg-[#1E3A8A] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Book</span>
                </button>
              </div>
            </aside>

            {/* Page 1: Cobalt & Gold Cover */}
            <CoverPage isPrintMode />

            {/* Page 2: Front Matter / How to Use This Book */}
            <HowToUsePage isPrintMode />

            {/* Page 3: Table of Contents */}
            <TableOfContentsPage isPrintMode />

            {/* Pages 4–131: All 64 Lesson Pages + 64 Facing Practice Pages */}
            {LESSONS.map((lesson) => (
              <Fragment key={lesson.num}>
                <LessonPage lesson={lesson} isPrintMode />
                <PracticePage
                  lesson={lesson}
                  isPrintMode
                  savedSketch={
                    includeSketchesInPrint ? sketches[lesson.num] : undefined
                  }
                />
              </Fragment>
            ))}
          </div>
        )}
      </main>

      <LessonDirectoryModal
        isOpen={directoryOpen}
        currentLessonNum={activeLesson?.num ?? 1}
        completedLessons={completedLessons}
        onClose={() => setDirectoryOpen(false)}
        onSelectLesson={jumpToLesson}
      />

      <InspectModal
        lesson={inspectedLesson}
        onClose={() => setInspectedLesson(null)}
      />

      <ExportModal
        isOpen={exportModalOpen}
        sketches={sketches}
        completedLessons={completedLessons}
        includeSketchesInPrint={includeSketchesInPrint}
        onToggleIncludeSketches={setIncludeSketchesInPrint}
        onPrintDirect={triggerPrint}
        onImportBackup={handleImportBackup}
        onClose={() => setExportModalOpen(false)}
      />
    </div>
  );
}
