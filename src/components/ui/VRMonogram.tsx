import { useId } from 'react';

interface VRMonogramProps {
  className?: string;
  showSealRing?: boolean;
}

/**
 * Custom interwoven V & R calligraphic-serif monogram styled after the
 * couple's reference mark and coloured in the website's Rose Wine, Ivory,
 * and Marigold palette.
 */
export function VRMonogram({ className = '', showSealRing = true }: VRMonogramProps) {
  const uid = useId().replace(/:/g, '');
  const bgGradientId = `vr-seal-bg-${uid}`;
  const stemMaskId = `vr-stem-mask-${uid}`;

  const vUpstrokePath =
    'M63.5 153.5 C76 121 95 85 117 60 C129 46.2 142.5 38 156 38.5 C160.5 38.7 164 41.2 164 44.2 C164 46.2 162.3 47.4 160.2 46.8 C156.5 45.6 153 43.2 146 44.5 C134 46.8 122 57.5 110 73 C92 95.5 75.5 126.5 65.2 154 Z';

  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <radialGradient id={bgGradientId} cx="35%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#943357" />
          <stop offset="60%" stopColor="#7D2948" />
          <stop offset="100%" stopColor="#5E1D35" />
        </radialGradient>

        {/* Masks out R's vertical stem & foot so V's upstroke weaves cleanly behind R's stem */}
        <mask id={stemMaskId}>
          <rect x="0" y="0" width="200" height="200" fill="white" />
          <path
            d="M72 46 L106 46 L106 52 L96 52 L96 150 L106 150 L106 155 L72 155 L72 150 L82 150 L82 52 L72 52 Z"
            fill="black"
          />
        </mask>
      </defs>

      {/* Rose Wine Wax-Seal Backdrop */}
      <circle cx="100" cy="100" r="96" fill={`url(#${bgGradientId})`} />

      {/* Delicate Marigold Inner Rim */}
      {showSealRing ? (
        <circle
          cx="100"
          cy="100"
          r="90"
          stroke="#F9CB64"
          strokeOpacity="0.65"
          strokeWidth="1.6"
        />
      ) : null}

      {/* Classic High-Contrast Editorial Serif 'R' */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="
          M74 46
          L114 46
          C136 46 147 56.5 147 72.5
          C147 87 136 97 116 99.2
          C124 102 129 109.5 136 123
          C143.5 137.5 150 149.5 162 151.5
          C164.5 151.9 166.5 151.4 168 150.2
          L169 152.2
          C165.5 155 160.5 156.2 154.5 155.8
          C141.5 155 134 144.5 125.5 127
          C118 111.5 112.5 102.5 100.5 101.8
          L95.5 101.8
          L95.5 143.5
          C95.5 149.5 98 151.8 106.5 152.2
          L106.5 154.5
          L74 154.5
          L74 152.2
          C82.5 151.8 85 149.5 85 143.5
          L85 57
          C85 51 82.5 48.7 74 48.3
          Z
          M95.5 50.8
          L95.5 97
          L108.5 97
          C126.5 97 135 88 135 73.5
          C135 59 126.5 50.8 108.5 50.8
          Z
        "
        fill="#FFFDF9"
      />

      {/* Crisp Rose-Wine Weave Gap Where V's Upstroke Crosses Over R's Upper Shoulder */}
      <path
        d="M112 67 C121 56 129 48 138 43"
        stroke="#7D2948"
        strokeWidth="6.5"
        strokeLinecap="round"
      />

      {/* Interwoven V Upstroke (passes behind R's stem via mask, over R's upper bar) */}
      <path d={vUpstrokePath} fill="#FFFDF9" mask={`url(#${stemMaskId})`} />

      {/* Calligraphic 'V' Left Flourish Loop & Tapered Downstroke */}
      <path
        d="
          M41.5 102
          C32.5 109 20 108 14.2 98.5
          C7.5 87.5 9.2 68.5 17.5 55.5
          C26.5 41.2 42.5 34.5 56 38.2
          C65.5 40.8 71 49.5 71.5 63.5
          C72 82.5 68.2 119 65.2 154
          L63 154
          C64 118 65.4 83.5 63.8 64.5
          C62.8 52 58.2 44.8 50.8 42.8
          C39.5 39.8 26.5 46.2 19.5 58.2
          C12.8 69.8 11.5 86.2 17.2 95.8
          C22.2 104 32.5 104.5 39.8 98.8
          C41 97.9 42.5 99.5 41.5 102
          Z
        "
        fill="#FFFDF9"
      />
    </svg>
  );
}
