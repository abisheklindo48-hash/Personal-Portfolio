import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { ProjectVisualPlate } from './VisualPlates';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
  onPrev,
  onNext,
}) => {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111315]/75 p-4 backdrop-blur-sm sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-[1040px] flex-col overflow-hidden rounded-2xl border border-[#E4E6EA] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[#E4E6EA] px-6 py-4 sm:px-8">
          <div className="flex items-center gap-2 text-xs text-[#525866]">
            <span className="font-medium text-[#111315]">{project.client}</span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.year}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous case study"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E4E6EA] text-[#111315] transition-colors duration-150 hover:bg-[#F1F3F6] focus-visible:outline-2 focus-visible:outline-[#2563EB]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next case study"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E4E6EA] text-[#111315] transition-colors duration-150 hover:bg-[#F1F3F6] focus-visible:outline-2 focus-visible:outline-[#2563EB]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="ml-1 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#111315] text-white transition-colors duration-150 hover:bg-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#2563EB]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto px-6 py-8 sm:px-10">
          <div className="max-w-3xl">
            <h2
              id="case-study-title"
              className="text-balance font-display text-3xl font-semibold tracking-tight text-[#111315] sm:text-4xl"
            >
              {project.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#525866]">
              {project.summary}
            </p>
          </div>

          {/* High-resolution Media Container */}
          <div className="mt-8 aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#E4E6EA]">
            <ProjectVisualPlate plateId={project.plateId} title={project.title} featured />
          </div>

          {/* Quantitative Impact Row */}
          <div className="mt-8 grid grid-cols-1 gap-6 border-y border-[#E4E6EA] py-6 sm:grid-cols-3">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <div className="font-mono text-2xl font-medium tabular-nums text-[#111315]">
                  {metric.value}
                </div>
                <div className="mt-1 text-xs leading-snug text-[#525866]">{metric.label}</div>
              </div>
            ))}
          </div>

          {/* Editorial Breakdown */}
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            <div>
              <h3 className="text-sm font-semibold text-[#111315]">01. Context &amp; Problem</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#525866]">{project.problem}</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#111315]">02. Architectural Approach</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#525866]">{project.approach}</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#111315]">03. Measured Outcome</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#525866]">{project.outcome}</p>
            </div>
          </div>

          {/* Role, Deliverables & Credits */}
          <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#E4E6EA] pt-6 text-sm sm:grid-cols-3">
            <div>
              <div className="text-xs font-medium text-[#525866]">Role</div>
              <div className="mt-1 font-medium text-[#111315]">{project.role}</div>
            </div>
            <div>
              <div className="text-xs font-medium text-[#525866]">Deliverables</div>
              <div className="mt-1 text-[#111315]">{project.deliverables.join(' · ')}</div>
            </div>
            <div>
              <div className="text-xs font-medium text-[#525866]">Team Credits</div>
              <div className="mt-1 text-[#525866]">{project.credits}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
