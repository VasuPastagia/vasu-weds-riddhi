import type { ReactNode } from 'react';

interface FloralFrameProps {
  children: ReactNode;
  variant?: 'card' | 'arch';
  className?: string;
}

/**
 * Reusable Indian-miniature inspired framing primitive (`card` or `jharokha arch`).
 * Botanical SVG corner motifs and watercolour overlays will attach here per section.
 */
export function FloralFrame({
  children,
  variant = 'card',
  className = '',
}: FloralFrameProps) {
  const shapeClass = variant === 'arch' ? 'jharokha-arch' : 'rounded-3xl';

  return (
    <div
      className={`floral-card relative overflow-hidden border border-wine-700/15 p-6 sm:p-8 ${shapeClass} ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 rounded-[inherit] border border-marigold-400/25"
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
