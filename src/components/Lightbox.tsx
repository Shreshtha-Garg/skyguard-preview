import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { SiteCopy } from '../data/translations';

export interface LightboxSlide {
  src: string;
  alt: string;
  title: string;
  caption?: string;
  matWhite?: boolean;
}

interface LightboxProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
  copy: SiteCopy['gallery']['lightbox'];
}

export function Lightbox({
  slides,
  activeIndex,
  onClose,
  onNavigate,
  copy,
}: LightboxProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const isOpen = activeIndex !== null && slides[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen) return;
    openerRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.setTimeout(() => closeBtnRef.current?.focus(), 20);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && slides.length > 1 && activeIndex !== null) {
        onNavigate((activeIndex + 1) % slides.length);
      } else if (e.key === 'ArrowLeft' && slides.length > 1 && activeIndex !== null) {
        onNavigate((activeIndex - 1 + slides.length) % slides.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      openerRef.current?.focus?.();
    };
  }, [isOpen, activeIndex, slides.length, onClose, onNavigate]);

  if (!isOpen || activeIndex === null) return null;
  const slide = slides[activeIndex];
  const hasMultiple = slides.length > 1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={copy.dialogLabel}
      className="fixed inset-0 z-50 flex flex-col bg-[#060a14]/95 p-4 text-white sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Top toolbar */}
      <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-4 pb-3">
        <span className="font-[var(--font-mono)] text-[0.75rem] uppercase tracking-[0.1em] text-[#a3b3c9] tabular-nums">
          {activeIndex + 1} / {slides.length}
        </span>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label={copy.close}
          className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/20 bg-white/5 text-white transition-colors hover:border-white/50 hover:bg-white/10"
        >
          <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
        </button>
      </div>

      {/* Main image stage */}
      <div
        className="modal-animate relative mx-auto flex min-h-0 w-full max-w-[1280px] flex-1 items-center justify-center"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        {hasMultiple && (
          <button
            type="button"
            onClick={() => onNavigate((activeIndex - 1 + slides.length) % slides.length)}
            aria-label={copy.prev}
            className="absolute left-0 z-10 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/20 bg-[#0b1120]/85 text-white transition-colors hover:border-[#d9b44a] sm:left-2"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
          </button>
        )}

        <div
          className={`flex max-h-full max-w-full items-center justify-center overflow-hidden rounded-sm ${
            slide.matWhite ? 'bg-white p-3 sm:p-5' : ''
          }`}
        >
          <img
            src={slide.src}
            alt={slide.alt}
            className="max-h-[72vh] w-auto max-w-full object-contain"
          />
        </div>

        {hasMultiple && (
          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % slides.length)}
            aria-label={copy.next}
            className="absolute right-0 z-10 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/20 bg-[#0b1120]/85 text-white transition-colors hover:border-[#d9b44a] sm:right-2"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Caption footer */}
      <div className="mx-auto mt-3 w-full max-w-[720px] border-t border-white/10 pt-3 text-center">
        <p className="font-[var(--font-display)] text-[1rem] font-semibold text-white">
          {slide.title}
        </p>
        {slide.caption && (
          <p className="mt-1 text-[0.875rem] text-[#a3b3c9]">{slide.caption}</p>
        )}
      </div>
    </div>
  );
}
