import React from 'react';
import { VisualPlateId } from '../data/portfolioData';

export const HeroStudioPlate: React.FC = () => {
  return (
    <div className="relative h-full min-h-[380px] lg:min-h-[520px] w-full overflow-hidden rounded-2xl border border-[#E4E6EA] bg-[#EEF0F3]">
      {/* Architectural Grid Backdrop */}
      <svg
        viewBox="0 0 800 640"
        className="h-full w-full object-cover"
        aria-label="Architectural studio composition representing Nadia Okafor's design practice"
        role="img"
      >
        <defs>
          <linearGradient id="studio-paper" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F4F5F7" />
            <stop offset="100%" stopColor="#E6E9EE" />
          </linearGradient>
          <linearGradient id="sunlight-beam" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <pattern id="draft-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#D1D5DB" strokeWidth="0.6" />
          </pattern>
        </defs>

        <rect width="800" height="640" fill="url(#studio-paper)" />
        <rect width="800" height="640" fill="url(#draft-grid)" opacity="0.65" />

        {/* Diagonal daylight shaft */}
        <polygon points="0,0 440,0 760,640 240,640" fill="url(#sunlight-beam)" />

        {/* Architectural drafting planes */}
        <rect x="72" y="72" width="440" height="320" rx="12" fill="#FFFFFF" stroke="#D5D9E0" strokeWidth="1.5" />
        <rect x="96" y="96" width="392" height="190" rx="6" fill="#111315" />

        {/* High-precision studio schematic inside monitor */}
        <line x1="120" y1="140" x2="464" y2="140" stroke="#272B30" strokeWidth="1" />
        <line x1="120" y1="190" x2="464" y2="190" stroke="#272B30" strokeWidth="1" />
        <line x1="120" y1="240" x2="464" y2="240" stroke="#272B30" strokeWidth="1" />
        <line x1="230" y1="112" x2="230" y2="270" stroke="#272B30" strokeWidth="1" />
        <line x1="350" y1="112" x2="350" y2="270" stroke="#272B30" strokeWidth="1" />

        {/* Focal cobalt vector curve */}
        <path
          d="M 124 238 C 185 232, 200 156, 265 162 C 330 168, 355 128, 456 132"
          fill="none"
          stroke="#2563EB"
          strokeWidth="2.5"
        />
        <circle cx="265" cy="162" r="5" fill="#2563EB" />
        <circle cx="265" cy="162" r="11" fill="none" stroke="#2563EB" strokeOpacity="0.35" strokeWidth="1.5" />

        {/* Typography specimen bars on architectural board */}
        <rect x="96" y="308" width="160" height="10" rx="2" fill="#111315" />
        <rect x="96" y="328" width="256" height="6" rx="2" fill="#9CA3AF" />
        <rect x="96" y="344" width="210" height="6" rx="2" fill="#CBD5E1" />
        <rect x="408" y="308" width="80" height="42" rx="4" fill="#F1F3F6" stroke="#D5D9E0" strokeWidth="1" />
        <circle cx="448" cy="329" r="10" fill="none" stroke="#2563EB" strokeWidth="2" />

        {/* Overlapping hardware dial & monograph sheet */}
        <g transform="translate(430, 310)">
          <rect x="0" y="0" width="290" height="248" rx="14" fill="#FFFFFF" stroke="#CFD4DC" strokeWidth="1.5" />
          <rect x="20" y="20" width="250" height="118" rx="8" fill="#F8F9FA" stroke="#E4E6EA" strokeWidth="1" />
          {/* Precision concentric compass */}
          <circle cx="145" cy="79" r="38" fill="none" stroke="#111315" strokeWidth="1.2" />
          <circle cx="145" cy="79" r="24" fill="none" stroke="#2563EB" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="145" cy="79" r="6" fill="#111315" />
          <line x1="92" y1="79" x2="198" y2="79" stroke="#CBD5E1" strokeWidth="1" />
          <line x1="145" y1="26" x2="145" y2="132" stroke="#CBD5E1" strokeWidth="1" />

          {/* Tactile sliders */}
          <line x1="28" y1="170" x2="262" y2="170" stroke="#E4E6EA" strokeWidth="2" strokeLinecap="round" />
          <line x1="28" y1="170" x2="178" y2="170" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="178" cy="170" r="7" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />

          <line x1="28" y1="205" x2="262" y2="205" stroke="#E4E6EA" strokeWidth="2" strokeLinecap="round" />
          <line x1="28" y1="205" x2="112" y2="205" stroke="#111315" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="112" cy="205" r="7" fill="#FFFFFF" stroke="#111315" strokeWidth="2" />
        </g>

        {/* Bottom-left studio coordinate inscription */}
        <text
          x="72"
          y="580"
          fill="#4B5563"
          fontFamily="JetBrains Mono, monospace"
          fontSize="12"
          letterSpacing="0.04em"
        >
          51.5072° N · LONDON / 38.7223° N · LISBON
        </text>
      </svg>

      {/* Subtle architectural framing caption */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#111315]/75 via-[#111315]/25 to-transparent p-6 pt-16 text-white">
        <p className="text-xs font-medium tracking-wide text-white/80">
          Studio Practice · Interface Architecture &amp; Systems Engineering
        </p>
        <p className="mt-1 font-display text-lg font-semibold tracking-tight">
          Precision software crafted from first principles
        </p>
      </div>
    </div>
  );
};

interface ProjectPlateProps {
  plateId: VisualPlateId;
  title: string;
  featured?: boolean;
}

export const ProjectVisualPlate: React.FC<ProjectPlateProps> = ({ plateId, title, featured }) => {
  switch (plateId) {
    case 'ledger':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#111315]">
          <svg
            viewBox="0 0 800 500"
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
            aria-label={title}
            role="img"
          >
            <defs>
              <pattern id="ledger-grid" width="32" height="32" patternUnits="userSpaceOnUse">
                <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#1F242B" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="800" height="500" fill="#111315" />
            <rect width="800" height="500" fill="url(#ledger-grid)" />

            {/* Desktop Workspace Frame */}
            <rect x="48" y="42" width="704" height="416" rx="12" fill="#171A1F" stroke="#2A2F37" strokeWidth="1.5" />
            {/* Top window bar */}
            <line x1="48" y1="84" x2="752" y2="84" stroke="#262B33" strokeWidth="1" />
            <rect x="72" y="58" width="120" height="10" rx="2" fill="#E5E7EB" />
            <rect x="610" y="56" width="116" height="14" rx="3" fill="#2563EB" />

            {/* Left Sidebar */}
            <line x1="208" y1="84" x2="208" y2="458" stroke="#262B33" strokeWidth="1" />
            <rect x="72" y="108" width="112" height="24" rx="4" fill="#2563EB" fillOpacity="0.2" />
            <rect x="82" y="116" width="76" height="8" rx="2" fill="#60A5FA" />
            <rect x="82" y="150" width="88" height="7" rx="2" fill="#6B7280" />
            <rect x="82" y="176" width="64" height="7" rx="2" fill="#4B5563" />
            <rect x="82" y="202" width="96" height="7" rx="2" fill="#4B5563" />

            {/* Main Settlement Flow Chart */}
            <rect x="232" y="108" width="496" height="168" rx="8" fill="#121519" stroke="#262B33" strokeWidth="1" />
            <path
              d="M 256 232 L 320 218 L 384 224 L 448 180 L 512 192 L 576 146 L 640 158 L 704 128"
              fill="none"
              stroke="#2563EB"
              strokeWidth="2.5"
            />
            <path
              d="M 256 232 L 320 218 L 384 224 L 448 180 L 512 192 L 576 146 L 640 158 L 704 128 L 704 260 L 256 260 Z"
              fill="#2563EB"
              fillOpacity="0.12"
            />
            <circle cx="576" cy="146" r="5" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.5" />

            {/* Tabular Clearing Ledger Rows */}
            <rect x="232" y="294" width="496" height="140" rx="8" fill="#121519" stroke="#262B33" strokeWidth="1" />
            {[0, 1, 2, 3].map((row) => (
              <g key={row} transform={`translate(252, ${318 + row * 28})`}>
                <rect x="0" y="0" width="76" height="7" rx="2" fill={row === 1 ? '#93C5FD' : '#9CA3AF'} />
                <rect x="120" y="0" width="110" height="7" rx="2" fill="#4B5563" />
                <rect x="275" y="0" width="84" height="7" rx="2" fill="#6B7280" />
                <rect x="392" y="0" width="64" height="7" rx="2" fill={row === 1 ? '#2563EB' : '#E5E7EB'} />
                {row < 3 && <line x1="0" y1="16" x2="456" y2="16" stroke="#1F242B" strokeWidth="1" />}
              </g>
            ))}
          </svg>
        </div>
      );

    case 'acoustic':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#ECEEF2]">
          <svg
            viewBox="0 0 600 450"
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
            aria-label={title}
            role="img"
          >
            <rect width="600" height="450" fill="#EAECEF" />
            {/* Anodized Aluminum Hardware Chassis */}
            <rect x="56" y="76" width="488" height="298" rx="18" fill="#D4D8DF" stroke="#B8BFC9" strokeWidth="1.5" />
            <rect x="66" y="86" width="468" height="278" rx="12" fill="#E3E6EB" />

            {/* 1-bit Monochrome OLED Screen */}
            <rect x="102" y="118" width="276" height="114" rx="6" fill="#0B0D10" stroke="#1F242B" strokeWidth="2" />
            {/* OLED Spectrum Waveform */}
            {Array.from({ length: 24 }).map((_, i) => {
              const heights = [18, 28, 42, 62, 48, 34, 52, 70, 58, 40, 26, 46, 68, 76, 54, 38, 28, 44, 60, 48, 32, 24, 36, 20];
              const h = heights[i % heights.length];
              return (
                <rect
                  key={i}
                  x={124 + i * 10}
                  y={175 - h / 2}
                  width="5"
                  height={h}
                  rx="1"
                  fill={i === 13 ? '#2563EB' : '#F3F4F6'}
                />
              );
            })}
            <text x="124" y="138" fill="#9CA3AF" fontFamily="JetBrains Mono, monospace" fontSize="10">
              CH 01 · +4.5 dB · 96kHz
            </text>

            {/* Machined Rotary Encoders */}
            {[448, 448].map((cx, idx) => {
              const cy = idx === 0 ? 156 : 276;
              return (
                <g key={idx}>
                  <circle cx={cx} cy={cy} r="36" fill="#C7CDD6" stroke="#9AA3B0" strokeWidth="1.5" />
                  <circle cx={cx} cy={cy} r="28" fill="#F3F4F6" stroke="#B8BFC9" strokeWidth="1" />
                  <line
                    x1={cx}
                    y1={cy}
                    x2={idx === 0 ? cx + 16 : cx - 12}
                    y2={idx === 0 ? cy - 16 : cy - 18}
                    stroke="#2563EB"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </g>
              );
            })}

            {/* Tactile Mechanical Keycaps */}
            {[0, 1, 2, 3].map((k) => (
              <rect
                key={k}
                x={104 + k * 70}
                y={274}
                width="52"
                height="44"
                rx="6"
                fill={k === 2 ? '#111315' : '#F8F9FA'}
                stroke="#B8BFC9"
                strokeWidth="1.2"
              />
            ))}
          </svg>
        </div>
      );

    case 'cartography':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#F4F6F9]">
          <svg
            viewBox="0 0 600 450"
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
            aria-label={title}
            role="img"
          >
            <rect width="600" height="450" fill="#F6F8FB" />
            {/* Topographic Contours */}
            <g fill="none" stroke="#CBD5E1" strokeWidth="1.2">
              <path d="M -20 120 C 120 70, 220 180, 360 110 C 460 60, 540 130, 620 95" />
              <path d="M -20 165 C 130 115, 240 225, 375 155 C 470 105, 550 170, 620 140" />
              <path d="M -20 215 C 145 160, 260 270, 395 195 C 485 150, 560 210, 620 185" />
              <path d="M -20 270 C 155 220, 280 310, 420 240 C 505 198, 565 250, 620 230" />
              <path d="M -20 330 C 160 290, 300 355, 445 295 C 520 265, 575 305, 620 290" />
            </g>

            {/* Primary River Hydrology Vector */}
            <path
              d="M 80 -10 C 140 110, 230 145, 290 225 C 345 298, 415 320, 520 460"
              fill="none"
              stroke="#2563EB"
              strokeWidth="12"
              strokeOpacity="0.18"
            />
            <path
              d="M 80 -10 C 140 110, 230 145, 290 225 C 345 298, 415 320, 520 460"
              fill="none"
              stroke="#2563EB"
              strokeWidth="3"
            />

            {/* Measurement Nodes */}
            <circle cx="290" cy="225" r="7" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.5" />
            <circle cx="195" cy="128" r="5" fill="#111315" />
            <circle cx="408" cy="336" r="5" fill="#111315" />

            {/* Clean Scale Ruler */}
            <rect x="38" y="372" width="170" height="44" rx="6" fill="#FFFFFF" stroke="#DCE1E8" strokeWidth="1" />
            <line x1="56" y1="398" x2="188" y2="398" stroke="#111315" strokeWidth="1.5" />
            <line x1="56" y1="392" x2="56" y2="404" stroke="#111315" strokeWidth="1.5" />
            <line x1="122" y1="392" x2="122" y2="404" stroke="#111315" strokeWidth="1.5" />
            <line x1="188" y1="392" x2="188" y2="404" stroke="#2563EB" strokeWidth="1.5" />
          </svg>
        </div>
      );

    case 'monograph':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#ECEEF1]">
          <svg
            viewBox="0 0 600 450"
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
            aria-label={title}
            role="img"
          >
            <rect width="600" height="450" fill="#EBEEF2" />
            {/* Open Monograph Spread */}
            <rect x="64" y="68" width="472" height="314" rx="6" fill="#FFFFFF" stroke="#CFD4DC" strokeWidth="1.5" />
            <line x1="300" y1="68" x2="300" y2="382" stroke="#D8DCE3" strokeWidth="1.5" />

            {/* Left Page — Swiss Typographic Hierarchy */}
            <rect x="96" y="102" width="120" height="14" rx="2" fill="#111315" />
            <rect x="96" y="124" width="160" height="14" rx="2" fill="#111315" />
            <rect x="96" y="156" width="172" height="6" rx="1" fill="#9CA3AF" />
            <rect x="96" y="170" width="154" height="6" rx="1" fill="#9CA3AF" />
            <rect x="96" y="184" width="164" height="6" rx="1" fill="#9CA3AF" />
            <rect x="96" y="330" width="60" height="18" rx="2" fill="#2563EB" fillOpacity="0.14" />

            {/* Right Page — Architectural Figure Plate */}
            <rect x="332" y="102" width="172" height="156" rx="4" fill="#F4F5F7" stroke="#E4E6EA" strokeWidth="1" />
            <rect x="356" y="126" width="56" height="108" fill="#111315" />
            <rect x="424" y="152" width="56" height="82" fill="#2563EB" />
            <rect x="332" y="278" width="144" height="6" rx="1" fill="#6B7280" />
            <rect x="332" y="292" width="172" height="6" rx="1" fill="#9CA3AF" />
            <rect x="332" y="306" width="120" height="6" rx="1" fill="#9CA3AF" />
          </svg>
        </div>
      );

    case 'tokens':
    default:
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#F1F3F6]">
          <svg
            viewBox="0 0 600 450"
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
            aria-label={title}
            role="img"
          >
            <rect width="600" height="450" fill="#F1F3F6" />
            {/* Semantic Token Matrix */}
            <rect x="64" y="64" width="472" height="322" rx="12" fill="#FFFFFF" stroke="#DCE0E6" strokeWidth="1.5" />
            {[
              { x: 96, y: 100, fill: '#111315', label: 'ink.primary' },
              { x: 242, y: 100, fill: '#2563EB', label: 'accent.cobalt' },
              { x: 388, y: 100, fill: '#E4E6EA', label: 'border.hairline' },
              { x: 96, y: 236, fill: '#F8F9FA', label: 'canvas.alabaster' },
              { x: 242, y: 236, fill: '#525866', label: 'ink.muted' },
              { x: 388, y: 236, fill: '#1E40AF', label: 'accent.pressed' },
            ].map((swatch, idx) => (
              <g key={idx}>
                <rect
                  x={swatch.x}
                  y={swatch.y}
                  width="116"
                  height="82"
                  rx="8"
                  fill={swatch.fill}
                  stroke="#D5D9E0"
                  strokeWidth="1"
                />
                <text
                  x={swatch.x}
                  y={swatch.y + 102}
                  fill="#4B5563"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="11"
                >
                  {swatch.label}
                </text>
              </g>
            ))}
          </svg>
        </div>
      );
  }
};
