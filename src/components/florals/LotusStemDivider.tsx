interface LotusStemDividerProps {
  className?: string;
}

/**
 * Slender hand-drawn sage stem and blooming blush-gold lotus motif
 * designed to sit gracefully between Vasu and Riddhi on the garden horizon.
 */
export function LotusStemDivider({ className = '' }: LotusStemDividerProps) {
  return (
    <svg
      viewBox="0 0 64 180"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Slender Rising Stem */}
      <path
        d="M32 174 C31 136 33 98 32 54"
        stroke="#56765B"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Delicate Alternating Sage Leaves */}
      <path
        d="M32 138 C21 132 16 121 21 113 C28 119 32 128 32 138Z"
        fill="#B8CCB9"
        fillOpacity="0.85"
        stroke="#3D5641"
        strokeWidth="1"
      />
      <path
        d="M32 104 C43 98 48 87 43 79 C36 85 32 94 32 104Z"
        fill="#7A9A7E"
        fillOpacity="0.8"
        stroke="#3D5641"
        strokeWidth="1"
      />

      {/* Small Gold Bud Accent */}
      <circle cx="24" cy="84" r="2.2" fill="#F4A922" />
      <circle cx="40" cy="64" r="1.8" fill="#7D2948" fillOpacity="0.55" />

      {/* Blooming Blush & Rose-Wine Lotus */}
      <g transform="translate(32 40)">
        <path
          d="M0 -24 C9 -14 10 2 0 12 C-10 2 -9 -14 0 -24Z"
          fill="#F6D6DE"
          stroke="#7D2948"
          strokeWidth="1.2"
        />
        <path
          d="M-13 -14 C-2 -10 2 2 -2 12 C-13 6 -18 -4 -13 -14Z"
          fill="#EEB8C6"
          stroke="#7D2948"
          strokeWidth="1.1"
        />
        <path
          d="M13 -14 C18 -4 13 6 2 12 C-2 2 2 -10 13 -14Z"
          fill="#EEB8C6"
          stroke="#7D2948"
          strokeWidth="1.1"
        />
        <path
          d="M-21 -2 C-10 -2 -3 6 -3 13 C-14 12 -21 6 -21 -2Z"
          fill="#F7C5A8"
          stroke="#7D2948"
          strokeWidth="1"
        />
        <path
          d="M21 -2 C21 6 14 12 3 13 C3 6 10 -2 21 -2Z"
          fill="#F7C5A8"
          stroke="#7D2948"
          strokeWidth="1"
        />
        <circle cx="0" cy="4" r="3.6" fill="#F4A922" stroke="#7D2948" strokeWidth="0.9" />
      </g>
    </svg>
  );
}
