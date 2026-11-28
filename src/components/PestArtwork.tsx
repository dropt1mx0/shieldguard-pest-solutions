import React from 'react';
import type { PestId } from '../data/pestData';

export const ShieldLogoMark: React.FC<{ size?: number }> = ({ size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <rect x="2" y="2" width="44" height="44" rx="12" fill="#16201d" />
    <path
      d="M24 9L37 14.5V24.5C37 32.5 31.4 39.2 24 41.5C16.6 39.2 11 32.5 11 24.5V14.5L24 9Z"
      fill="#1b8a6b"
      stroke="#f4efe0"
      strokeWidth="2.2"
    />
    <path
      d="M18.5 24.5L22.2 28.2L30 20.5"
      stroke="#f4efe0"
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const HeroHomeDiorama: React.FC<{ parallaxY: number }> = ({ parallaxY }) => (
  <div className="hero-diorama">
    {/* Handwritten floating stamp badge */}
    <div
      className="diorama-stamp"
      style={{ transform: `translate3d(0, ${parallaxY * -0.04}px, 0) rotate(-6deg)` }}
    >
      <span>EPA-Registered</span>
      <strong>100% Pet-Safe!</strong>
    </div>

    <svg
      viewBox="0 0 460 360"
      className="diorama-svg"
      fill="none"
      role="img"
      aria-label="Illustration of a protected Texas home under a ShieldGuard perimeter dome"
    >
      {/* Background sky clouds */}
      <g fill="#26a380" opacity="0.55">
        <rect x="44" y="54" width="120" height="22" rx="11" />
        <rect x="290" y="72" width="132" height="20" rx="10" />
        <rect x="70" y="102" width="90" height="16" rx="8" />
      </g>

      {/* Outer Protective Force-Field Dome */}
      <path
        d="M52 288 C52 142, 134 62, 230 62 C326 62, 408 142, 408 288 Z"
        fill="#f4efe0"
        fillOpacity="0.16"
        stroke="#f4efe0"
        strokeWidth="3.5"
        strokeDasharray="10 8"
      />
      <path
        d="M72 288 C72 158, 144 84, 230 84 C316 84, 388 158, 388 288 Z"
        fill="#24ad87"
        fillOpacity="0.22"
      />

      {/* Top Shield Crest on Dome */}
      <g transform="translate(206 38)">
        <path
          d="M24 2L44 10V23C44 34.5 35.4 43.8 24 47C12.6 43.8 4 34.5 4 23V10L24 2Z"
          fill="#e5a93c"
          stroke="#16201d"
          strokeWidth="3.5"
        />
        <path
          d="M16 24L21.5 29.5L32.5 18.5"
          stroke="#16201d"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Stylized Suburban House */}
      <g transform="translate(106 134)">
        {/* Chimney */}
        <rect x="176" y="8" width="26" height="44" rx="4" fill="#d97706" stroke="#16201d" strokeWidth="3.5" />
        {/* Main Wall */}
        <rect x="26" y="64" width="196" height="90" rx="6" fill="#f4efe0" stroke="#16201d" strokeWidth="3.5" />
        {/* Roof */}
        <path
          d="M8 72 L124 8 L240 72 Z"
          fill="#16201d"
          stroke="#16201d"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <path d="M24 68 L124 15 L224 68" stroke="#e5a93c" strokeWidth="4" strokeLinecap="round" />

        {/* Front Door */}
        <rect x="106" y="96" width="36" height="58" rx="4" fill="#1b8a6b" stroke="#16201d" strokeWidth="3" />
        <circle cx="134" cy="126" r="3" fill="#e5a93c" />

        {/* Warm Lit Windows */}
        <rect x="48" y="96" width="38" height="34" rx="5" fill="#fbd36a" stroke="#16201d" strokeWidth="3" />
        <line x1="67" y1="96" x2="67" y2="130" stroke="#16201d" strokeWidth="2.5" />
        <line x1="48" y1="113" x2="86" y2="113" stroke="#16201d" strokeWidth="2.5" />

        <rect x="162" y="96" width="38" height="34" rx="5" fill="#fbd36a" stroke="#16201d" strokeWidth="3" />
        <line x1="181" y1="96" x2="181" y2="130" stroke="#16201d" strokeWidth="2.5" />
        <line x1="162" y1="113" x2="200" y2="113" stroke="#16201d" strokeWidth="2.5" />
      </g>

      {/* Shrubs & Lawn Base */}
      <path
        d="M28 290 C44 264, 78 264, 94 288 C110 272, 134 274, 146 288 L314 288 C328 272, 354 272, 368 288 C384 264, 418 264, 434 290 Z"
        fill="#136a52"
        stroke="#16201d"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <rect x="20" y="286" width="420" height="16" rx="8" fill="#16201d" />

      {/* Blocked Bug Bouncing Off Dome on Left */}
      <g transform="translate(26 196) rotate(-18)">
        <ellipse cx="22" cy="24" rx="10" ry="14" fill="#92400e" stroke="#16201d" strokeWidth="2.5" />
        <circle cx="22" cy="10" r="4.5" fill="#16201d" />
        <path d="M12 18L4 14M12 24L3 24M12 30L5 34M32 18L40 14M32 24L41 24M32 30L39 34" stroke="#16201d" strokeWidth="2.2" strokeLinecap="round" />
        {/* Bounce spark */}
        <path d="M44 10L53 4M46 20L56 20" stroke="#fbd36a" strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  </div>
);

export const HedgeTransition: React.FC = () => (
  <div className="band-divider" aria-hidden="true">
    <svg viewBox="0 0 1440 110" preserveAspectRatio="none" className="divider-svg">
      <path
        d="M0 78 Q60 22 130 62 Q190 12 270 58 Q340 20 420 64 Q500 10 585 56 Q660 18 740 60 Q820 12 905 58 Q985 18 1065 62 Q1150 10 1235 56 Q1315 16 1380 58 Q1415 36 1440 48 L1440 110 L0 110 Z"
        fill="#136a52"
      />
      <path
        d="M0 92 Q80 42 165 76 Q245 36 335 78 Q425 40 515 76 Q610 34 700 76 Q795 40 885 78 Q975 34 1065 74 Q1160 36 1250 76 Q1345 38 1440 72 L1440 110 L0 110 Z"
        fill="#f4efe0"
      />
    </svg>
  </div>
);

export const AwningTransition: React.FC = () => (
  <div className="band-divider" aria-hidden="true">
    <svg viewBox="0 0 1440 96" preserveAspectRatio="none" className="divider-svg">
      <path
        d="M0 64 L90 22 L180 64 L270 22 L360 64 L450 22 L540 64 L630 22 L720 64 L810 22 L900 64 L990 22 L1080 64 L1170 22 L1260 64 L1350 22 L1440 64 L1440 96 L0 96 Z"
        fill="#16201d"
      />
      <path
        d="M0 72 L90 30 L180 72 L270 30 L360 72 L450 30 L540 72 L630 30 L720 72 L810 30 L900 72 L990 30 L1080 72 L1170 30 L1260 72 L1350 30 L1440 72 L1440 96 L0 96 Z"
        fill="#e5a93c"
      />
    </svg>
  </div>
);

export const RidgeTransition: React.FC = () => (
  <div className="band-divider" aria-hidden="true">
    <svg viewBox="0 0 1440 95" preserveAspectRatio="none" className="divider-svg">
      <path
        d="M0 44 C220 92, 420 6, 680 48 C940 90, 1180 12, 1440 52 L1440 95 L0 95 Z"
        fill="#204e43"
      />
    </svg>
  </div>
);

export const SlateTransition: React.FC = () => (
  <div className="band-divider" aria-hidden="true">
    <svg viewBox="0 0 1440 85" preserveAspectRatio="none" className="divider-svg">
      <path
        d="M0 32 Q360 88 720 34 T1440 38 L1440 85 L0 85 Z"
        fill="#16201d"
      />
    </svg>
  </div>
);

export const PestVectorIcon: React.FC<{ id: PestId }> = ({ id }) => {
  switch (id) {
    case 'roaches':
      return (
        <svg viewBox="0 0 40 40" className="pest-icon-svg" aria-hidden="true">
          <ellipse cx="20" cy="23" rx="7" ry="10" fill="#92400e" stroke="#16201d" strokeWidth="2" />
          <circle cx="20" cy="11.5" r="3.8" fill="#16201d" />
          <path d="M17 8C14 4 10 3 7 4M23 8C26 4 30 3 33 4" stroke="#16201d" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <path d="M13 17L6 13M12 23L5 23M13 29L7 33M27 17L34 13M28 23L35 23M27 29L33 33" stroke="#16201d" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'ants':
      return (
        <svg viewBox="0 0 40 40" className="pest-icon-svg" aria-hidden="true">
          <circle cx="20" cy="10" r="3.4" fill="#16201d" />
          <ellipse cx="20" cy="18" rx="3" ry="4" fill="#1b8a6b" stroke="#16201d" strokeWidth="1.8" />
          <ellipse cx="20" cy="27.5" rx="4.8" ry="5.5" fill="#16201d" />
          <path d="M17 16L8 12M17 20L7 21M17 24L9 30M23 16L32 12M23 20L33 21M23 24L31 30" stroke="#16201d" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'termites':
      return (
        <svg viewBox="0 0 40 40" className="pest-icon-svg" aria-hidden="true">
          <path d="M20 6L28 17L24 33H16L12 17L20 6Z" fill="#e5a93c" stroke="#16201d" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M20 11V30M14 20H26" stroke="#16201d" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'rodents':
      return (
        <svg viewBox="0 0 40 40" className="pest-icon-svg" aria-hidden="true">
          <ellipse cx="18" cy="23" rx="9" ry="6.5" fill="#64748b" stroke="#16201d" strokeWidth="2" />
          <circle cx="27" cy="19" r="4.5" fill="#94a3b8" stroke="#16201d" strokeWidth="2" />
          <circle cx="24.5" cy="13.5" r="2.6" fill="#cbd5e1" stroke="#16201d" strokeWidth="1.6" />
          <path d="M9 24C4 25 4 30 8 32" stroke="#16201d" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'mosquitoes':
      return (
        <svg viewBox="0 0 40 40" className="pest-icon-svg" aria-hidden="true">
          <ellipse cx="20" cy="22" rx="2.8" ry="8" fill="#16201d" />
          <ellipse cx="12" cy="17" rx="7" ry="3" transform="rotate(-24 12 17)" fill="#a7f3d0" stroke="#16201d" strokeWidth="1.8" />
          <ellipse cx="28" cy="17" rx="7" ry="3" transform="rotate(24 28 17)" fill="#a7f3d0" stroke="#16201d" strokeWidth="1.8" />
          <path d="M20 14V6" stroke="#16201d" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'spiders':
      return (
        <svg viewBox="0 0 40 40" className="pest-icon-svg" aria-hidden="true">
          <circle cx="20" cy="16" r="4" fill="#16201d" />
          <circle cx="20" cy="25" r="5.8" fill="#d97706" stroke="#16201d" strokeWidth="2" />
          <path d="M16 16L8 10M15 20L6 20M15 24L8 30M17 27L12 35M24 16L32 10M25 20L34 20M25 24L32 30M23 27L28 35" stroke="#16201d" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
  }
};
