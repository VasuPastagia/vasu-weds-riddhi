interface MandapCanopyProps {
  className?: string;
}

const HANGING_GARLANDS = [
  { x: 130, len: 56, tipColor: '#F6D6DE' },
  { x: 205, len: 48, tipColor: '#F4A922' },
  { x: 280, len: 36, tipColor: '#7D2948' },
  { x: 360, len: 32, tipColor: '#F4A922' },
  { x: 440, len: 36, tipColor: '#7D2948' },
  { x: 515, len: 48, tipColor: '#F4A922' },
  { x: 590, len: 56, tipColor: '#F6D6DE' },
] as const;

/**
 * Hand-crafted Indian floral wedding mandap canopy SVG with marigold pillars,
 * scalloped jharokha arches, hanging mogra-lotus tassels, and twin brass diyas.
 */
export function MandapCanopy({ className = '' }: MandapCanopyProps) {
  return (
    <svg
      viewBox="0 0 720 420"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <linearGradient id="mandap-pillar-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#EDE2D3" />
          <stop offset="50%" stopColor="#FFFDF9" />
          <stop offset="100%" stopColor="#E6D5C1" />
        </linearGradient>
        <linearGradient id="mandap-canopy-grad" x1="360" y1="10" x2="360" y2="110" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7D2948" />
          <stop offset="65%" stopColor="#943357" />
          <stop offset="100%" stopColor="#F6D6DE" />
        </linearGradient>
      </defs>

      {/* Soft Mandap Backdrop Glow */}
      <ellipse cx="360" cy="240" rx="260" ry="150" fill="#FDE0CF" fillOpacity="0.28" />

      {/* Top Scalloped Mandap Roof & Kalash */}
      <path
        d="M60 88 C120 38 240 20 360 18 C480 20 600 38 660 88 L640 108 C540 84 450 82 360 82 C270 82 180 84 80 108 Z"
        fill="url(#mandap-canopy-grad)"
        stroke="#D9860B"
        strokeWidth="2"
      />
      {/* Top Kalash Spire */}
      <path d="M352 18 C354 8 358 4 360 2 C362 4 366 8 368 18 Z" fill="#F4A922" stroke="#7D2948" strokeWidth="1.2" />
      <circle cx="360" cy="20" r="6" fill="#F9CB64" stroke="#7D2948" strokeWidth="1.2" />

      {/* Inner Gold Scalloped Jharokha Arch */}
      <path
        d="M108 118 Q170 86 235 112 Q300 84 360 112 Q420 84 485 112 Q550 86 612 118"
        stroke="#F4A922"
        strokeWidth="3"
        fill="none"
      />

      {/* Hanging Marigold & Lotus Tassels */}
      {HANGING_GARLANDS.map((drop) => (
        <g key={drop.x} transform={`translate(${drop.x} 96)`} className="animate-floral-sway">
          <line x1="0" y1="0" x2="0" y2={drop.len} stroke="#D9860B" strokeWidth="1.5" />
          <circle cx="0" cy={drop.len * 0.35} r="5.5" fill="#F9CB64" stroke="#D9860B" strokeWidth="0.9" />
          <circle cx="0" cy={drop.len * 0.68} r="6.5" fill="#F4A922" stroke="#D9860B" strokeWidth="0.9" />
          <path
            d={`M0 ${drop.len - 2} C5 ${drop.len + 7} 4 ${drop.len + 13} 0 ${drop.len + 16} C-4 ${drop.len + 13} -5 ${drop.len + 7} 0 ${drop.len - 2}Z`}
            fill={drop.tipColor}
            stroke="#7D2948"
            strokeWidth="0.9"
          />
        </g>
      ))}

      {/* Left Carved Pillar Wrapped in Marigold & Sage */}
      <g transform="translate(68 98)">
        <rect x="0" y="0" width="28" height="296" rx="4" fill="url(#mandap-pillar-grad)" stroke="#7D2948" strokeOpacity="0.45" strokeWidth="1.5" />
        <rect x="-8" y="0" width="44" height="14" rx="4" fill="#F9CB64" stroke="#7D2948" strokeWidth="1.2" />
        <rect x="-10" y="286" width="48" height="16" rx="4" fill="#7D2948" stroke="#D9860B" strokeWidth="1.2" />
        {[40, 88, 136, 184, 232].map((y) => (
          <g key={y}>
            <path d={`M-2 ${y} C14 ${y + 14} 28 ${y + 14} 30 ${y + 24}`} stroke="#56765B" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="14" cy={y + 12} r="7" fill="#F4A922" stroke="#7D2948" strokeWidth="0.9" />
            <circle cx="24" cy={y + 20} r="5" fill="#F6D6DE" stroke="#7D2948" strokeWidth="0.9" />
          </g>
        ))}
      </g>

      {/* Right Carved Pillar Wrapped in Marigold & Sage */}
      <g transform="translate(624 98)">
        <rect x="0" y="0" width="28" height="296" rx="4" fill="url(#mandap-pillar-grad)" stroke="#7D2948" strokeOpacity="0.45" strokeWidth="1.5" />
        <rect x="-8" y="0" width="44" height="14" rx="4" fill="#F9CB64" stroke="#7D2948" strokeWidth="1.2" />
        <rect x="-10" y="286" width="48" height="16" rx="4" fill="#7D2948" stroke="#D9860B" strokeWidth="1.2" />
        {[40, 88, 136, 184, 232].map((y) => (
          <g key={y}>
            <path d={`M30 ${y} C14 ${y + 14} 0 ${y + 14} -2 ${y + 24}`} stroke="#56765B" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="14" cy={y + 12} r="7" fill="#F4A922" stroke="#7D2948" strokeWidth="0.9" />
            <circle cx="4" cy={y + 20} r="5" fill="#F6D6DE" stroke="#7D2948" strokeWidth="0.9" />
          </g>
        ))}
      </g>

      {/* Mandap Base Platform & Twin Brass Diyas */}
      <rect x="46" y="396" width="628" height="14" rx="7" fill="#7D2948" fillOpacity="0.88" stroke="#F4A922" strokeWidth="1.4" />
      {[124, 596].map((dx) => (
        <g key={dx} transform={`translate(${dx} 376)`}>
          <path d="M-12 12 L12 12 L8 20 L-8 20 Z" fill="#D9860B" stroke="#5E1D35" strokeWidth="1.1" />
          <path d="M0 -4 C4 2 4 9 0 11 C-4 9 -4 2 0 -4 Z" fill="#F9CB64" stroke="#F4A922" strokeWidth="0.8" />
        </g>
      ))}
    </svg>
  );
}
