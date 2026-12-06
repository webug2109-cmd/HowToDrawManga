import { useState } from 'react';
import { PenTool } from 'lucide-react';

interface MangaImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function MangaImage({ src, alt, className = '' }: MangaImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#F7F3F2] border border-[#C8C5CB] text-[#5F5E5F] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <PenTool className="w-8 h-8 mb-2 text-[#1C1B1C]" strokeWidth={1.5} />
        <span className="text-xs font-semibold uppercase tracking-wider text-[#1C1B1C]">
          {alt}
        </span>
        <span className="text-xs text-[#5F5E5F] mt-1">
          Inkline Studio Plate
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
