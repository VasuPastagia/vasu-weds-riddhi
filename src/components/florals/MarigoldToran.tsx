interface MarigoldToranProps {
  className?: string;
}

const GARLAND_DROPS = [
  { x: 90, depth: 56, accent: '#F4A922' },
  { x: 210, depth: 74, accent: '#EEB8C6' },
  { x: 340, depth: 62, accent: '#F4A922' },
  { x: 480, depth: 82, accent: '#7D2948' },
  { x: 600, depth: 88, accent: '#F4A922' },
  { x: 720, depth: 82, accent: '#7D2948' },
  { x: 860, depth: 62, accent: '#F4A922' },
  { x: 990, depth: 74, accent: '#EEB8C6' },
  { x: 1110, depth: 56, accent: '#F4A922' },
] as const;

/**
 * Traditional Indian marigold (genda phool) & mango-leaf toran festoon
 * framing the top edge of the entrance courtyard.
 */
export function MarigoldToran({ className = '' }: MarigoldToranProps) {
  return (
    <svg
      viewBox="0 0 1200 130"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Scalloped Thread Curves */}
      <path
        d="M0 10 Q150 58 300 16 Q450 66 600 18 Q750 66 900 16 Q1050 58 1200 10"
        stroke="#56765B"
        strokeWidth="2.5"
      />
      <path
        d="M0 18 Q150 74 300 26 Q450 84 600 30 Q750 84 900 26 Q1050 74 1200 18"
        stroke="#D9860B"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />

      {/* Mango Leaves & Marigold Cluster Along Top Edge */}
      {Array.from({ length: 25 }).map((_, index) => {
        const cx = index * 50;
        const isMarigold = index % 2 === 0;
        return (
          <g key={cx} transform={`translate(${cx} 12)`}>
            <path
              d="M0 0 C-8 16 -6 30 0 38 C6 30 8 16 0 0Z"
              fill={index % 3 === 0 ? '#56765B' : '#7A9A7E'}
              stroke="#3D5641"
              strokeWidth="1"
            />
            {isMarigold ? (
              <g transform="translate(0 10)">
                <circle cx="0" cy="0" r="11" fill="#F9CB64" stroke="#D9860B" strokeWidth="1" />
                <circle cx="0" cy="0" r="6.5" fill="#F4A922" />
              </g>
            ) : (
              <circle cx="0" cy="8" r="5.5" fill="#F6D6DE" stroke="#7D2948" strokeWidth="1" />
            )}
          </g>
        );
      })}

      {/* Hanging Marigold & Lotus Tassel Drops */}
      {GARLAND_DROPS.map((drop) => (
        <g key={drop.x} transform={`translate(${drop.x} 24)`} className="animate-floral-sway">
          <line x1="0" y1="0" x2="0" y2={drop.depth} stroke="#D9860B" strokeWidth="1.6" />
          <circle cx="0" cy={drop.depth * 0.38} r="7" fill="#F9CB64" stroke="#D9860B" strokeWidth="1" />
          <circle cx="0" cy={drop.depth * 0.68} r="8.5" fill="#F4A922" stroke="#D9860B" strokeWidth="1" />
          <path
            d={`M0 ${drop.depth - 2} C7 ${drop.depth + 8} 6 ${drop.depth + 16} 0 ${drop.depth + 20} C-6 ${drop.depth + 16} -7 ${drop.depth + 8} 0 ${drop.depth - 2}Z`}
            fill={drop.accent}
            stroke="#7D2948"
            strokeWidth="1"
          />
          <circle cx="0" cy={drop.depth + 23} r="2.6" fill="#FCF8F2" stroke="#D9860B" strokeWidth="0.9" />
        </g>
      ))}
    </svg>
  );
}
