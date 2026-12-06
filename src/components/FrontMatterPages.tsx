import { ArrowRight } from 'lucide-react';
import { COVER_HERO_IMAGE, SECTIONS } from '../data/bookData';
import { MangaImage } from './MangaImage';

interface CoverPageProps {
  isPrintMode?: boolean;
  onStartWorkbook?: () => void;
}

export function CoverPage({ isPrintMode = false, onStartWorkbook }: CoverPageProps) {
  return (
    <section
      className={`${
        isPrintMode ? 'book-page mx-auto mb-6' : 'book-page-spread'
      } cover-cobalt-page border-2 rounded-none p-8 flex flex-col justify-between gap-6 shadow-sm`}
    >
      <header className="flex items-center justify-between border-b-2 border-[#FACC15] pb-2">
        <span className="inline-flex items-center px-2 py-1 rounded-none uppercase bg-[#FACC15] text-[#0F172A]">
          <span className="text-[11px] leading-4 tracking-[0.5px] font-semibold">
            64 Step-by-Step Lessons
          </span>
        </span>
        <span className="text-[11px] leading-4 tracking-[0.5px] font-semibold uppercase tabular-nums text-[#FEF3C7]">
          8.5 × 11 IN · WORKBOOK EDITION
        </span>
      </header>

      <div className="flex flex-col gap-2">
        <p className="text-[13px] leading-[18px] font-semibold uppercase tracking-widest text-[#FACC15]">
          INKLINE MANGA STUDIO
        </p>
        <h1 className="font-display text-[44px] sm:text-[56px] leading-[1.07] tracking-[-0.5px] text-white text-balance">
          How to Draw Manga
        </h1>
        <p className="text-[20px] sm:text-[22px] leading-[28px] tracking-[-0.2px] font-bold text-[#DBEAFE] max-w-prose text-pretty">
          From First Pencil Guidelines to Expressions, Chibi Characters &amp; 4-Panel Comics
        </p>
      </div>

      <div className="relative border-2 border-[#FACC15] bg-white overflow-hidden">
        <MangaImage
          src={COVER_HERO_IMAGE}
          alt="Two original manga characters sketching with brush pen and notebook, black ink with crimson accents"
          className="w-full h-80 sm:h-96 object-cover object-top"
        />
        <div className="border-t-2 border-[#FACC15] bg-[#0F172A] px-4 py-2 flex items-center justify-between gap-4">
          <span className="text-[13px] leading-[18px] tracking-[0.2px] font-semibold text-white">
            Includes 64 Facing Grid Practice Pages
          </span>
          <span className="text-[11px] leading-4 tracking-[0.5px] font-semibold tabular-nums text-[#FACC15] whitespace-nowrap">
            132 PAGES · B&amp;W INTERIOR
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {!isPrintMode && onStartWorkbook && (
          <div className="no-print flex justify-end">
            <button
              type="button"
              onClick={onStartWorkbook}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#FACC15] text-[#0F172A] text-[13px] font-semibold uppercase tracking-wider hover:bg-[#FEF08A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Open Front Matter</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
        <footer className="grid grid-cols-3 gap-2 border-t-2 border-[#FACC15] pt-4">
          <div className="flex flex-col">
            <span className="text-[11px] leading-4 tracking-[0.5px] font-semibold uppercase tabular-nums text-[#FACC15]">
              PART 01–03
            </span>
            <span className="text-[14px] leading-[21px] text-white">
              Basics, Faces &amp; Eyes
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] leading-4 tracking-[0.5px] font-semibold uppercase tabular-nums text-[#FACC15]">
              PART 04–06
            </span>
            <span className="text-[14px] leading-[21px] text-white">
              Expressions, Hair &amp; Chibi
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] leading-4 tracking-[0.5px] font-semibold uppercase tabular-nums text-[#FACC15]">
              PART 07–09
            </span>
            <span className="text-[14px] leading-[21px] text-white">
              Bodies, Hands &amp; Comics
            </span>
          </div>
        </footer>
      </div>
    </section>
  );
}

interface HowToUsePageProps {
  isPrintMode?: boolean;
}

export function HowToUsePage({ isPrintMode = false }: HowToUsePageProps) {
  const steps = [
    {
      num: '1',
      title: 'Start light with an HB pencil',
      desc: 'Block in construction circles, center lines, and proportions using feather-light strokes over the faint grid.',
    },
    {
      num: '2',
      title: 'Refine shapes before inking',
      desc: 'Check eye spacing, jawline symmetry, and pose balance before switching to your fineliner or brush pen.',
    },
    {
      num: '3',
      title: 'Ink with confident line weight',
      desc: 'Use a slightly bolder line on outer character silhouettes and thinner lines on eyes, noses, and interior folds.',
    },
  ];

  return (
    <section
      className={`${
        isPrintMode ? 'book-page mx-auto mb-6' : 'book-page-spread'
      } bg-white border-2 border-black rounded-none p-8 flex flex-col justify-between gap-6 shadow-sm`}
    >
      <div className="flex flex-col gap-6">
        <header className="flex items-center justify-between border-b-2 border-black pb-2">
          <span className="text-[11px] leading-4 tracking-wider font-semibold text-[#5F5E5F] uppercase">
            FRONT MATTER · WORKBOOK GUIDE
          </span>
          <span className="text-[11px] leading-4 tracking-[0.5px] font-semibold text-[#5F5E5F] tabular-nums">
            PAGE 02
          </span>
        </header>

        <div className="flex flex-col gap-2">
          <h2 className="font-headline text-[36px] leading-[40px] tracking-[-0.25px] text-black">
            How to Use This Workbook
          </h2>
          <p className="text-[14px] leading-[21px] text-[#47464B] max-w-prose text-pretty">
            This 64-lesson workbook is built for hands-on daily practice. Every left-hand page breaks down one essential manga skill in clean black ink line art, and every facing right-hand page gives you a faint-grid workspace to sketch immediately.
          </p>
        </div>

        <ul className="flex flex-col gap-4">
          {steps.map((step) => (
            <li key={step.num} className="flex items-start gap-3">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-black text-white shrink-0 text-[11px] font-semibold tabular-nums">
                {step.num}
              </span>
              <div className="flex flex-col">
                <span className="text-[16px] leading-[22px] font-semibold text-black">
                  {step.title}
                </span>
                <span className="text-[14px] leading-[21px] text-[#47464B]">
                  {step.desc}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <footer className="border-t border-[#C8C5CB] pt-2 flex items-center justify-between">
        <span className="text-[11px] leading-4 tracking-[0.5px] font-semibold text-[#5F5E5F]">
          INKLINE MANGA STUDIO · ORIGINAL CHARACTERS
        </span>
        <span className="text-[11px] leading-4 tracking-[0.5px] font-semibold text-[#5F5E5F] tabular-nums">
          PAGE 02
        </span>
      </footer>
    </section>
  );
}

interface TableOfContentsPageProps {
  isPrintMode?: boolean;
  onSelectSection?: (firstLesson: number) => void;
}

export function TableOfContentsPage({
  isPrintMode = false,
  onSelectSection,
}: TableOfContentsPageProps) {
  return (
    <section
      className={`${
        isPrintMode ? 'book-page mx-auto mb-6' : 'book-page-spread'
      } bg-white border-2 border-black rounded-none p-8 flex flex-col justify-between gap-4 shadow-sm`}
    >
      <div className="flex flex-col gap-4">
        <header className="flex items-center justify-between border-b-2 border-black pb-2">
          <div>
            <span className="text-[11px] leading-4 tracking-wider font-semibold text-[#5F5E5F] uppercase">
              FRONT MATTER · 9 SECTIONS · 64 LESSONS
            </span>
            <h2 className="font-headline text-[36px] leading-[40px] tracking-[-0.25px] text-black">
              Table of Contents
            </h2>
          </div>
          <span className="text-[11px] leading-4 tracking-[0.5px] font-semibold text-[#5F5E5F] tabular-nums shrink-0">
            PAGE 03
          </span>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SECTIONS.map((sec) => {
            const interactiveProps =
              !isPrintMode && onSelectSection
                ? {
                    onClick: () => onSelectSection(sec.firstLesson),
                    role: 'button' as const,
                    tabIndex: 0,
                    onKeyDown: (e: React.KeyboardEvent) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectSection(sec.firstLesson);
                      }
                    },
                  }
                : {};

            return (
              <article
                key={sec.id}
                {...interactiveProps}
                className={`border-t-2 border-black pt-2 flex flex-col gap-1 ${
                  !isPrintMode && onSelectSection
                    ? 'cursor-pointer hover:bg-[#F7F3F2] transition-colors p-1.5 -m-1.5'
                    : ''
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-[16px] leading-[22px] font-semibold text-black">
                    {sec.label}
                  </h3>
                  <span className="text-[11px] leading-4 tracking-[0.5px] font-semibold text-[#5F5E5F] tabular-nums shrink-0">
                    {sec.range} · {sec.pages}
                  </span>
                </div>
                <p className="text-[14px] leading-[21px] text-[#47464B]">
                  {sec.summary}
                </p>
              </article>
            );
          })}
        </div>
      </div>

      <footer className="border-t border-[#C8C5CB] pt-2 flex items-center justify-between">
        <span className="text-[11px] leading-4 tracking-[0.5px] font-semibold text-[#5F5E5F]">
          HOW TO DRAW MANGA · COMPLETE 64-LESSON PLAN
        </span>
        <span className="text-[11px] leading-4 tracking-[0.5px] font-semibold text-[#5F5E5F] tabular-nums">
          PAGE 03
        </span>
      </footer>
    </section>
  );
}
