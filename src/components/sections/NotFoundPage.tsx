import { ArrowLeft, Sparkles } from 'lucide-react';
import { BotanicalCorner } from '@/components/florals/BotanicalCorner';
import { FloralFrame } from '@/components/ui/FloralFrame';
import { VRMonogram } from '@/components/ui/VRMonogram';
import { WEDDING_DATA } from '@/data/wedding';

interface NotFoundPageProps {
  onReturnHome: () => void;
}

/**
 * Custom 404 Not Found view styled in the wedding invitation's
 * Ivory, Rose Wine, and Marigold palette.
 */
export function NotFoundPage({ onReturnHome }: NotFoundPageProps) {
  const { couple, scheduleMeta } = WEDDING_DATA;

  return (
    <main className="relative flex min-h-dvh items-center justify-center px-4 py-12">
      <FloralFrame variant="arch" className="mx-auto w-full max-w-lg text-center shadow-floating">
        <BotanicalCorner
          position="top-left"
          className="pointer-events-none absolute top-0 left-0 h-24 w-24 opacity-75"
        />
        <BotanicalCorner
          position="top-right"
          className="pointer-events-none absolute top-0 right-0 h-24 w-24 opacity-75"
        />

        <div className="relative z-10 flex flex-col items-center py-4">
          <VRMonogram className="h-16 w-16 rounded-full shadow-md" />

          <p className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-blush-100 px-3.5 py-1 text-xs font-semibold tracking-wider text-wine-800 uppercase">
            <Sparkles className="h-3.5 w-3.5 text-wine-700" aria-hidden="true" />
            404 · Page Not Found
          </p>

          <h1 className="mt-3 font-display text-3xl font-semibold text-wine-950 sm:text-4xl">
            This Garden Path Does Not Exist
          </h1>

          <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-wine-800/85">
            Return to the main wedding invitation for{' '}
            <span className="font-semibold text-wine-950">
              {couple.groom.firstName} &amp; {couple.bride.firstName}
            </span>{' '}
            ({scheduleMeta.displayDates} · {scheduleMeta.city}).
          </p>

          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onReturnHome();
            }}
            className="mt-7 inline-flex min-h-[48px] items-center gap-2 rounded-full border border-marigold-400/75 bg-wine-700 px-6 py-2.5 text-sm font-semibold text-ivory-50 shadow-card transition-colors hover:bg-wine-800"
          >
            <ArrowLeft className="h-4 w-4 text-marigold-300" aria-hidden="true" />
            <span>Back to Wedding Invitation</span>
          </a>
        </div>
      </FloralFrame>
    </main>
  );
}
