export type ProjectCategory = 'All Work' | 'Product Systems' | 'Hardware UI' | 'Brand & Web';

export type VisualPlateId =
  | 'ledger'
  | 'acoustic'
  | 'cartography'
  | 'monograph'
  | 'tokens';

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  category: Exclude<ProjectCategory, 'All Work'>;
  year: string;
  readTime: string;
  featured?: boolean;
  plateId: VisualPlateId;
  summary: string;
  role: string;
  deliverables: string[];
  metrics: ProjectMetric[];
  problem: string;
  approach: string;
  outcome: string;
  credits: string;
}

export interface CapabilityItem {
  index: string;
  title: string;
  description: string;
  artifacts: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  highlight: string;
}

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  organization: string;
}

export interface EssayItem {
  id: string;
  title: string;
  date: string;
  readTime: string;
  topic: string;
  excerpt: string;
  paragraphs: string[];
}

export const PROOF_METRICS: ProjectMetric[] = [
  { value: '12+ yrs', label: 'Shipping Software & Systems' },
  { value: '48M+', label: 'Monthly Active End Users' },
  { value: '14', label: 'Design Systems Architected' },
  { value: '3x', label: 'Red Dot & FastCo Design Honors' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'vespera-settlement-os',
    title: 'Vespera Settlement OS',
    client: 'Vespera Treasury',
    category: 'Product Systems',
    year: '2026',
    readTime: '6 min case study',
    featured: true,
    plateId: 'ledger',
    summary:
      'Re-architecting multi-currency liquidity routing and exception triage for institutional treasury desks managing $18B in daily clearing volume.',
    role: 'Principal Product Designer',
    deliverables: ['Information Architecture', 'Settlement Workspace', 'Design Token Engine', 'React Component Spec'],
    metrics: [
      { value: '-41%', label: 'Exception Triage Time (90 days post-launch)' },
      { value: '99.4%', label: 'Keyboard-Only Workflow Completion' },
      { value: '140ms', label: 'Table Virtualization Interaction Budget' },
    ],
    problem:
      'Treasury operators monitored six disconnected clearing consoles during market close windows. Critical settlement anomalies were buried under nested modals and low-contrast tabular grids, forcing teams into manual spreadsheet exports under severe time pressure.',
    approach:
      'Over 14 weeks embedded alongside clearing analysts in London and Zurich, I consolidated six fragmented views into a unified split-pane settlement ledger. Every table cell uses strict tabular numerals, deterministic status typography without decorative noise, and single-keystroke inspection drawers.',
    outcome:
      'Deployed across 34 institutional desks in Q1 2026. Exception resolution speed improved by 41% within the first quarter, while onboarding duration for new analysts dropped from three weeks to four days.',
    credits: 'Led product architecture with 2 staff frontend engineers and 1 quantitative researcher.',
  },
  {
    id: 'acoustic-01-controller',
    title: 'Acoustic 01 Field Interface',
    client: 'Klangwerk Audio',
    category: 'Hardware UI',
    year: '2025',
    readTime: '5 min case study',
    plateId: 'acoustic',
    summary:
      'High-contrast 1-bit monochrome OLED interface and rotary detent grammar for a portable studio field recorder and spatial mixer.',
    role: 'Lead Interaction & Hardware UI Designer',
    deliverables: ['OLED Pixel Typography', 'Encoder Detent Mapping', 'Embedded C++ UI Prototype'],
    metrics: [
      { value: '0.8s', label: 'Peak-to-Gain Adjustment Latency' },
      { value: '60Hz', label: 'Monochrome OLED Frame Lock' },
      { value: '18,000', label: 'Units Shipped in First Batch' },
    ],
    problem:
      'Portable field recorders often cram desktop DAW menus onto tiny color screens that wash out in direct sunlight and require multi-button chords while wearing gloves.',
    approach:
      'Designed an uncompromising 256x64 monochrome OLED language paired with four machined aluminum rotary encoders. Every physical detent maps 1:1 to a pixel shift on the gain meter, eliminating sub-menu diving during live recording.',
    outcome:
      'Awarded a Red Dot Product Design distinction in 2025 and adopted by documentary sound recordists across Europe and Japan.',
    credits: 'Industrial chassis collaboration with Studio Meier, Zurich.',
  },
  {
    id: 'limmat-hydrology-atlas',
    title: 'Limmat Hydrology Atlas',
    client: 'Alpine Spatial Institute',
    category: 'Product Systems',
    year: '2025',
    readTime: '4 min case study',
    plateId: 'cartography',
    summary:
      'Vector topography and watershed simulation workstation enabling civil engineers to model urban flood mitigation scenarios in real time.',
    role: 'Staff Design Engineer',
    deliverables: ['Canvas Layer Controls', 'Topographic Scale System', 'Scenario Comparison Split'],
    metrics: [
      { value: '2.4M', label: 'Elevation Contours Rendered at 60fps' },
      { value: '+64%', label: 'Municipal Review Sign-Off Speed' },
      { value: 'WCAG AAA', label: 'Color-Blind Contour Legibility' },
    ],
    problem:
      'Hydrology researchers relied on static GIS exports that took hours to re-render when municipal planners tested new retention basin geometries.',
    approach:
      'Built a clean vector workspace pairing restrained cobalt contour lines over alabaster terrain tiles with instant side-by-side scenario scrubbing. Legend controls float minimally without obscuring map geometry.',
    outcome:
      'Adopted by 11 Swiss cantonal planning offices to communicate flood resilience budgets to public councils.',
    credits: 'Joint effort with Alpine Spatial Institute hydrology modeling group.',
  },
  {
    id: 'swiss-monograph-publishing',
    title: 'Monolith Press Editorial System',
    client: 'Monolith Architectural Press',
    category: 'Brand & Web',
    year: '2024',
    readTime: '5 min case study',
    plateId: 'monograph',
    summary:
      'Digital monograph reader and print-synchronized typographic layout system bridging hardcover architectural books and long-form web editions.',
    role: 'Creative Director & Front-End Architect',
    deliverables: ['Editorial Grid System', 'Citation Margin Engine', 'Digital Bookshop'],
    metrics: [
      { value: '11m 40s', label: 'Average Essay Completion Session' },
      { value: '+128%', label: 'Direct Monograph Pre-Orders (6 months)' },
      { value: '100', label: 'Lighthouse Performance Score' },
    ],
    problem:
      'Independent architectural publishers struggle to translate rigorous print Swiss grids onto fluid screens without losing footnote adjacency or proportional white space.',
    approach:
      'Crafted an adaptive 12-column editorial grid with synchronized marginalia footnotes, crisp hairline borders, and print-faithful figure plates that expand seamlessly into a distraction-free lightbox.',
    outcome:
      'Increased direct online monograph revenue by 128% over six months and established a reusable publishing template for twelve upcoming volumes.',
    credits: 'Typeset and engineered in Lisbon with Monolith Press editors.',
  },
  {
    id: 'kinetix-token-compiler',
    title: 'Kinetix Multi-Platform Tokens',
    client: 'Kinetix Cloud',
    category: 'Product Systems',
    year: '2024',
    readTime: '7 min case study',
    plateId: 'tokens',
    summary:
      'Unified semantic design token pipeline and visual contrast auditor governing 180+ UI components across Web, iOS, and desktop telemetry tools.',
    role: 'Design Systems Lead',
    deliverables: ['Semantic Token Schema', 'Contrast Gate CI', 'Component Documentation Site'],
    metrics: [
      { value: '82%', label: 'Reduction in Style Regression Bugs' },
      { value: '34', label: 'Engineering Squads Adopted' },
      { value: '0', label: 'Contrast Failures Shipped in 12 Months' },
    ],
    problem:
      'Four product teams maintained divergent palette definitions, causing subtle contrast failures and duplicated CSS overrides whenever surfaces updated.',
    approach:
      'Authored a strict 60-30-10 semantic token architecture with automated WCAG AA contrast verification on pull requests and live interactive specimen sheets for engineers.',
    outcome:
      'Cut UI styling defects by 82% across 34 product squads and unified light/surface hierarchy across all enterprise modules.',
    credits: 'Built with the Core UI Platform team.',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    index: '01.',
    title: 'Product Architecture',
    description:
      'Structuring complex, data-dense workflows into calm interfaces where hierarchy, keyboard speed, and domain clarity come first.',
    artifacts: 'Information Architecture · Workflow Audits · High-Density Tables',
  },
  {
    index: '02.',
    title: 'Design Systems & Tokens',
    description:
      'Building durable component libraries and semantic token pipelines in Figma and TypeScript that eliminate drift between design and production.',
    artifacts: 'W3C Design Tokens · React + Tailwind Systems · Accessibility Gates',
  },
  {
    index: '03.',
    title: 'Tactile & Spatial Prototyping',
    description:
      'Bridging physical hardware controls, embedded displays, and interactive browser prototypes to validate motion curves before engineering commitment.',
    artifacts: 'Interactive Prototypes · Hardware OLED UI · Motion Physics',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: '2023 — Present',
    role: 'Principal Product Designer',
    company: 'Vespera Labs',
    location: 'London',
    highlight: 'Leading design architecture for institutional settlement workspaces and the core React token system.',
  },
  {
    period: '2020 — 2023',
    role: 'Staff Design Engineer',
    company: 'Kinetix Cloud',
    location: 'Lisbon / Remote',
    highlight: 'Unified four disparate developer consoles onto a single high-contrast UI foundation serving 48M+ end users.',
  },
  {
    period: '2017 — 2020',
    role: 'Senior Interaction Designer',
    company: 'Studio Form',
    location: 'Zurich',
    highlight: 'Designed embedded OLED interfaces for precision audio hardware and environmental mapping instruments.',
  },
  {
    period: '2015 — 2017',
    role: 'Product Designer',
    company: 'Monolith Digital',
    location: 'London',
    highlight: 'Crafted editorial publishing tools, typographic web monographs, and interactive exhibition archives.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      'Before Nadia joined our clearing rewrite, operators juggled six windows and missed time-critical alerts. She simplified the entire triage surface and shipped working React prototypes directly with our engineers, cutting resolution time by 41% in one quarter.',
    name: 'Henrik Lindholm',
    role: 'VP of Platform Engineering',
    organization: 'Vespera Treasury',
  },
  {
    quote:
      'Our previous hardware screen prototypes felt sluggish and unreadable outdoors. Nadia engineered a crisp 1-bit OLED grammar around our physical encoders that became the defining signature of Acoustic 01.',
    name: 'Lukas Meier',
    role: 'Founder & Industrial Director',
    organization: 'Klangwerk Audio Zurich',
  },
];

