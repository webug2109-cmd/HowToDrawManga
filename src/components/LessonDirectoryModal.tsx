import { useEffect, useState } from 'react';
import { CheckCircle2, Search, X } from 'lucide-react';
import { LESSONS, SECTIONS } from '../data/bookData';
import { MangaImage } from './MangaImage';

interface LessonDirectoryModalProps {
  isOpen: boolean;
  currentLessonNum: number;
  completedLessons: Record<number, boolean>;
  onClose: () => void;
  onSelectLesson: (lessonNum: number) => void;
}

export function LessonDirectoryModal({
  isOpen,
  currentLessonNum,
  completedLessons,
  onClose,
  onSelectLesson,
}: LessonDirectoryModalProps) {
  const [selectedSection, setSelectedSection] = useState<string>('All');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filtered = LESSONS.filter((lesson) => {
    const matchesSection =
      selectedSection === 'All' || lesson.sectionId === selectedSection;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      lesson.title.toLowerCase().includes(q) ||
      lesson.sectionId.toLowerCase().includes(q) ||
      String(lesson.num).padStart(2, '0').includes(q);
    return matchesSection && matchesQuery;
  });

  const completedCount = Object.values(completedLessons).filter(Boolean).length;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Lesson Index"
    >
      <div
        className="bg-white border-2 border-black w-full max-w-4xl max-h-[85vh] flex flex-col shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between border-b-2 border-black px-6 py-4 gap-4">
          <div>
            <h2 className="font-headline text-[28px] leading-[32px] text-black">
              64-Lesson Curriculum Index
            </h2>
            <p className="text-[13px] text-[#5F5E5F] tabular-nums">
              {completedCount} of 64 lessons completed · Pages 4–131
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 border border-[#C8C5CB] hover:border-black text-black cursor-pointer"
            aria-label="Close lesson directory"
          >
            <X className="w-5 h-5" />
          </button>
        </header>

        <div className="border-b border-[#C8C5CB] px-6 py-3 flex flex-col gap-3 bg-[#F7F3F2]">
          <div className="relative">
            <Search className="w-4 h-4 text-[#5F5E5F] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search lessons by title, topic, or number..."
              className="w-full bg-white border border-[#C8C5CB] focus:border-black focus:outline-none pl-9 pr-4 py-2 text-[14px] text-[#1C1B1C]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedSection('All')}
              className={`px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider border transition-colors cursor-pointer whitespace-nowrap ${
                selectedSection === 'All'
                  ? 'bg-black text-white border-black'
                  : 'bg-white text-[#47464B] border-[#C8C5CB] hover:border-black'
              }`}
            >
              All Sections (64)
            </button>
            {SECTIONS.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => setSelectedSection(sec.id)}
                className={`px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider border transition-colors cursor-pointer whitespace-nowrap ${
                  selectedSection === sec.id
                    ? 'bg-black text-white border-black'
                    : 'bg-white text-[#47464B] border-[#C8C5CB] hover:border-black'
                }`}
              >
                {sec.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-y-auto p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.length === 0 ? (
            <div className="col-span-full py-12 text-center text-[#5F5E5F] text-[14px]">
              No lessons match "{query}". Try clearing your search filter.
            </div>
          ) : (
            filtered.map((lesson) => {
              const isCurrent = lesson.num === currentLessonNum;
              const isDone = Boolean(completedLessons[lesson.num]);
              return (
                <button
                  key={lesson.num}
                  type="button"
                  onClick={() => {
                    onSelectLesson(lesson.num);
                    onClose();
                  }}
                  className={`text-left border-2 p-3 flex items-start gap-3 transition-colors cursor-pointer ${
                    isCurrent
                      ? 'border-[#1E3A8A] bg-[#F7F3F2]'
                      : 'border-[#C8C5CB] bg-white hover:border-black'
                  }`}
                >
                  <div className="w-16 h-16 border border-[#C8C5CB] bg-white shrink-0 flex items-center justify-center overflow-hidden p-1">
                    <MangaImage
                      src={lesson.imageUrl}
                      alt={lesson.title}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5F5E5F] tabular-nums">
                        L{String(lesson.num).padStart(2, '0')} · pp.{lesson.leftPage}–{lesson.rightPage}
                      </span>
                      {isDone && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-black shrink-0" />
                      )}
                    </div>
                    <h3 className="text-[14px] font-semibold text-black truncate mt-0.5">
                      {lesson.title}
                    </h3>
                    <p className="text-[12px] text-[#5F5E5F] truncate">
                      {lesson.sectionId}
                    </p>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
