import { useEffect, useRef, useState } from 'react';
import {
  Brush,
  Download,
  Eraser,
  Eye,
  Lightbulb,
  PenLine,
  Pencil,
  RotateCcw,
  Undo2,
} from 'lucide-react';
import { Lesson } from '../data/bookData';
import { MangaImage } from './MangaImage';

type ToolType = 'pencil' | 'fineliner' | 'brush' | 'eraser';

interface PracticePageProps {
  lesson: Lesson;
  isPrintMode?: boolean;
  savedSketch?: string;
  onSaveSketch?: (lessonNum: number, dataUrl: string | null) => void;
}

const TOOL_CONFIG: Record<
  ToolType,
  { label: string; color: string; width: number; alpha: number }
> = {
  pencil: { label: 'HB Pencil', color: '#6B7280', width: 2, alpha: 0.55 },
  fineliner: { label: '0.3mm Liner', color: '#09090B', width: 2.5, alpha: 1 },
  brush: { label: 'Brush Pen', color: '#000000', width: 5.5, alpha: 1 },
  eraser: { label: 'Eraser', color: '#000000', width: 16, alpha: 1 },
};

export function PracticePage({
  lesson,
  isPrintMode = false,
  savedSketch,
  onSaveSketch,
}: PracticePageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [tool, setTool] = useState<ToolType>('fineliner');
  const [guideOpacity, setGuideOpacity] = useState<number>(0.15);
  const [history, setHistory] = useState<string[]>([]);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);

  const [canvasSize, setCanvasSize] = useState<{ width: number; height: number }>({
    width: 600,
    height: 460,
  });

  // Keep canvas backing buffer matched 1:1 with displayed container size
  useEffect(() => {
    if (isPrintMode) return;
    const container = containerRef.current;
    if (!container) return;

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      const w = Math.max(300, Math.round(rect.width));
      const h = Math.max(360, Math.round(rect.height));
      setCanvasSize((prev) =>
        prev.width === w && prev.height === h ? prev : { width: w, height: h }
      );
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(container);
    return () => observer.disconnect();
  }, [isPrintMode]);

  // Sync canvas contents when lesson changes, canvas resizes, or savedSketch loads
  useEffect(() => {
    if (isPrintMode) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (savedSketch) {
      const img = new Image();
      img.onload = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      };
      img.src = savedSketch;
      setHistory([savedSketch]);
    } else {
      setHistory([]);
    }
  }, [lesson.num, isPrintMode, savedSketch, canvasSize]);

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (isPrintMode) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const pt = getPoint(e);
    lastPointRef.current = pt;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const cfg = TOOL_CONFIG[tool];
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = cfg.width;
    ctx.globalAlpha = cfg.alpha;
    if (tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = cfg.color;
    }
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
    ctx.lineTo(pt.x + 0.01, pt.y + 0.01);
    ctx.stroke();
    ctx.restore();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || isPrintMode) return;
    const canvas = canvasRef.current;
    const last = lastPointRef.current;
    if (!canvas || !last) return;

    const pt = getPoint(e);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cfg = TOOL_CONFIG[tool];
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = cfg.width;
    ctx.globalAlpha = cfg.alpha;
    if (tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = cfg.color;
    }
    ctx.beginPath();
    ctx.moveTo(last.x, last.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
    ctx.restore();

    lastPointRef.current = pt;
  };

  const finishStroke = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    setHistory((prev) => [...prev.slice(-14), dataUrl]);
    onSaveSketch?.(lesson.num, dataUrl);
  };

  const handleUndo = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const nextHistory = history.slice(0, -1);
    setHistory(nextHistory);
    const prevSnapshot = nextHistory[nextHistory.length - 1];

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (prevSnapshot) {
      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      };
      img.src = prevSnapshot;
      onSaveSketch?.(lesson.num, prevSnapshot);
    } else {
      onSaveSketch?.(lesson.num, null);
    }
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHistory([]);
    onSaveSketch?.(lesson.num, null);
  };

  const handleDownloadSketch = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // Composite white grid + user sketch into a clean downloadable PNG
    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = canvas.width;
    exportCanvas.height = canvas.height;
    const ctx = exportCanvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);

    ctx.strokeStyle = '#E5E2E1';
    ctx.lineWidth = 1;
    for (let x = 0; x <= exportCanvas.width; x += 24) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, exportCanvas.height);
      ctx.stroke();
    }
    for (let y = 0; y <= exportCanvas.height; y += 24) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(exportCanvas.width, y);
      ctx.stroke();
    }

    ctx.drawImage(canvas, 0, 0);
    const link = document.createElement('a');
    link.download = `manga-lesson-${String(lesson.num).padStart(2, '0')}-sketch.png`;
    link.href = exportCanvas.toDataURL('image/png');
    link.click();
  };

  return (
    <section
      className={`${
        isPrintMode ? 'book-page mx-auto mb-6' : 'book-page-spread'
      } bg-white border-2 border-black rounded-none p-8 flex flex-col justify-between gap-4 shadow-sm`}
    >
      <div className="flex flex-col gap-4 flex-1">
        <header className="flex items-center justify-between border-b-2 border-black pb-2">
          <span className="text-[11px] leading-4 tracking-wider font-semibold text-[#5F5E5F] uppercase">
            PRACTICE PAGE · YOUR TURN
          </span>
          <span className="text-[11px] leading-4 tracking-[0.5px] font-semibold text-[#5F5E5F] tabular-nums">
            LESSON {String(lesson.num).padStart(2, '0')}
          </span>
        </header>

        <article className="bg-[#F7F3F2] border border-[#C8C5CB] rounded-[4px] p-4 flex items-center gap-3">
          <Lightbulb className="w-5 h-5 text-black shrink-0" strokeWidth={1.75} />
          <p className="text-[14px] leading-[21px] text-[#47464B] text-balance">
            {lesson.tip}
          </p>
        </article>

        {!isPrintMode && (
          <div className="no-print flex flex-wrap items-center justify-between gap-2 bg-[#F7F3F2] border border-[#C8C5CB] p-2">
            <div className="flex items-center gap-1" role="group" aria-label="Drawing tools">
              <button
                type="button"
                onClick={() => setTool('pencil')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                  tool === 'pencil'
                    ? 'bg-black text-white'
                    : 'bg-white text-[#1C1B1C] border border-[#C8C5CB] hover:border-black'
                }`}
              >
                <Pencil className="w-3.5 h-3.5" />
                <span>HB</span>
              </button>
              <button
                type="button"
                onClick={() => setTool('fineliner')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                  tool === 'fineliner'
                    ? 'bg-black text-white'
                    : 'bg-white text-[#1C1B1C] border border-[#C8C5CB] hover:border-black'
                }`}
              >
                <PenLine className="w-3.5 h-3.5" />
                <span>0.3mm</span>
              </button>
              <button
                type="button"
                onClick={() => setTool('brush')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                  tool === 'brush'
                    ? 'bg-black text-white'
                    : 'bg-white text-[#1C1B1C] border border-[#C8C5CB] hover:border-black'
                }`}
              >
                <Brush className="w-3.5 h-3.5" />
                <span>Brush</span>
              </button>
              <button
                type="button"
                onClick={() => setTool('eraser')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                  tool === 'eraser'
                    ? 'bg-black text-white'
                    : 'bg-white text-[#1C1B1C] border border-[#C8C5CB] hover:border-black'
                }`}
              >
                <Eraser className="w-3.5 h-3.5" />
                <span>Erase</span>
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  setGuideOpacity((prev) =>
                    prev === 0.15 ? 0.35 : prev === 0.35 ? 0 : 0.15
                  )
                }
                className="inline-flex items-center gap-1 px-2 py-1.5 bg-white border border-[#C8C5CB] hover:border-black text-[11px] font-semibold uppercase tracking-wider text-[#1C1B1C] cursor-pointer whitespace-nowrap tabular-nums"
                title="Cycle faint guide opacity"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Guide {Math.round(guideOpacity * 100)}%</span>
              </button>
              <button
                type="button"
                onClick={handleUndo}
                disabled={history.length === 0}
                className="inline-flex items-center justify-center p-1.5 bg-white border border-[#C8C5CB] hover:border-black disabled:opacity-40 text-[#1C1B1C] cursor-pointer disabled:cursor-not-allowed"
                title="Undo stroke"
                aria-label="Undo stroke"
              >
                <Undo2 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={handleClear}
                disabled={history.length === 0}
                className="inline-flex items-center justify-center p-1.5 bg-white border border-[#C8C5CB] hover:border-black disabled:opacity-40 text-[#1C1B1C] cursor-pointer disabled:cursor-not-allowed"
                title="Clear grid"
                aria-label="Clear practice grid"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={handleDownloadSketch}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-black text-white hover:bg-[#1E3A8A] text-[11px] font-semibold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap"
                title="Download this practice page as PNG"
                aria-label="Save sketch as PNG"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Save PNG</span>
              </button>
            </div>
          </div>
        )}

        <div
          ref={containerRef}
          className="practice-grid relative border border-[#C8C5CB] flex-1 min-h-[420px] p-4 flex items-center justify-center overflow-hidden"
        >
          <div
            className="pointer-events-none select-none flex items-center justify-center"
            style={{ opacity: isPrintMode ? 0.15 : guideOpacity }}
          >
            <MangaImage
              src={lesson.imageUrl}
              alt={`Faint practice guide for ${lesson.title}`}
              className="w-72 h-72 sm:w-80 sm:h-80 object-contain"
            />
          </div>

          {isPrintMode ? (
            savedSketch && (
              <img
                src={savedSketch}
                alt={`Your sketch for ${lesson.title}`}
                className="absolute inset-0 w-full h-full object-contain pointer-events-none"
              />
            )
          ) : (
            <canvas
              ref={canvasRef}
              width={canvasSize.width}
              height={canvasSize.height}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={finishStroke}
              onPointerCancel={finishStroke}
              className="absolute inset-0 w-full h-full touch-none cursor-crosshair"
            />
          )}
        </div>
      </div>

      <footer className="border-t border-[#C8C5CB] pt-2 flex items-center justify-between">
        <span className="text-[11px] leading-4 tracking-[0.5px] font-semibold text-[#5F5E5F] uppercase">
          SECTION {String(lesson.sectionIndex).padStart(2, '0')} · {lesson.sectionId.toUpperCase()}
        </span>
        <span className="text-[11px] leading-4 tracking-[0.5px] font-semibold text-[#5F5E5F] tabular-nums">
          PAGE {String(lesson.rightPage).padStart(2, '0')}
        </span>
      </footer>
    </section>
  );
}
