import React, { Suspense, lazy, useMemo, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Copy } from 'lucide-react';
import {
  CAPABILITIES,
  ESSAYS,
  EXPERIENCE,
  EssayItem,
  PROJECTS,
  PROOF_METRICS,
  ProjectCategory,
  ProjectItem,
  TESTIMONIALS,
} from './data/portfolioData';
import { Header } from './components/Header';
import { HeroStudioPlate, ProjectVisualPlate } from './components/VisualPlates';

const CaseStudyModal = lazy(() =>
  import('./components/CaseStudyModal').then((m) => ({ default: m.CaseStudyModal }))
);
const EssayModal = lazy(() =>
  import('./components/EssayModal').then((m) => ({ default: m.EssayModal }))
);

const CATEGORIES: ProjectCategory[] = [
  'All Work',
  'Product Systems',
  'Hardware UI',
  'Brand & Web',
];

const INQUIRY_SCOPES = [
  'Product Architecture',
  'Design System',
  'Hardware / Embedded UI',
  'Advisory',
];

const MARQUEE_PHRASES = [
  'Selected Works',
  'Interface Architecture',
  'Design Systems',
  'Tactile Hardware',
  'Editorial Direction',
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All Work');
  const [selectedProjectIndex, setSelectedProjectIndex] = useState<number | null>(null);
  const [selectedEssay, setSelectedEssay] = useState<EssayItem | null>(null);

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [selectedScope, setSelectedScope] = useState<string>(INQUIRY_SCOPES[0]);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [formError, setFormError] = useState<string | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const contactNameInputRef = useRef<HTMLInputElement | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All Work') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const activeProject: ProjectItem | null =
    selectedProjectIndex !== null ? filteredProjects[selectedProjectIndex] ?? null : null;

  const handleOpenProject = (index: number) => {
    setSelectedProjectIndex(index);
  };

  const handlePrevProject = () => {
    if (selectedProjectIndex === null || filteredProjects.length === 0) return;
    setSelectedProjectIndex(
      (selectedProjectIndex - 1 + filteredProjects.length) % filteredProjects.length
    );
  };

  const handleNextProject = () => {
    if (selectedProjectIndex === null || filteredProjects.length === 0) return;
    setSelectedProjectIndex((selectedProjectIndex + 1) % filteredProjects.length);
  };

  const handleScrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => {
        contactNameInputRef.current?.focus();
      }, 350);
    }
  };

  const handleCopyEmail = async () => {
    const email = 'hello@nadiaokafor.studio';
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = formState.name.trim();
    const trimmedEmail = formState.email.trim();
    const trimmedMessage = formState.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormError('Please complete your name, email address, and project notes before sending.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setFormError(null);
    setFormSubmitted(true);
  };

  const handleResetForm = () => {
    setFormState({ name: '', email: '', message: '' });
    setSelectedScope(INQUIRY_SCOPES[0]);
    setFormError(null);
    setFormSubmitted(false);
  };

  return (
    <div id="top" className="min-h-screen bg-[#F8F9FA] text-[#111315]">
      <Header onContactClick={handleScrollToContact} />

      <main>
        {/* Hero Split Section */}
        <section className="mx-auto max-w-[1200px] px-6 pt-12 pb-16 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Typographic Hierarchy */}
            <div className="flex flex-col justify-between lg:col-span-6 lg:py-4">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#525866]">
                  London &amp; Lisbon <span aria-hidden="true">·</span> Principal Product Designer &amp; Design Engineer
                </p>

                <h1 className="mt-5 text-balance font-display text-[clamp(2.25rem,4vw,3.75rem)] font-semibold leading-[1.06] tracking-tight text-[#111315]">
                  Designing calm, high-precision software for complex teams.
                </h1>

                <p className="mt-6 max-w-[60ch] text-[15px] leading-[1.68] text-[#525866] sm:text-base">
                  I partner with engineering-led organizations to architect financial workspaces,
                  multi-platform design systems, and tactile hardware interfaces built for daily speed
                  and structural clarity.
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-6">
                <a
                  href="#work"
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  Explore Selected Work
                  <ArrowRight className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={() => setSelectedEssay(ESSAYS[0])}
                  className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap shrink-0 text-sm font-medium text-[#111315] underline decoration-[#CBD5E1] underline-offset-8 transition-colors duration-150 hover:text-[#2563EB] hover:decoration-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
                >
                  Read Latest Essay
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Right Dominant Visual Anchor */}
            <div className="lg:col-span-6">
              <HeroStudioPlate />
            </div>
          </div>

          {/* Full-width 4-Column Proof Strip */}
          <div className="mt-12 grid grid-cols-2 gap-6 border-y border-[#E4E6EA] py-8 md:grid-cols-4 md:gap-8">
            {PROOF_METRICS.map((metric) => (
              <div key={metric.label}>
                <div className="font-mono text-2xl font-medium tabular-nums tracking-tight text-[#111315] sm:text-3xl">
                  {metric.value}
                </div>
                <div className="mt-1 text-xs leading-snug text-[#525866] sm:text-sm">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Subtle Editorial Marquee Divider */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-y border-[#E4E6EA] bg-white py-3.5 text-xs font-medium tracking-wide text-[#525866]"
        >
          <div className="animate-marquee gap-8">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex shrink-0 items-center gap-8 pr-8">
                {MARQUEE_PHRASES.map((phrase, idx) => (
                  <React.Fragment key={`${dup}-${idx}`}>
                    <span className="whitespace-nowrap">{phrase}</span>
                    <span className="text-[#CBD5E1]">·</span>
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Selected Works Bento Grid */}
        <section id="work" className="mx-auto max-w-[1200px] px-6 py-20 lg:py-24">
          <div className="flex flex-col justify-between gap-6 border-b border-[#E4E6EA] pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium text-[#525866]">Selected Works (2024 — 2026)</p>
              <h2 className="mt-2 text-balance font-display text-3xl font-semibold tracking-tight text-[#111315] sm:text-4xl">
                Case studies across product systems and hardware
              </h2>
            </div>

            {/* Interactive Segmented Filter Controls */}
            <div
              role="tablist"
              aria-label="Filter projects by discipline"
              className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#E4E6EA] bg-[#EEF0F3] p-1 self-start md:self-auto"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveCategory(category);
                      setSelectedProjectIndex(null);
                    }}
                    className={`min-h-[36px] whitespace-nowrap shrink-0 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#2563EB] ${
                      isActive
                        ? 'bg-white text-[#111315] shadow-sm'
                        : 'text-[#525866] hover:text-[#111315]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dynamic Bento Grid */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {filteredProjects.map((project, index) => {
              const isFeatured = activeCategory === 'All Work' && project.featured;
              return (
                <article
                  key={project.id}
                  className={`group flex flex-col overflow-hidden rounded-2xl border border-[#E4E6EA] bg-white transition-colors duration-150 hover:border-[#C5CAD3] ${
                    isFeatured ? 'md:col-span-2 md:row-span-2' : 'col-span-1'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleOpenProject(index)}
                    className="flex h-full w-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#2563EB]"
                  >
                    <div
                      className={`w-full overflow-hidden border-b border-[#E4E6EA] ${
                        isFeatured ? 'aspect-[16/10] md:flex-1' : 'aspect-[4/3]'
                      }`}
                    >
                      <ProjectVisualPlate
                        plateId={project.plateId}
                        title={project.title}
                        featured={isFeatured}
                      />
                    </div>

                    <div className="flex flex-col justify-between p-6">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#525866]">
                          <span>{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{project.year}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.readTime}</span>
                        </div>

                        <h3
                          className={`mt-2.5 font-display font-semibold tracking-tight text-[#111315] transition-colors duration-150 group-hover:text-[#2563EB] ${
                            isFeatured ? 'text-2xl sm:text-[28px]' : 'text-xl'
                          }`}
                        >
                          {project.title}
                        </h3>

                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#525866]">
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-[#F1F3F6] pt-4 text-xs font-medium text-[#111315]">
                        <span>{project.client}</span>
                        <span className="inline-flex items-center gap-1 text-[#2563EB]">
                          Open Case Study
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        {/* Practice, Capabilities, Experience & Attributable Testimonials */}
        <section id="practice" className="border-t border-[#E4E6EA] bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#525866]">Practice &amp; Capabilities</p>
              <h2 className="mt-2 text-balance font-display text-3xl font-semibold tracking-tight text-[#111315] sm:text-4xl">
                End-to-end stewardship from system topology to shipped code
              </h2>
            </div>

            {/* 3-Column Capabilities (Whitespace & Hairline Dividers, No Nested Cards) */}
            <div className="mt-12 grid grid-cols-1 gap-10 border-t border-[#E4E6EA] pt-10 md:grid-cols-3 md:gap-12">
              {CAPABILITIES.map((cap) => (
                <div key={cap.index} className="flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-lg font-semibold tracking-tight text-[#111315]">
                      <span className="mr-2 font-mono text-sm font-medium tabular-nums text-[#2563EB]">
                        {cap.index}
                      </span>
                      {cap.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#525866]">{cap.description}</p>
                  </div>
                  <p className="mt-6 border-t border-[#F1F3F6] pt-3 text-xs text-[#525866]">
                    {cap.artifacts}
                  </p>
                </div>
              ))}
            </div>

            {/* Experience Ledger & Adjacent Testimonials */}
            <div className="mt-20 grid grid-cols-1 gap-12 border-t border-[#E4E6EA] pt-14 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h3 className="font-display text-2xl font-semibold tracking-tight text-[#111315]">
                  Experience Ledger
                </h3>
                <div className="mt-6 divide-y divide-[#E4E6EA] border-y border-[#E4E6EA]">
                  {EXPERIENCE.map((item) => (
                    <div
                      key={`${item.company}-${item.period}`}
                      className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-4"
                    >
                      <div className="font-mono text-xs tabular-nums text-[#525866] sm:col-span-4">
                        {item.period}
                      </div>
                      <div className="sm:col-span-8">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="font-medium text-[#111315]">
                            {item.role} <span aria-hidden="true">·</span> {item.company}
                          </span>
                          <span className="text-xs text-[#525866]">{item.location}</span>
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#525866]">
                          {item.highlight}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Attributable Testimonials */}
              <div className="lg:col-span-5">
                <h3 className="font-display text-2xl font-semibold tracking-tight text-[#111315]">
                  Partner Perspectives
                </h3>
                <div className="mt-6 space-y-6">
                  {TESTIMONIALS.map((testimonial) => (
                    <figure
                      key={testimonial.name}
                      className="rounded-2xl border border-[#E4E6EA] bg-[#F8F9FA] p-6"
                    >
                      <blockquote className="text-sm leading-relaxed text-[#1F242B]">
                        “{testimonial.quote}”
                      </blockquote>
                      <figcaption className="mt-4 border-t border-[#E4E6EA] pt-3 text-xs">
                        <span className="font-semibold text-[#111315]">{testimonial.name}</span>
                        <span className="mx-1.5 text-[#CBD5E1]" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-[#525866]">
                          {testimonial.role}, {testimonial.organization}
                        </span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Selected Writing / Essays */}
        <section id="writing" className="mx-auto max-w-[1200px] px-6 py-20 lg:py-24">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium text-[#525866]">Selected Writing</p>
              <h2 className="mt-2 text-balance font-display text-3xl font-semibold tracking-tight text-[#111315] sm:text-4xl">
                Notes on visual clarity, tokens, and tactile software
              </h2>
            </div>
            <p className="text-xs text-[#525866]">Click any monograph to read in full</p>
          </div>

          <div className="mt-10 divide-y divide-[#E4E6EA] border-y border-[#E4E6EA] bg-white rounded-2xl border px-6 sm:px-8">
            {ESSAYS.map((essay) => (
              <button
                key={essay.id}
                type="button"
                onClick={() => setSelectedEssay(essay)}
                className="group flex w-full flex-col justify-between gap-4 py-6 text-left transition-colors duration-150 sm:flex-row sm:items-center focus-visible:outline-2 focus-visible:outline-[#2563EB]"
              >
                <div className="max-w-2xl">
                  <div className="flex items-center gap-2 text-xs text-[#525866]">
                    <span>{essay.topic}</span>
                    <span aria-hidden="true">·</span>
                    <span>{essay.date}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{essay.readTime}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-[#111315] transition-colors duration-150 group-hover:text-[#2563EB]">
                    {essay.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#525866]">{essay.excerpt}</p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-[#111315] transition-colors duration-150 group-hover:text-[#2563EB]">
                  Read Essay
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* About & Direct Inquiry */}
        <section id="about" className="border-t border-[#E4E6EA] bg-white py-20 lg:py-24">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:gap-16">
            {/* About Bio */}
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-[#525866]">About &amp; Availability</p>
              <h2 className="mt-2 text-balance font-display text-3xl font-semibold tracking-tight text-[#111315]">
                Working directly with founders and product engineering teams.
              </h2>
              <p className="mt-5 text-[15px] leading-[1.7] text-[#525866]">
                Trained in industrial design and front-end engineering, I split my year between
                London and Lisbon. Outside client engagements, I publish essays on typographic
                systems and advise early-stage technical tools on interface restraint.
              </p>

              <dl className="mt-8 space-y-4 border-t border-[#E4E6EA] pt-6 text-sm">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[#525866]">Primary Tooling</dt>
                  <dd className="text-right font-medium text-[#111315]">
                    Figma · TypeScript · React · Tailwind
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[#525866]">Next Engagement Window</dt>
                  <dd className="font-mono text-xs font-medium tabular-nums text-[#111315]">
                    Q1 2027 (2 Advisory Slots)
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#525866]">Direct Studio Email</dt>
                  <dd>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#E4E6EA] bg-[#F8F9FA] px-3 py-1.5 font-mono text-xs text-[#111315] transition-colors duration-150 hover:border-[#2563EB] hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#2563EB]"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#2563EB]" />
                          Copied hello@nadiaokafor.studio
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          hello@nadiaokafor.studio
                        </>
                      )}
                    </button>
                  </dd>
                </div>
              </dl>
            </div>

            {/* Direct Inquiry Form */}
            <div
              id="contact"
              className="rounded-2xl border border-[#E4E6EA] bg-[#F8F9FA] p-6 sm:p-8 lg:col-span-7"
            >
              <h3 className="font-display text-2xl font-semibold tracking-tight text-[#111315]">
                Start a conversation
              </h3>
              <p className="mt-1.5 text-sm text-[#525866]">
                Share a brief note on your product timeline and scope. I respond within two business days.
              </p>

              {formSubmitted ? (
                <div className="mt-6 rounded-xl border border-[#E4E6EA] bg-white p-6">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#111315]">
                    <Check className="h-4 w-4 text-[#2563EB]" />
                    Inquiry received from {formState.name}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#525866]">
                    Thank you for reaching out regarding <span className="font-medium text-[#111315]">{selectedScope}</span>.
                    A copy of your brief is ready for review and I will reply to{' '}
                    <span className="font-mono text-xs text-[#111315]">{formState.email}</span> shortly.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="mt-5 inline-flex min-h-[40px] items-center justify-center rounded-lg border border-[#E4E6EA] bg-[#F8F9FA] px-4 py-2 text-xs font-medium text-[#111315] transition-colors duration-150 hover:bg-[#EEF0F3] focus-visible:outline-2 focus-visible:outline-[#2563EB]"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="mt-6 space-y-5" noValidate>
                  <div>
                    <span className="block text-xs font-medium text-[#525866]">Engagement Focus</span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {INQUIRY_SCOPES.map((scope) => {
                        const active = selectedScope === scope;
                        return (
                          <button
                            key={scope}
                            type="button"
                            onClick={() => setSelectedScope(scope)}
                            className={`min-h-[36px] whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#2563EB] ${
                              active
                                ? 'border-[#2563EB] bg-[#2563EB] text-white'
                                : 'border-[#E4E6EA] bg-white text-[#525866] hover:border-[#C5CAD3] hover:text-[#111315]'
                            }`}
                          >
                            {scope}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-[#525866]">
                        Your Name
                      </label>
                      <input
                        ref={contactNameInputRef}
                        id="contact-name"
                        type="text"
                        value={formState.name}
                        onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                        placeholder="Clara Jensen"
                        className="mt-1.5 w-full rounded-lg border border-[#E4E6EA] bg-white px-3.5 py-2.5 text-sm text-[#111315] placeholder:text-[#9CA3AF] focus:border-[#2563EB] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-[#525866]">
                        Work Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={formState.email}
                        onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                        placeholder="clara@company.com"
                        className="mt-1.5 w-full rounded-lg border border-[#E4E6EA] bg-white px-3.5 py-2.5 text-sm text-[#111315] placeholder:text-[#9CA3AF] focus:border-[#2563EB] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-medium text-[#525866]">
                      Project Brief
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={formState.message}
                      onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                      placeholder="Outline your product goals, current team shape, and desired timing..."
                      className="mt-1.5 w-full rounded-lg border border-[#E4E6EA] bg-white px-3.5 py-2.5 text-sm text-[#111315] placeholder:text-[#9CA3AF] focus:border-[#2563EB] focus:outline-none"
                    />
                  </div>

                  {formError && (
                    <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                      {formError}
                    </p>
                  )}

                  <div className="flex items-center justify-between gap-4 pt-1">
                    <span className="text-xs text-[#525866]">Direct response within 48h</span>
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#111315] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                    >
                      Send Inquiry
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#E4E6EA] bg-[#F8F9FA] py-8">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-6 text-xs text-[#525866] sm:flex-row sm:items-center">
          <p>© 2026 Nadia Okafor. London &amp; Lisbon.</p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#111315]"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#111315]"
            >
              LinkedIn
            </a>
            <a href="#top" className="font-medium text-[#111315] transition-colors hover:text-[#2563EB]">
              Back to top
            </a>
          </div>
        </div>
      </footer>

      {/* Case Study Lightbox Modal */}
      <Suspense fallback={null}>
        <CaseStudyModal
          project={activeProject}
          onClose={() => setSelectedProjectIndex(null)}
          onPrev={handlePrevProject}
          onNext={handleNextProject}
        />

        {/* Essay Reader Modal */}
        <EssayModal essay={selectedEssay} onClose={() => setSelectedEssay(null)} />
      </Suspense>
    </div>
  );
}
