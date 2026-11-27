import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { EssayItem } from '../data/portfolioData';

interface EssayModalProps {
  essay: EssayItem | null;
  onClose: () => void;
}

export const EssayModal: React.FC<EssayModalProps> = ({ essay, onClose }) => {
  useEffect(() => {
    if (!essay) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [essay, onClose]);

  if (!essay) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111315]/75 p-4 backdrop-blur-sm sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="essay-modal-title"
      onClick={onClose}
    >
      <article
        className="relative flex max-h-[90vh] w-full max-w-[760px] flex-col overflow-hidden rounded-2xl border border-[#E4E6EA] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E4E6EA] px-6 py-4 sm:px-10">
          <div className="flex items-center gap-2 text-xs text-[#525866]">
            <span className="font-medium text-[#111315]">{essay.topic}</span>
            <span aria-hidden="true">·</span>
            <span>{essay.date}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{essay.readTime}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close essay reader"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#111315] text-white transition-colors duration-150 hover:bg-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#2563EB]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-10 sm:px-12">
          <h2
            id="essay-modal-title"
            className="text-balance font-display text-3xl font-semibold tracking-tight text-[#111315]"
          >
            {essay.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#525866]">{essay.excerpt}</p>

          <hr className="my-8 border-[#E4E6EA]" />

          <div className="max-w-[65ch] space-y-5 text-[15px] leading-[1.7] text-[#1F242B]">
            {essay.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
};
