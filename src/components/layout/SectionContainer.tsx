import type { ReactNode } from 'react';
import type { SectionId } from '@/types/wedding';

interface SectionContainerProps {
  id: SectionId;
  ariaLabel: string;
  children: ReactNode;
  className?: string;
}

/**
 * Reusable responsive section container with compact mobile-first spacing,
 * sticky-header scroll margin, and semantic landmark attributes.
 */
export function SectionContainer({
  id,
  ariaLabel,
  children,
  className = '',
}: SectionContainerProps) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={`relative mx-auto w-full max-w-6xl scroll-mt-16 px-3.5 py-3.5 sm:scroll-mt-20 sm:px-6 sm:py-5 lg:px-8 ${className}`}
    >
      {children}
    </section>
  );
}
