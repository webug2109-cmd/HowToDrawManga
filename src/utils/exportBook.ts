import { COVER_HERO_IMAGE, LESSONS, SECTIONS } from '../data/bookData';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildStandaloneBookHtml(
  sketches: Record<number, string>,
  includeSketches: boolean
): string {
  const tocItems = SECTIONS.map(
    (s) => `
      <article class="toc-item">
        <div class="toc-row">
          <h3>${escapeHtml(s.label)}</h3>
          <span class="meta tabular">${escapeHtml(s.range)} · ${escapeHtml(s.pages)}</span>
        </div>
        <p>${escapeHtml(s.summary)}</p>
      </article>`
  ).join('');

  const lessonPages = LESSONS.map((lesson) => {
    const sketchImg =
      includeSketches && sketches[lesson.num]
        ? `<img src="${sketches[lesson.num]}" alt="Your sketch for ${escapeHtml(lesson.title)}" class="sketch-overlay" />`
        : '';

    return `
      <section class="book-page interior-page">
        <div class="page-body">
          <header class="page-header">
            <span class="section-box">Section ${String(lesson.sectionIndex).padStart(2, '0')} · ${escapeHtml(lesson.sectionId)}</span>
            <span class="meta tabular">LESSON ${String(lesson.num).padStart(2, '0')} OF 64</span>
          </header>

          <div>
            <h2>${escapeHtml(lesson.title)}</h2>
            <p class="lead">${escapeHtml(lesson.summary)}</p>
          </div>

          <div class="art-frame">
            <img src="${lesson.imageUrl}" alt="${escapeHtml(lesson.title)}" referrerpolicy="no-referrer" />
          </div>

          <ul class="steps">
            <li>
              <span class="step-num">1</span>
              <div>
                <strong>Light pencil layout</strong>
                <p>Block in the main proportions for ${escapeHtml(lesson.title.toLowerCase())} using an HB pencil.</p>
              </div>
            </li>
            <li>
              <span class="step-num">2</span>
              <div>
                <strong>Refine key shapes</strong>
                <p>Check symmetry, silhouette balance, and feature placement before inking.</p>
              </div>
            </li>
            <li>
              <span class="step-num">3</span>
              <div>
                <strong>Clean ink line art</strong>
                <p>Trace final contours with a 0.3mm fineliner and thicken outer edges for clarity.</p>
              </div>
            </li>
          </ul>
        </div>

        <footer class="page-footer">
          <span class="meta tabular">PAGE ${String(lesson.leftPage).padStart(2, '0')}</span>
          <span class="meta">HOW TO DRAW MANGA</span>
        </footer>
      </section>

      <section class="book-page interior-page">
        <div class="page-body flex-1">
          <header class="page-header">
            <span class="meta uppercase">PRACTICE PAGE · YOUR TURN</span>
            <span class="meta tabular">LESSON ${String(lesson.num).padStart(2, '0')}</span>
          </header>

          <article class="tip-box">
            <p>${escapeHtml(lesson.tip)}</p>
          </article>

          <div class="practice-grid">
            <img src="${lesson.imageUrl}" alt="Faint practice guide for ${escapeHtml(lesson.title)}" class="guide-img" referrerpolicy="no-referrer" />
            ${sketchImg}
          </div>
        </div>

        <footer class="page-footer">
          <span class="meta uppercase">SECTION ${String(lesson.sectionIndex).padStart(2, '0')} · ${escapeHtml(lesson.sectionId.toUpperCase())}</span>
          <span class="meta tabular">PAGE ${String(lesson.rightPage).padStart(2, '0')}</span>
        </footer>
      </section>`;
  }).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>How to Draw Manga — Print-Ready 8.5 × 11 Book (131 Pages)</title>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;600;700&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: "Instrument Sans", system-ui, sans-serif;
      background: #F7F3F2;
      color: #1C1B1C;
      padding: 20px;
    }
    .print-bar {
      max-width: 768px;
      margin: 0 auto 24px auto;
      background: #FFFFFF;
      border: 2px solid #000000;
      padding: 14px 18px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
    }
    .print-bar p { font-size: 14px; line-height: 20px; }
    .print-btn {
      background: #000000;
      color: #FFFFFF;
      border: none;
      padding: 10px 18px;
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      cursor: pointer;
    }
    .print-btn:hover { background: #1E3A8A; }
    .book-page {
      width: 100%;
      max-width: 768px;
      min-height: 992px;
      margin: 0 auto 24px auto;
      padding: 32px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 20px;
      break-after: page;
      page-break-after: always;
    }
    .interior-page {
      background: #FFFFFF;
      border: 2px solid #000000;
    }
    .cover-page {
      background: #1E3A8A;
      border: 2px solid #FACC15;
      color: #FFFFFF;
    }
    .cover-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 2px solid #FACC15;
      padding-bottom: 8px;
    }
    .cover-badge {
      background: #FACC15;
      color: #0F172A;
      padding: 4px 8px;
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .cover-meta {
      color: #FEF3C7;
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .cover-eyebrow {
      color: #FACC15;
      font-size: 13px;
      font-weight: 600;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      margin-bottom: 6px;
    }
    .cover-title {
      font-family: "Instrument Serif", Georgia, serif;
      font-size: 56px;
      line-height: 60px;
      font-weight: 400;
      color: #FFFFFF;
      margin-bottom: 8px;
    }
    .cover-subtitle {
      font-size: 22px;
      line-height: 28px;
      font-weight: 700;
      color: #DBEAFE;
      max-width: 60ch;
    }
    .cover-art {
      border: 2px solid #FACC15;
      background: #FFFFFF;
      overflow: hidden;
    }
    .cover-art img {
      width: 100%;
      height: 384px;
      object-fit: cover;
      object-position: top;
      display: block;
    }
    .cover-art-bar {
      border-top: 2px solid #FACC15;
      background: #0F172A;
      padding: 10px 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 13px;
      font-weight: 600;
    }
    .cover-art-bar span:last-child {
      color: #FACC15;
      font-size: 11px;
      letter-spacing: 0.5px;
    }
    .cover-footer {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
      border-top: 2px solid #FACC15;
      padding-top: 16px;
    }
    .cover-part-num {
      display: block;
      color: #FACC15;
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .cover-part-name { font-size: 14px; color: #FFFFFF; }
    .page-body { display: flex; flex-direction: column; gap: 16px; }
    .flex-1 { flex: 1; }
    .page-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 2px solid #000000;
      padding-bottom: 8px;
    }
    .section-box {
      border: 1px solid #000000;
      border-radius: 4px;
      padding: 4px 8px;
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .meta {
      font-size: 11px;
      font-weight: 600;
      color: #5F5E5F;
      letter-spacing: 0.5px;
    }
    .uppercase { text-transform: uppercase; }
    .tabular { font-variant-numeric: tabular-nums; }
    h2 {
      font-family: "Instrument Serif", Georgia, serif;
      font-size: 36px;
      line-height: 40px;
      font-weight: 400;
      color: #000000;
    }
    .lead {
      font-size: 14px;
      line-height: 21px;
      color: #47464B;
      margin-top: 4px;
    }
    .art-frame {
      border: 2px solid #000000;
      padding: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #FFFFFF;
    }
    .art-frame img {
      width: 320px;
      height: 320px;
      object-fit: contain;
    }
    .steps {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .steps li {
      display: flex;
      align-items: flex-start;
      gap: 10px;
    }
    .step-num {
      width: 24px;
      height: 24px;
      border-radius: 9999px;
      background: #000000;
      color: #FFFFFF;
      font-size: 11px;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .steps strong { display: block; font-size: 16px; line-height: 22px; color: #000000; }
    .steps p { font-size: 14px; line-height: 21px; color: #47464B; }
    .tip-box {
      background: #F7F3F2;
      border: 1px solid #C8C5CB;
      border-radius: 4px;
      padding: 14px 16px;
      font-size: 14px;
      line-height: 21px;
      color: #47464B;
    }
    .practice-grid {
      position: relative;
      flex: 1;
      min-height: 520px;
      border: 1px solid #C8C5CB;
      padding: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: #FFFFFF;
      background-image:
        linear-gradient(to right, #E5E2E1 1px, transparent 1px),
        linear-gradient(to bottom, #E5E2E1 1px, transparent 1px);
      background-size: 24px 24px;
    }
    .guide-img {
      width: 320px;
      height: 320px;
      object-fit: contain;
      opacity: 0.15;
    }
    .sketch-overlay {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
    .toc-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }
    .toc-item {
      border-top: 2px solid #000000;
      padding-top: 6px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .toc-row {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 8px;
    }
    .toc-item h3 { font-size: 16px; line-height: 22px; font-weight: 600; color: #000000; }
    .toc-item p { font-size: 14px; line-height: 21px; color: #47464B; }
    .page-footer {
      border-top: 1px solid #C8C5CB;
      padding-top: 8px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    @page { size: 8.5in 11in; margin: 0.35in; }
    @media print {
      body { background: #FFFFFF !important; padding: 0 !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      .print-bar { display: none !important; }
      .book-page { max-width: none !important; width: 100% !important; min-height: 10.2in !important; margin: 0 !important; }
      .book-page:last-child { break-after: auto; page-break-after: auto; }
    }
  </style>
</head>
<body>
  <aside class="print-bar">
    <p><strong>Print-ready 8.5 × 11 in book (131 pages):</strong> Click Print / Save PDF and choose <strong>Save as PDF</strong> as your destination.</p>
    <button class="print-btn" onclick="window.print()">Print / Save as PDF</button>
  </aside>

  <main>
    <section class="book-page cover-page">
      <header class="cover-header">
        <span class="cover-badge">64 Step-by-Step Lessons</span>
        <span class="cover-meta tabular">8.5 × 11 IN · WORKBOOK EDITION</span>
      </header>
      <div>
        <p class="cover-eyebrow">INKLINE MANGA STUDIO</p>
        <h1 class="cover-title">How to Draw Manga</h1>
        <p class="cover-subtitle">From First Pencil Guidelines to Expressions, Chibi Characters &amp; 4-Panel Comics</p>
      </div>
      <div class="cover-art">
        <img src="${COVER_HERO_IMAGE}" alt="Two original manga characters sketching with brush pen and notebook" referrerpolicy="no-referrer" />
        <div class="cover-art-bar">
          <span>Includes 64 Facing Grid Practice Pages</span>
          <span class="tabular">132 PAGES · B&amp;W INTERIOR</span>
        </div>
      </div>
      <footer class="cover-footer">
        <div><span class="cover-part-num">PART 01–03</span><span class="cover-part-name">Basics, Faces &amp; Eyes</span></div>
        <div><span class="cover-part-num">PART 04–06</span><span class="cover-part-name">Expressions, Hair &amp; Chibi</span></div>
        <div><span class="cover-part-num">PART 07–09</span><span class="cover-part-name">Bodies, Hands &amp; Comics</span></div>
      </footer>
    </section>

    <section class="book-page interior-page">
      <div class="page-body">
        <header class="page-header">
          <span class="meta uppercase">FRONT MATTER · WORKBOOK GUIDE</span>
          <span class="meta tabular">PAGE 02</span>
        </header>
        <div>
          <h2>How to Use This Workbook</h2>
          <p class="lead">This 64-lesson workbook is built for hands-on daily practice. Every left-hand page breaks down one essential manga skill in clean black ink line art, and every facing right-hand page gives you a faint-grid workspace to sketch immediately.</p>
        </div>
        <ul class="steps">
          <li><span class="step-num">1</span><div><strong>Start light with an HB pencil</strong><p>Block in construction circles, center lines, and proportions using feather-light strokes over the faint grid.</p></div></li>
          <li><span class="step-num">2</span><div><strong>Refine shapes before inking</strong><p>Check eye spacing, jawline symmetry, and pose balance before switching to your fineliner or brush pen.</p></div></li>
          <li><span class="step-num">3</span><div><strong>Ink with confident line weight</strong><p>Use a slightly bolder line on outer character silhouettes and thinner lines on eyes, noses, and interior folds.</p></div></li>
        </ul>
      </div>
      <footer class="page-footer">
        <span class="meta">INKLINE MANGA STUDIO · ORIGINAL CHARACTERS</span>
        <span class="meta tabular">PAGE 02</span>
      </footer>
    </section>

    <section class="book-page interior-page">
      <div class="page-body">
        <header class="page-header">
          <div>
            <span class="meta uppercase">FRONT MATTER · 9 SECTIONS · 64 LESSONS</span>
            <h2>Table of Contents</h2>
          </div>
          <span class="meta tabular">PAGE 03</span>
        </header>
        <div class="toc-grid">${tocItems}</div>
      </div>
      <footer class="page-footer">
        <span class="meta">HOW TO DRAW MANGA · COMPLETE 64-LESSON PLAN</span>
        <span class="meta tabular">PAGE 03</span>
      </footer>
    </section>

    ${lessonPages}
  </main>
</body>
</html>`;
}

export function downloadTextFile(
  content: string,
  filename: string,
  mimeType: string
): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
