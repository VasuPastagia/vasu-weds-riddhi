interface BotanicalCornerProps {
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
}

const TRANSFORM_BY_POSITION: Record<BotanicalCornerProps['position'], string> = {
  'top-left': '',
  'top-right': 'scale(-1, 1)',
  'bottom-left': 'scale(1, -1)',
  'bottom-right': 'scale(-1, -1)',
};

/**
 * Reusable Indian-miniature inspired botanical corner flourish featuring
 * watercolour-toned lotus petals, marigold blooms, and sage foliage.
 */
export function BotanicalCorner({ position, className = '' }: BotanicalCornerProps) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <g transform={`translate(110 110) ${TRANSFORM_BY_POSITION[position]} translate(-110 -110)`}>
        {/* Soft Watercolour Wash */}
        <circle cx="52" cy="54" r="46" fill="#F6D6DE" fillOpacity="0.45" />
        <circle cx="96" cy="34" r="30" fill="#FDE0CF" fillOpacity="0.45" />
        <circle cx="34" cy="98" r="28" fill="#DCE6DC" fillOpacity="0.45" />

        {/* Sage Foliage Stems & Leaves */}
        <path
          d="M16 196C18 128 48 64 134 22"
          stroke="#56765B"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M36 124C20 110 18 90 34 78C46 92 48 110 36 124Z"
          fill="#7A9A7E"
          fillOpacity="0.72"
          stroke="#3D5641"
          strokeWidth="1.2"
        />
        <path
          d="M78 62C64 46 66 26 84 18C94 34 92 50 78 62Z"
          fill="#7A9A7E"
          fillOpacity="0.78"
          stroke="#3D5641"
          strokeWidth="1.2"
        />
        <path
          d="M46 156C64 148 76 156 80 172C64 176 52 170 46 156Z"
          fill="#B8CCB9"
          stroke="#3D5641"
          strokeWidth="1.2"
        />
        <path
          d="M112 38C124 24 142 22 154 34C142 46 126 48 112 38Z"
          fill="#B8CCB9"
          stroke="#3D5641"
          strokeWidth="1.2"
        />

        {/* Hero Lotus Bloom (Blush Pink & Rose Wine) */}
        <g transform="translate(54 54) rotate(-28)">
          <path
            d="M0 -30C12 -18 14 2 0 14C-14 2 -12 -18 0 -30Z"
            fill="#F6D6DE"
            stroke="#7D2948"
            strokeWidth="1.4"
          />
          <path
            d="M-18 -20C-2 -14 4 2 -2 14C-18 6 -24 -6 -18 -20Z"
            fill="#EEB8C6"
            stroke="#7D2948"
            strokeWidth="1.3"
          />
          <path
            d="M18 -20C24 -6 18 6 2 14C-4 2 2 -14 18 -20Z"
            fill="#EEB8C6"
            stroke="#7D2948"
            strokeWidth="1.3"
          />
          <path
            d="M-28 -4C-14 -4 -4 6 -4 16C-18 14 -28 6 -28 -4Z"
            fill="#E291A7"
            stroke="#7D2948"
            strokeWidth="1.2"
          />
          <path
            d="M28 -4C28 6 18 14 4 16C4 6 14 -4 28 -4Z"
            fill="#E291A7"
            stroke="#7D2948"
            strokeWidth="1.2"
          />
          <circle cx="0" cy="4" r="5" fill="#F4A922" stroke="#7D2948" strokeWidth="1.1" />
        </g>

        {/* Secondary Marigold Flower */}
        <g transform="translate(106 32)">
          <circle cx="0" cy="0" r="15" fill="#F9CB64" stroke="#C97E0A" strokeWidth="1.2" />
          <circle cx="0" cy="0" r="10" fill="#F4A922" stroke="#C97E0A" strokeWidth="1" strokeDasharray="3 2" />
          <circle cx="0" cy="0" r="4.5" fill="#7D2948" />
        </g>

        {/* Peach Rose Bud */}
        <g transform="translate(30 104)">
          <circle cx="0" cy="0" r="12" fill="#F7C5A8" stroke="#8E2F52" strokeWidth="1.2" />
          <path d="M-5 -2C-2 -7 4 -7 6 -1C2 4 -3 4 -5 -2Z" fill="#EBA07A" />
        </g>

        {/* Tiny Gold Dots */}
        <circle cx="144" cy="18" r="3" fill="#F4A922" />
        <circle cx="164" cy="24" r="2" fill="#7D2948" fillOpacity="0.65" />
        <circle cx="20" cy="144" r="3" fill="#F4A922" />
      </g>
    </svg>
  );
}
