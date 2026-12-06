import { useEffect } from 'react';
import { X } from 'lucide-react';
import { Lesson } from '../data/bookData';
import { MangaImage } from './MangaImage';

interface InspectModalProps {
  lesson: Lesson | null;
  onClose: () => void;
}

export function InspectModal({ lesson, onClose }: InspectModalProps) {
  useEffect(() => {
    if (!lesson) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lesson, onClose]);

  if (!lesson) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Inspect ${lesson.title}`}
    >
      <div
        className="bg-white border-2 border-black max-w-2xl w-full p-6 flex flex-col gap-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between border-b-2 border-black pb-2">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5F5E5F] tabular-nums">
              LESSON {String(lesson.num).padStart(2, '0')} · {lesson.sectionId.toUpperCase()}
            </span>
            <h3 className="font-headline text-[28px] leading-[32px] text-black">
              {lesson.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 border border-[#C8C5CB] hover:border-black text-black cursor-pointer"
            aria-label="Close plate viewer"
          >
            <X className="w-5 h-5" />
          </button>
        </header>

        <div className="border-2 border-black bg-white p-6 flex items-center justify-center">
          <MangaImage
            src={lesson.imageUrl}
            alt={lesson.title}
            className="w-full max-h-[55vh] object-contain"
          />
        </div>

        <p className="text-[14px] leading-[21px] text-[#47464B]">
          {lesson.summary}
        </p>
      </div>
    </div>
  );
}
