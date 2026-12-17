import type { CSSProperties } from 'react';

interface PetalDriftProps {
  paused?: boolean;
  className?: string;
}

interface PetalSpec {
  readonly id: number;
  readonly leftPercent: string;
  readonly size: number;
  readonly fill: string;
  readonly durationSec: number;
  readonly delaySec: number;
  readonly driftX: string;
  readonly rotateDeg: string;
}

const PETALS: readonly PetalSpec[] = [
  { id: 1, leftPercent: '8%', size: 16, fill: '#F6D6DE', durationSec: 11, delaySec: -2, driftX: '24px', rotateDeg: '210deg' },
  { id: 2, leftPercent: '19%', size: 13, fill: '#F9CB64', durationSec: 13, delaySec: -6, driftX: '-22px', rotateDeg: '-180deg' },
  { id: 3, leftPercent: '32%', size: 18, fill: '#F7C5A8', durationSec: 12, delaySec: -4, driftX: '34px', rotateDeg: '260deg' },
  { id: 4, leftPercent: '48%', size: 14, fill: '#EEB8C6', durationSec: 14, delaySec: -9, driftX: '-28px', rotateDeg: '190deg' },
  { id: 5, leftPercent: '64%', size: 15, fill: '#F4A922', durationSec: 11.5, delaySec: -3, driftX: '26px', rotateDeg: '-240deg' },
  { id: 6, leftPercent: '78%', size: 17, fill: '#F6D6DE', durationSec: 13.5, delaySec: -7, driftX: '-20px', rotateDeg: '220deg' },
  { id: 7, leftPercent: '90%', size: 13, fill: '#F7C5A8', durationSec: 12.5, delaySec: -1, driftX: '-32px', rotateDeg: '-195deg' },
];

/**
 * Lightweight, compositor-only drifting rose & marigold petals.
 * Automatically disabled under `prefers-reduced-motion: reduce` and pauseable via `paused`.
 */
export function PetalDrift({ paused = false, className = '' }: PetalDriftProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 overflow-hidden ${paused ? 'motion-paused' : ''} ${className}`}
    >
      {PETALS.map((petal) => {
        const style = {
          left: petal.leftPercent,
          '--petal-duration': `${petal.durationSec}s`,
          '--petal-delay': `${petal.delaySec}s`,
          '--petal-drift-x': petal.driftX,
          '--petal-rotate': petal.rotateDeg,
        } as CSSProperties;

        return (
          <svg
            key={petal.id}
            viewBox="0 0 24 24"
            width={petal.size}
            height={petal.size}
            style={style}
            className="animate-petal-fall absolute -top-8 opacity-0"
          >
            <path
              d="M12 2C17 6 20 12 16 18C13.5 21.5 9.5 21.5 7 18C3.5 13 6 6 12 2Z"
              fill={petal.fill}
              fillOpacity="0.85"
            />
          </svg>
        );
      })}
    </div>
  );
}