export const ESSAYS: EssayItem[] = [
  {
    id: 'interfaces-like-architectural-stone',
    title: 'Why Interfaces Should Feel Like Architectural Stone',
    date: 'October 2026',
    readTime: '5 min read',
    topic: 'Editorial Essay',
    excerpt:
      'Modern software wears users down through constant visual agitation. Calmness is not emptiness; it is disciplined structural permanence.',
    paragraphs: [
      'Walk into a well-proportioned gallery or concrete library and your shoulders drop within seconds. Nothing flashes for attention, no sign shouts over another, and light falls deliberately onto the work itself. Yet most enterprise software still behaves like a crowded transit terminal.',
      'Over the past twelve years designing financial desks and hardware instruments, I found that operators rarely complain about information density. They complain about visual ambiguity. When every metric sits inside a rounded card, bordered by another card, decorated with glowing dots and redundant pills, the eye has nowhere to rest.',
      'Treating software surfaces like architectural stone means respecting load-bearing structure. Whitespace and hairline dividers do the heavy lifting. Color is rationed strictly for intent—one decisive cobalt action, one crisp semantic warning—so that when something actually changes state, an operator perceives it instantaneously without fatigue.',
      'Restraint is not minimalism for aesthetic vanity. In high-stakes tools, typographic hierarchy and spatial quiet are direct multipliers of human speed and accuracy.',
    ],
  },
  {
    id: 'token-compilers-beyond-variables',
    title: 'Token Compilers Beyond CSS Variables',
    date: 'June 2026',
    readTime: '7 min read',
    topic: 'Design Engineering',
    excerpt:
      'Shipping a design system fails when color contrast and spacing math live only in documentation instead of automated build checks.',
    paragraphs: [
      'Every team starts a design system with good intentions: a tidy Figma page of color swatches and a README explaining when to use Slate 600 versus Slate 700. Six months later, twelve subtle variants of gray exist in production and half the secondary labels fail WCAG AA contrast.',
      'The turning point at Kinetix Cloud was treating design tokens as typed build artifacts rather than passive reference sheets. By encoding surface-to-ink pairings into our semantic token compiler, every pull request automatically verified luminance contrast deltas before code review even began.',
      'When engineers receive clear semantic roles—canvas, structural hairline, muted ink, primary focal accent—they stop guessing hex values under deadline pressure. Good systems remove micro-decisions so teams can focus on product logic.',
    ],
  },
  {
    id: 'sub-second-financial-clarity',
    title: 'Designing for Sub-Second Financial Clarity',
    date: 'February 2026',
    readTime: '6 min read',
    topic: 'Product Architecture',
    excerpt:
      'Lessons from embedding beside treasury operators during European market close windows: tabular alignment, keyboard flow, and zero layout shift.',
    paragraphs: [
      'During the final twenty minutes before European clearing cut-off, nobody touches a mouse unless forced to. Every nested dropdown, animated modal bounce, or shifting proportional numeral breaks an operator’s mental scan across dozens of currency legs.',
      'In Vespera Settlement OS, we imposed a strict 140ms interaction budget on row selection and drawer opening. Animations were stripped to pure opacity and transform settling curves, and every numeric column was locked to JetBrains Mono tabular figures so updated figures never jitter horizontally.',
      'Speed in software is mostly perceived through predictability. When layout geometry holds completely still while underlying numbers stream live, trust rises immediately.',
    ],
  },
  {
    id: 'tactile-feedback-screen-hardware',
    title: 'Tactile Feedback in Screen-First Hardware',
    date: 'November 2025',
    readTime: '4 min read',
    topic: 'Hardware UI',
    excerpt:
      'Pairing physical aluminum rotary detents with a 1-bit monochrome OLED display teaches lessons every web designer should borrow.',
    paragraphs: [
      'Designing for a 256 by 64 pixel monochrome OLED leaves zero room for decorative gradients or vague icon metaphors. Every single pixel has to earn its place, and every encoder twist must produce an unmistakable visual response.',
      'Working alongside industrial designers in Zurich on Acoustic 01, we mapped mechanical spring detents directly to pixel increments on the gain curve. If your thumb felt two clicks in the dark, the screen moved exactly two decibels.',
      'Web interfaces rarely have machined aluminum knobs, yet the principle translates directly: crisp hover states, instant keyboard focus rings, and zero-latency visual acknowledgement give digital controls genuine physical weight.',
    ],
  },
];
