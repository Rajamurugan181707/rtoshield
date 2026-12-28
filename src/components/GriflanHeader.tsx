import React from 'react';
import { X } from 'lucide-react';

export type ActiveView = 'globe' | 'about' | 'scorer' | 'calculator' | 'ledger' | 'security';

interface GriflanHeaderProps {
  activeView: ActiveView;
  onSelectView: (view: ActiveView) => void;
}

export const GriflanHeader: React.FC<GriflanHeaderProps> = ({ activeView, onSelectView }) => {
  const isOverlayOpen = activeView !== 'globe' && activeView !== 'about';

  return (
    <header
      role="banner"
      className="fixed top-0 left-0 right-0 z-40 bg-obsidian/92 backdrop-blur-md border-b border-hairline select-none"
    >
      {/* Desktop 11-column x 3-row architectural hairline grid (exact labs.griflan.com proportions) */}
      <div className="hidden lg:grid grid-cols-11 grid-rows-3 h-[116px] relative">
        {/* Vertical hairlines at 1/11, 4/11, 7/11, 10/11 */}
        <div className="pointer-events-none absolute inset-y-0 left-[9.0909%] w-px bg-hairline" />
        <div className="pointer-events-none absolute inset-y-0 left-[36.3636%] w-px bg-hairline" />
        <div className="pointer-events-none absolute inset-y-0 left-[63.6363%] w-px bg-hairline" />
        <div className="pointer-events-none absolute inset-y-0 left-[90.909%] w-px bg-hairline" />

        {/* Short top-row splits at 0.5/11 and 10.5/11 */}
        <div className="pointer-events-none absolute top-0 h-[33.333%] left-[4.5454%] w-px bg-hairline" />
        <div className="pointer-events-none absolute top-0 h-[33.333%] left-[95.4545%] w-px bg-hairline" />

        {/* Horizontal hairlines flanking center wordmark cell */}
        <div className="pointer-events-none absolute top-[33.333%] left-0 w-[36.3636%] h-px bg-hairline" />
        <div className="pointer-events-none absolute top-[66.666%] left-[9.0909%] w-[27.2727%] h-px bg-hairline" />
        <div className="pointer-events-none absolute top-[33.333%] right-0 w-[36.3636%] h-px bg-hairline" />
        <div className="pointer-events-none absolute top-[66.666%] right-[9.0909%] w-[27.2727%] h-px bg-hairline" />

        {/* Col 1, Row 1: HOME | ABOUT */}
        <div className="col-span-1 row-span-1 grid grid-cols-2">
          <button
            type="button"
            onClick={() => onSelectView('globe')}
            className={`type-micro text-[11px] flex items-center justify-center transition-colors hover:text-vermilion ${
              activeView === 'globe' ? 'text-vermilion font-semibold' : 'text-cream/75'
            }`}
          >
            HOME
          </button>
          <button
            type="button"
            onClick={() => onSelectView(activeView === 'about' ? 'globe' : 'about')}
            className={`type-micro text-[11px] flex items-center justify-center transition-colors hover:text-vermilion ${
              activeView === 'about' ? 'text-vermilion font-semibold' : 'text-cream/75'
            }`}
          >
            {activeView === 'about' ? 'CLOSE' : 'ABOUT'}
          </button>
        </div>

        {/* Col 1, Rows 2-3: Animated Shield Radar Emblem */}
        <div className="col-start-1 row-start-2 row-span-2 flex items-center justify-center p-2">
          <button
            type="button"
            onClick={() => onSelectView('globe')}
            aria-label="RTOShield Radar Emblem"
            className="group relative flex items-center justify-center w-12 h-12 rounded-md hover:scale-105 transition-transform"
          >
            <svg viewBox="0 0 64 64" className="w-11 h-11 drop-shadow-[0_0_14px_rgba(34,211,238,0.55)]">
              <defs>
                <linearGradient id="shieldFlame" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#22d3ee" />
                  <stop offset="55%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#a855f7" />
                </linearGradient>
              </defs>
              <path
                d="M32 6 L54 15 V31 C54 45 44 54 32 59 C20 54 10 45 10 31 V15 Z"
                fill="url(#shieldFlame)"
                stroke="#f1f5f9"
                strokeWidth="2"
              />
              <circle cx="32" cy="30" r="11" fill="none" stroke="#f1f5f9" strokeWidth="1.5" strokeDasharray="3 3" />
              <circle cx="32" cy="30" r="4" fill="#22d3ee" className="animate-pulse" />
              <path d="M24 44 L32 39 L40 44" fill="none" stroke="#f1f5f9" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Left Wing (Cols 2-4, Row 2): Centered Glittering Neon Tagline */}
        <div className="col-start-2 col-span-3 row-start-2 flex items-center justify-center px-3 overflow-hidden">
          <p className="font-sans font-semibold text-[clamp(11px,1.05vw,15px)] tracking-wider uppercase glitter-text truncate">
            Vernacular AI + COD Risk + Defense
          </p>
        </div>

        {/* Center Focal (Cols 5-7, Rows 1-3): Glittering Neon Orbitron Wordmark */}
        <div className="col-start-5 col-span-3 row-start-1 row-span-3 flex flex-col items-center justify-center px-2 overflow-hidden relative">
          <span aria-hidden="true" className="sparkle-star pointer-events-none absolute top-3 left-8 text-cyan-200 text-xs">
            ✦
          </span>
          <span aria-hidden="true" style={{ animationDelay: '0.7s' }} className="sparkle-star pointer-events-none absolute bottom-4 right-9 text-fuchsia-300 text-xs">
            ✦
          </span>
          <span aria-hidden="true" style={{ animationDelay: '1.2s' }} className="sparkle-star pointer-events-none absolute top-4 right-14 text-white text-[10px]">
            ✧
          </span>
          <button
            type="button"
            onClick={() => onSelectView('globe')}
            className="flex items-baseline gap-2 group focus:outline-none whitespace-nowrap"
          >
            <span className="font-display font-black text-[clamp(17px,1.75vw,27px)] tracking-[0.06em] glitter-text leading-none">
              RTOSHIELD
            </span>
            <span className="font-display font-bold text-[clamp(14px,1.4vw,21px)] tracking-[0.12em] glitter-violet leading-none">
              LABS
            </span>
          </button>
          <span className="type-micro text-[9px] text-cyan-200/75 neon-cyan mt-1.5 truncate max-w-full">
            HARMONIA27 · TRACK 04 · PROBLEM 03
          </span>
        </div>

        {/* Right Wing (Cols 8-10, Row 2): Centered Glittering Neon Tagline */}
        <div className="col-start-8 col-span-3 row-start-2 flex items-center justify-center px-3 overflow-hidden">
          <p className="font-sans font-semibold text-[clamp(11px,1.05vw,15px)] tracking-wider uppercase glitter-violet truncate">
            Cutting 28–40% COD Returns Before Dispatch
          </p>
        </div>

        {/* Col 11, Row 1: DB | AUDIT */}
        <div className="col-start-11 col-span-1 row-start-1 grid grid-cols-2">
          <button
            type="button"
            onClick={() => onSelectView(activeView === 'ledger' ? 'globe' : 'ledger')}
            className={`type-micro text-[11px] flex items-center justify-center transition-colors hover:text-vermilion ${
              activeView === 'ledger' ? 'text-vermilion font-semibold' : 'text-cream/75'
            }`}
          >
            DB
          </button>
          <button
            type="button"
            onClick={() => onSelectView(activeView === 'security' ? 'globe' : 'security')}
            className={`type-micro text-[11px] flex items-center justify-center transition-colors hover:text-vermilion ${
              activeView === 'security' ? 'text-vermilion font-semibold' : 'text-cream/75'
            }`}
          >
            AUDIT
          </button>
        </div>

        {/* Col 11, Rows 2-3: CTA Button (morphs into X close button when overlay is open, like labs.griflan.com) */}
        <div className="col-start-11 col-span-1 row-start-2 row-span-2 p-2 flex items-center justify-center">
          <button
            type="button"
            onClick={() => onSelectView(isOverlayOpen ? 'globe' : 'scorer')}
            aria-label={isOverlayOpen ? 'Close overlay' : 'Open Live COD Scorer'}
            className="w-full h-full rounded-[8px] bg-gradient-to-br from-cyan-400 via-sky-400 to-violet-500 hover:brightness-110 active:scale-[0.98] transition-all text-[#060913] font-display text-[13px] font-extrabold tracking-wider uppercase flex items-center justify-center shadow-[0_0_24px_rgba(34,211,238,0.35)]"
          >
            {isOverlayOpen ? <X className="w-5 h-5" /> : 'Score Order'}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Compact Bar */}
      <div className="flex lg:hidden items-center justify-between px-4 h-16">
        <button type="button" onClick={() => onSelectView('globe')} className="flex items-baseline gap-1.5">
          <span className="font-display font-black text-lg glitter-text">RTOSHIELD</span>
          <span className="font-display font-bold text-sm glitter-violet">LABS</span>
        </button>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectView(activeView === 'about' ? 'globe' : 'about')}
            className="type-micro text-[10px] px-2.5 py-1.5 border border-hairline rounded text-cream/85"
          >
            ABOUT
          </button>
          <button
            type="button"
            onClick={() => onSelectView(activeView === 'ledger' ? 'globe' : 'ledger')}
            className="type-micro text-[10px] px-2.5 py-1.5 border border-hairline rounded text-cream/85"
          >
            DB
          </button>
          <button
            type="button"
            onClick={() => onSelectView(isOverlayOpen ? 'globe' : 'scorer')}
            className="px-3 py-1.5 rounded bg-gradient-to-r from-cyan-400 to-violet-500 text-obsidian font-display font-bold text-xs"
          >
            {isOverlayOpen ? 'CLOSE' : 'SCORE'}
          </button>
        </div>
      </div>
    </header>
  );
};
