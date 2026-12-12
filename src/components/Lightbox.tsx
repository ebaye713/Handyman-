import React, { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ProjectItem } from '../config/siteConfig';

interface LightboxProps {
  projects: ProjectItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (newIndex: number) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  projects,
  activeIndex,
  onClose,
  onChangeIndex,
}) => {
  const touchStartX = useRef<number | null>(null);

  const isOpen = activeIndex !== null && projects[activeIndex] !== undefined;
  const total = projects.length;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % total);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + total) % total);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, total, onClose, onChangeIndex]);

  if (!isOpen || activeIndex === null) return null;

  const project = projects[activeIndex];
  const goPrev = () => onChangeIndex((activeIndex - 1 + total) % total);
  const goNext = () => onChangeIndex((activeIndex + 1) % total);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Project preview: ${project.title}`}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0F1B2D]/95 p-4 text-[#FBFAF7] backdrop-blur-md sm:p-8"
      onClick={onClose}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
        const diff = endX - touchStartX.current;
        if (Math.abs(diff) > 48) {
          if (diff < 0) goNext();
          else goPrev();
        }
        touchStartX.current = null;
      }}
    >
      {/* Top bar */}
      <div
        className="mx-auto flex w-full max-w-6xl items-center justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 text-xs font-medium text-[#D6D0C5] tabular-nums">
          <span>
            {String(activeIndex + 1).padStart(2, '0')} /{' '}
            {String(total).padStart(2, '0')}
          </span>
          <span aria-hidden="true">·</span>
          <span>{project.category}</span>
          <span aria-hidden="true">·</span>
          <span>{project.area}</span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close gallery lightbox"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/5 text-[#FBFAF7] transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B98A4B]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Main image stage */}
      <div
        className="relative mx-auto my-4 flex w-full max-w-5xl flex-1 items-center justify-center gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous project"
          className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[#FBFAF7] transition-colors hover:bg-white/15 sm:inline-flex focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B98A4B]"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="relative max-h-[70vh] w-full overflow-hidden rounded-[16px] border border-white/15 bg-[#152338]">
          <img
            src={project.src}
            alt={project.alt}
            referrerPolicy="no-referrer"
            className="mx-auto max-h-[70vh] w-full object-contain"
          />
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next project"
          className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[#FBFAF7] transition-colors hover:bg-white/15 sm:inline-flex focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B98A4B]"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Bottom caption + mobile nav */}
      <div
        className="mx-auto flex w-full max-w-5xl flex-col items-start justify-between gap-4 border-t border-white/15 pt-4 sm:flex-row sm:items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <h3 className="font-editorial text-xl font-normal text-[#FBFAF7]">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-[#D6D0C5]">{project.caption}</p>
        </div>

        <div className="flex items-center gap-2 sm:hidden">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous project"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 text-[#FBFAF7]"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next project"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 text-[#FBFAF7]"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};
