import { CheckCircle2, Circle, ZoomIn } from 'lucide-react';
import { Lesson } from '../data/bookData';
import { MangaImage } from './MangaImage';

interface LessonPageProps {
  lesson: Lesson;
  isPrintMode?: boolean;
  isCompleted?: boolean;
  onToggleComplete?: (lessonNum: number) => void;
  onInspectImage?: (lesson: Lesson) => void;
}

export function LessonPage({
  lesson,
  isPrintMode = false,
  isCompleted = false,
  onToggleComplete,
  onInspectImage,
}: LessonPageProps) {
  return (
    <section
      className={`${
        isPrintMode ? 'book-page mx-auto mb-6' : 'book-page-spread'
      } bg-white border-2 border-black rounded-none p-8 flex flex-col justify-between gap-4 shadow-sm`}
    >
      <div className="flex flex-col gap-4">
        <header className="flex items-center justify-between border-b-2 border-black pb-2 gap-2">
          <span className="inline-flex items-center px-2 py-1 rounded-[4px] border border-black bg-white text-black uppercase whitespace-nowrap">
            <span className="text-[11px] leading-4 tracking-[0.5px] font-semibold">
              Section {String(lesson.sectionIndex).padStart(2, '0')} · {lesson.sectionId}
            </span>
          </span>
          <div className="flex items-center gap-3 shrink-0">
            {!isPrintMode && onToggleComplete && (
              <button
                type="button"
                onClick={() => onToggleComplete(lesson.num)}
                className={`no-print inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider border transition-colors cursor-pointer whitespace-nowrap ${
                  isCompleted
                    ? 'bg-black text-white border-black'
                    : 'bg-white text-[#47464B] border-[#C8C5CB] hover:border-black hover:text-black'
                }`}
                title={isCompleted ? 'Mark as incomplete' : 'Mark lesson completed'}
              >
                {isCompleted ? (
                  <CheckCircle2 className="w-3.5 h-3.5" />
                ) : (
                  <Circle className="w-3.5 h-3.5" />
                )}
                <span>{isCompleted ? 'Completed' : 'Mark Done'}</span>
              </button>
            )}
            <span className="text-[11px] leading-4 tracking-[0.5px] font-semibold text-[#5F5E5F] tabular-nums whitespace-nowrap">
              LESSON {String(lesson.num).padStart(2, '0')} OF 64
            </span>
          </div>
        </header>

        <div>
          <h2 className="font-headline text-[36px] leading-[40px] tracking-[-0.25px] text-black">
            {lesson.title}
          </h2>
          <p className="text-[14px] leading-[21px] text-[#47464B] text-pretty mt-1">
            {lesson.summary}
          </p>
        </div>

        <div className="relative group bg-white border-2 border-black rounded-none p-4 flex items-center justify-center">
          <MangaImage
            src={lesson.imageUrl}
            alt={lesson.title}
            className="w-72 h-72 sm:w-80 sm:h-80 object-contain"
          />
          {!isPrintMode && onInspectImage && (
            <button
              type="button"
              onClick={() => onInspectImage(lesson)}
              className="no-print absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-white/95 border border-black text-[11px] font-semibold uppercase tracking-wider text-black opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity cursor-pointer"
              aria-label={`Inspect ${lesson.title} reference plate`}
            >
              <ZoomIn className="w-3.5 h-3.5" />
              <span>Inspect Ink</span>
            </button>
          )}
        </div>

        <ul className="flex flex-col gap-2.5">
          <li className="flex items-start gap-2.5">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-black text-white shrink-0 text-[11px] font-semibold tabular-nums">
              1
            </span>
            <div className="flex flex-col">
              <span className="text-[16px] leading-[22px] font-semibold text-black">
                Light pencil layout
              </span>
              <span className="text-[14px] leading-[21px] text-[#47464B]">
                Block in the main proportions for {lesson.title.toLowerCase()} using an HB pencil.
              </span>
            </div>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-black text-white shrink-0 text-[11px] font-semibold tabular-nums">
              2
            </span>
            <div className="flex flex-col">
              <span className="text-[16px] leading-[22px] font-semibold text-black">
                Refine key shapes
              </span>
              <span className="text-[14px] leading-[21px] text-[#47464B]">
                Check symmetry, silhouette balance, and feature placement before inking.
              </span>
            </div>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-black text-white shrink-0 text-[11px] font-semibold tabular-nums">
              3
            </span>
            <div className="flex flex-col">
              <span className="text-[16px] leading-[22px] font-semibold text-black">
                Clean ink line art
              </span>
              <span className="text-[14px] leading-[21px] text-[#47464B]">
                Trace final contours with a 0.3mm fineliner and thicken outer edges for clarity.
              </span>
            </div>
          </li>
        </ul>
      </div>

      <footer className="border-t border-[#C8C5CB] pt-2 flex items-center justify-between">
        <span className="text-[11px] leading-4 tracking-[0.5px] font-semibold text-[#5F5E5F] tabular-nums">
          PAGE {String(lesson.leftPage).padStart(2, '0')}
        </span>
        <span className="text-[11px] leading-4 tracking-[0.5px] font-semibold text-[#5F5E5F]">
          HOW TO DRAW MANGA
        </span>
      </footer>
    </section>
  );
}
