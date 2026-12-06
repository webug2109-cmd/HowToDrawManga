import { useEffect, useRef, useState } from 'react';
import {
  Check,
  Download,
  FileCode2,
  FileJson,
  Printer,
  Upload,
  X,
} from 'lucide-react';
import { buildStandaloneBookHtml, downloadTextFile } from '../utils/exportBook';

interface ExportModalProps {
  isOpen: boolean;
  sketches: Record<number, string>;
  completedLessons: Record<number, boolean>;
  includeSketchesInPrint: boolean;
  onToggleIncludeSketches: (value: boolean) => void;
  onPrintDirect: () => void;
  onImportBackup: (data: {
    sketches: Record<number, string>;
    completedLessons: Record<number, boolean>;
  }) => void;
  onClose: () => void;
}

export function ExportModal({
  isOpen,
  sketches,
  completedLessons,
  includeSketchesInPrint,
  onToggleIncludeSketches,
  onPrintDirect,
  onImportBackup,
  onClose,
}: ExportModalProps) {
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setStatusMessage(null);
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sketchCount = Object.keys(sketches).length;
  const completedCount = Object.values(completedLessons).filter(Boolean).length;

  const handleDownloadBookHtml = () => {
    const html = buildStandaloneBookHtml(sketches, includeSketchesInPrint);
    downloadTextFile(
      html,
      'How-to-Draw-Manga-131-Pages.html',
      'text/html;charset=utf-8'
    );
    setStatusMessage(
      'Downloaded How-to-Draw-Manga-131-Pages.html. Open it in your browser and click "Print / Save as PDF".'
    );
  };

  const handleExportBackup = () => {
    const payload = JSON.stringify(
      {
        version: 1,
        exportedAt: new Date().toISOString(),
        sketches,
        completedLessons,
      },
      null,
      2
    );
    downloadTextFile(
      payload,
      'inkline-manga-workbook-backup.json',
      'application/json'
    );
    setStatusMessage(
      `Saved backup with ${sketchCount} sketch${sketchCount === 1 ? '' : 'es'} and ${completedCount} completed lesson${completedCount === 1 ? '' : 's'}.`
    );
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (
          parsed &&
          typeof parsed === 'object' &&
          parsed.sketches &&
          parsed.completedLessons
        ) {
          onImportBackup({
            sketches: parsed.sketches,
            completedLessons: parsed.completedLessons,
          });
          setStatusMessage('Restored your sketches and completed lessons.');
        } else {
          setStatusMessage('That file is not a valid Inkline workbook backup.');
        }
      } catch {
        setStatusMessage('Could not read that JSON backup file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Save and export workbook"
    >
      <div
        className="bg-white border-2 border-black w-full max-w-xl flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between border-b-2 border-black px-6 py-4">
          <div>
            <h2 className="font-headline text-[28px] leading-[32px] text-black">
              Save &amp; Export Workbook
            </h2>
            <p className="text-[13px] text-[#5F5E5F] tabular-nums">
              {sketchCount} sketch{sketchCount === 1 ? '' : 'es'} auto-saved · {completedCount}/64 lessons done
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 border border-[#C8C5CB] hover:border-black text-black cursor-pointer"
            aria-label="Close save dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </header>

        <div className="p-6 flex flex-col gap-4">
          <label className="flex items-center gap-2.5 text-[13px] font-semibold text-[#1C1B1C] bg-[#F7F3F2] border border-[#C8C5CB] px-3.5 py-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={includeSketchesInPrint}
              onChange={(e) => onToggleIncludeSketches(e.target.checked)}
              className="accent-black w-4 h-4"
            />
            <span>Include my practice sketches in the exported book</span>
          </label>

          {/* Primary reliable save option */}
          <div className="border-2 border-black p-4 flex flex-col gap-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-[16px] font-semibold text-black">
                  Download Full 131-Page Book (.html)
                </h3>
                <p className="text-[13px] leading-[19px] text-[#47464B] mt-0.5">
                  Downloads a self-contained 8.5 × 11 print-ready file directly to your device. Open it in Chrome, Edge, or Safari and click <strong>Print / Save as PDF</strong>.
                </p>
              </div>
              <FileCode2 className="w-5 h-5 text-black shrink-0 mt-0.5" />
            </div>
            <button
              type="button"
              onClick={handleDownloadBookHtml}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-black text-white text-[12px] font-semibold uppercase tracking-wider hover:bg-[#1E3A8A] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              <span>Download Book File (.html)</span>
            </button>
          </div>

          {/* Direct browser print */}
          <div className="border border-[#C8C5CB] p-4 flex items-center justify-between gap-4">
            <div>
              <h3 className="text-[14px] font-semibold text-black">
                Print / Save as PDF Directly
              </h3>
              <p className="text-[12px] text-[#5F5E5F] mt-0.5">
                Opens your browser print dialog directly on the 131-page layout.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onPrintDirect();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-black text-[12px] font-semibold uppercase tracking-wider text-black hover:bg-black hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Printer className="w-4 h-4" />
              <span>Print Now</span>
            </button>
          </div>

          {/* Backup & Restore sketches */}
          <div className="border-t border-[#C8C5CB] pt-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-[14px] font-semibold text-black">
                Backup or Restore Sketches
              </h3>
              <p className="text-[12px] text-[#5F5E5F]">
                Your drawings auto-save in this browser. Export a backup file to move devices.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleExportBackup}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#C8C5CB] hover:border-black text-[12px] font-semibold text-black cursor-pointer whitespace-nowrap"
              >
                <FileJson className="w-3.5 h-3.5" />
                <span>Save Backup</span>
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#C8C5CB] hover:border-black text-[12px] font-semibold text-black cursor-pointer whitespace-nowrap"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Load Backup</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleImportFile}
                className="hidden"
              />
            </div>
          </div>

          {statusMessage && (
            <div className="bg-[#F7F3F2] border border-black px-3.5 py-2.5 flex items-center gap-2 text-[13px] text-black">
              <Check className="w-4 h-4 shrink-0" />
              <span>{statusMessage}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
