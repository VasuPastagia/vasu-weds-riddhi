import type { ReactNode } from 'react';

interface PageShellProps {
  header?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
  inert?: boolean;
}

/**
 * Top-level mobile-first page shell providing an accessible skip link,
 * distinct <header>, <main>, and <footer> landmarks, and `inert` isolation
 * when the entrance envelope overlay is active.
 */
export function PageShell({ header, footer, children, inert = false }: PageShellProps) {
  return (
    <div inert={inert} className="relative flex min-h-dvh flex-col overflow-x-clip">
      <a
        href="#main-heading"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-wine-800 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ivory-50"
      >
        Skip to invitation content
      </a>

      {header}

      <main id="main-content" className="relative z-10 mx-auto w-full flex-1">
        {children}
      </main>

      {footer}
    </div>
  );
}
