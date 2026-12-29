import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '../types';
import { BrandImage } from './BrandImage';

interface LightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelect: (index: number) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  items,
  activeIndex,
  onClose,
  onSelect,
}) => {
  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onSelect((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onSelect((activeIndex - 1 + items.length) % items.length);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, items.length, onClose, onSelect]);

  if (activeIndex === null || !items[activeIndex]) return null;
  const item = items[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-50 bg-[#1B1714]/95 flex flex-col justify-between p-3 sm:p-6 lg:p-8"
      onClick={onClose}
    >
      <div
        className="flex items-center justify-between text-[#F7F3EC] max-w-[1320px] w-full mx-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-xs tracking-[0.14em] uppercase text-[#DBC49C] tabular-nums">
          {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          <span className="mx-3 text-[#C8AD82]/40">·</span>
          {item.category}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close image viewer"
          className="w-11 h-11 inline-flex items-center justify-center border border-[#C8AD82]/40 text-[#F7F3EC] hover:border-[#DBC49C] hover:text-[#DBC49C] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" strokeWidth={1.5} />
        </button>
      </div>

      <div
        className="relative flex-1 flex items-center justify-center my-4 max-w-[1200px] w-full mx-auto min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => onSelect((activeIndex - 1 + items.length) % items.length)}
          aria-label="Previous image"
          className="absolute left-0 sm:left-3 z-10 w-9 h-9 sm:w-11 sm:h-11 bg-[#2C2622]/90 border border-[#C8AD82]/40 text-[#F7F3EC] hover:border-[#DBC49C] hover:text-[#DBC49C] inline-flex items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={1.5} />
        </button>

        <div className="w-full h-full max-h-[64vh] sm:max-h-[72vh] flex items-center justify-center px-10 sm:px-16">
          <BrandImage
            mediaKey={item.imageKey}
            alt={item.imageAlt}
            objectPosition={item.imagePosition}
            className="w-full max-h-[64vh] sm:max-h-[72vh] aspect-[16/10]"
          />
        </div>

        <button
          type="button"
          onClick={() => onSelect((activeIndex + 1) % items.length)}
          aria-label="Next image"
          className="absolute right-0 sm:right-3 z-10 w-9 h-9 sm:w-11 sm:h-11 bg-[#2C2622]/90 border border-[#C8AD82]/40 text-[#F7F3EC] hover:border-[#DBC49C] hover:text-[#DBC49C] inline-flex items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={1.5} />
        </button>
      </div>

      <div
        className="max-w-[1320px] w-full mx-auto text-center text-[#F7F3EC]"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="font-display text-xl sm:text-2xl text-[#F7F3EC]">{item.title}</h3>
        <p className="mt-1 text-xs sm:text-sm text-[#DBC49C]/85">{item.caption}</p>
      </div>
    </div>
  );
};
