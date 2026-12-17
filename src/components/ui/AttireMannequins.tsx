export type AttireLookId = 'marigold-blush' | 'western-cocktail' | 'indian-traditional';

interface AttireMannequinsProps {
  look: AttireLookId;
  gentlemanColor: string;
  gentlemanAccent?: string;
  ladyColor: string;
  ladyAccent?: string;
  className?: string;
}

/**
 * Faceless editorial fashion-illustration silhouettes showing guests
 * live-customisable Gentlemen and Ladies dress-code colours inside each ceremony card.
 */
export function AttireMannequins({
  look,
  gentlemanColor,
  gentlemanAccent = '#D9860B',
  ladyColor,
  ladyAccent = '#F4A922',
  className = '',
}: AttireMannequinsProps) {
  if (look === 'western-cocktail') {
    return (
      <svg
        viewBox="0 0 180 150"
        fill="none"
        aria-hidden="true"
        className={`select-none ${className}`}
      >
        {/* Subtle Ground Shadow */}
        <ellipse cx="90" cy="142" rx="64" ry="5" fill="#7D2948" fillOpacity="0.1" />

        {/* Gentleman: Tailored Tuxedo / Velvet Suit */}
        <g transform="translate(14 6)">
          <ellipse cx="34" cy="17" rx="8.5" ry="10.5" fill="#F2DEC9" stroke="#5E1D35" strokeWidth="1.2" />
          <rect x="30.5" y="26" width="7" height="7" rx="2" fill="#F2DEC9" />
          {/* Tailored Trousers */}
          <path
            d="M22 76 L20 132 L31 132 L34 90 L37 132 L48 132 L46 76 Z"
            fill={gentlemanColor}
            stroke="#0F172A"
            strokeWidth="1.2"
          />
          <ellipse cx="24" cy="134" rx="5.5" ry="2.6" fill="#232026" />
          <ellipse cx="44" cy="134" rx="5.5" ry="2.6" fill="#232026" />
          {/* Jacket */}
          <path
            d="M17 38 C20 32 28 31 34 31 C40 31 48 32 51 38 L55 78 L46 80 L46 84 L22 84 L22 80 L13 78 Z"
            fill={gentlemanColor}
            stroke="#0F172A"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          {/* Crisp Ivory Shirt V & Bow Tie */}
          <path d="M28 32 L34 55 L40 32 Z" fill="#FFFDF9" />
          <path d="M29 34 L34 36.5 L39 34 L39 38.5 L34 36.5 L29 38.5 Z" fill="#232026" />
          {/* Pocket Square */}
          <path d="M40 48 L45 45 L46 49 Z" fill={gentlemanAccent} />
        </g>

        {/* Lady: Shimmer Cocktail Saree / Evening Gown */}
        <g transform="translate(88 10)">
          <ellipse cx="38" cy="16" rx="8" ry="10" fill="#F2DEC9" stroke="#5E1D35" strokeWidth="1.2" />
          <rect x="35" y="25" width="6" height="6" rx="2" fill="#F2DEC9" />
          <path
            d="M27 33 C30 30 46 30 49 33 L46 58 L64 128 C48 134 26 134 12 128 L30 58 Z"
            fill={ladyColor}
            stroke="#5E1D35"
            strokeOpacity="0.55"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          {/* Draped Metallic Pallu / Gown Pleats */}
          <path
            d="M27 33 C34 54 46 72 58 104 L49 112 C38 82 28 60 22 40 Z"
            fill={ladyAccent}
            fillOpacity="0.65"
            stroke="#5E1D35"
            strokeOpacity="0.4"
            strokeWidth="1"
          />
          <path d="M36 62 L32 129" stroke="#FFFDF9" strokeOpacity="0.45" strokeWidth="1" />
          <path d="M42 62 L48 129" stroke="#FFFDF9" strokeOpacity="0.45" strokeWidth="1" />
          <path d="M29 58 Q38 61 47 58" stroke="#FFFDF9" strokeOpacity="0.7" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  if (look === 'indian-traditional') {
    return (
      <svg
        viewBox="0 0 180 150"
        fill="none"
        aria-hidden="true"
        className={`select-none ${className}`}
      >
        {/* Subtle Ground Shadow */}
        <ellipse cx="90" cy="142" rx="64" ry="5" fill="#7D2948" fillOpacity="0.1" />

        {/* Gentleman: Traditional Sherwani / Bandhgala / Silk Kurta */}
        <g transform="translate(14 6)">
          <ellipse cx="34" cy="17" rx="8.5" ry="10.5" fill="#F2DEC9" stroke="#5E1D35" strokeWidth="1.2" />
          <rect x="30.5" y="26" width="7" height="7" rx="2" fill="#F2DEC9" />
          <path d="M25 88 L23 131 L32 131 L34 92 L36 131 L45 131 L43 88 Z" fill="#FCF8F2" stroke="#5E1D35" strokeWidth="1.1" />
          <ellipse cx="26" cy="133" rx="5.5" ry="2.5" fill="#7D2948" />
          <ellipse cx="42" cy="133" rx="5.5" ry="2.5" fill="#7D2948" />
          <path
            d="M17 38 C20 32 28 31 34 31 C40 31 48 32 51 38 L55 92 C42 96 26 96 13 92 Z"
            fill={gentlemanColor}
            stroke="#5E1D35"
            strokeWidth="1.2"
          />
          <line x1="34" y1="32" x2="34" y2="92" stroke="#D9860B" strokeWidth="1.3" />
          <path
            d="M23 32 C28 54 36 74 49 90 L53 84 C42 70 34 52 29 31 Z"
            fill={gentlemanAccent}
            stroke="#F4A922"
            strokeWidth="0.9"
          />
        </g>

        {/* Lady: Traditional Indian Saree / Festive Lehenga */}
        <g transform="translate(88 10)">
          <ellipse cx="38" cy="16" rx="8" ry="10" fill="#F2DEC9" stroke="#5E1D35" strokeWidth="1.2" />
          <rect x="35" y="25" width="6" height="6" rx="2" fill="#F2DEC9" />
          <path d="M27 33 C31 30 45 30 49 33 L46 54 L30 54 Z" fill={ladyColor} stroke="#5E1D35" strokeWidth="1.1" />
          <path
            d="M30 54 L46 54 L63 128 C46 134 30 134 13 128 Z"
            fill={ladyColor}
            stroke="#5E1D35"
            strokeWidth="1.2"
          />
          <path d="M15 122 Q38 128 61 122" stroke="#F9CB64" strokeWidth="3" strokeLinecap="round" />
          <path
            d="M47 33 C40 54 30 74 19 96 L27 102 C38 80 48 58 53 39 Z"
            fill={ladyAccent}
            fillOpacity="0.88"
            stroke="#D9860B"
            strokeWidth="1.1"
          />
        </g>
      </svg>
    );
  }

  // 'marigold-blush': Silk Kurta with Ivory Churidar + Zari Saree / Lehenga
  return (
    <svg
      viewBox="0 0 180 150"
      fill="none"
      aria-hidden="true"
      className={`select-none ${className}`}
    >
      <ellipse cx="90" cy="142" rx="64" ry="5" fill="#7D2948" fillOpacity="0.1" />

      {/* Gentleman: Silk Kurta with Ivory Churidar */}
      <g transform="translate(14 6)">
        <ellipse cx="34" cy="17" rx="8.5" ry="10.5" fill="#F2DEC9" stroke="#5E1D35" strokeWidth="1.2" />
        <rect x="30.5" y="26" width="7" height="7" rx="2" fill="#F2DEC9" />
        <path d="M25 88 L23 131 L32 131 L34 92 L36 131 L45 131 L43 88 Z" fill="#FCF8F2" stroke="#5E1D35" strokeWidth="1.1" />
        <ellipse cx="26" cy="133" rx="5.5" ry="2.5" fill={gentlemanAccent} />
        <ellipse cx="42" cy="133" rx="5.5" ry="2.5" fill={gentlemanAccent} />
        <path
          d="M17 38 C20 32 28 31 34 31 C40 31 48 32 51 38 L55 90 C42 94 26 94 13 90 Z"
          fill={gentlemanColor}
          stroke="#5E1D35"
          strokeOpacity="0.7"
          strokeWidth="1.2"
        />
        <line x1="34" y1="32" x2="34" y2="54" stroke="#FFFDF9" strokeWidth="1.5" />
        <path d="M28 32 L34 36 L40 32" stroke="#5E1D35" strokeOpacity="0.65" strokeWidth="1.2" />
      </g>

      {/* Lady: Zari Saree / Lehenga */}
      <g transform="translate(88 10)">
        <ellipse cx="38" cy="16" rx="8" ry="10" fill="#F2DEC9" stroke="#5E1D35" strokeWidth="1.2" />
        <rect x="35" y="25" width="6" height="6" rx="2" fill="#F2DEC9" />
        <path d="M27 33 C31 30 45 30 49 33 L46 53 L30 53 Z" fill={ladyColor} stroke="#7D2948" strokeWidth="1.1" />
        <path
          d="M30 53 L46 53 L63 128 C46 134 30 134 13 128 Z"
          fill={ladyColor}
          stroke="#7D2948"
          strokeWidth="1.2"
        />
        <path d="M15 122 Q38 128 61 122" stroke={ladyAccent} strokeWidth="3.2" strokeLinecap="round" />
        <path
          d="M47 33 C40 54 30 74 19 96 L27 102 C38 80 48 58 53 39 Z"
          fill={ladyAccent}
          fillOpacity="0.78"
          stroke="#7D2948"
          strokeOpacity="0.55"
          strokeWidth="1.1"
        />
      </g>
    </svg>
  );
}
