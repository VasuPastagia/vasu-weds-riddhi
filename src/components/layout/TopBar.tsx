import { Pause, Play, RotateCcw } from 'lucide-react';
import { VRMonogram } from '@/components/ui/VRMonogram';
import { WEDDING_DATA } from '@/data/wedding';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface TopBarProps {
  isMotionPaused: boolean;
  onToggleMotion: () => void;
  onReplayEntrance: () => void;
}

/**
 * Sticky minimalist top header providing the VR monogram mark,
 * quick section links, accessible motion pause/play control, and entrance replay.
 */
export function TopBar({
  isMotionPaused,
  onToggleMotion,
  onReplayEntrance,
}: TopBarProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { couple } = WEDDING_DATA;

  return (
    <header className="sticky top-0 z-40 border-b border-wine-700/10 bg-ivory-100/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2 sm:gap-3 sm:px-6 sm:py-2.5 lg:px-8">
        <a
          href="#hero"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full pr-1 text-wine-950 transition-colors hover:text-wine-700 sm:gap-2.5 sm:pr-2"
        >
          <VRMonogram className="h-8 w-8 shrink-0 rounded-full shadow-sm sm:h-9 sm:w-9" showSealRing={false} />
          <span className="whitespace-nowrap font-display text-base font-semibold tracking-wide sm:text-lg">
            {couple.groom.firstName} <span className="text-wine-700">&amp;</span>{' '}
            {couple.bride.firstName}
          </span>
        </a>

        <nav aria-label="Section navigation" className="hidden items-center gap-1 md:flex">
          <a
            href="#hero"
            className="inline-flex min-h-[44px] items-center rounded-full px-3 py-2 text-xs font-medium text-wine-800 transition-colors hover:bg-blush-50 hover:text-wine-950"
          >
            Couple
          </a>
          <a
            href="#day-one"
            className="inline-flex min-h-[44px] items-center rounded-full px-3 py-2 text-xs font-medium text-wine-800 transition-colors hover:bg-blush-50 hover:text-wine-950"
          >
            Day 1
          </a>
          <a
            href="#day-two"
            className="inline-flex min-h-[44px] items-center rounded-full px-3 py-2 text-xs font-medium text-wine-800 transition-colors hover:bg-blush-50 hover:text-wine-950"
          >
            Day 2
          </a>
          <a
            href="#venue"
            className="inline-flex min-h-[44px] items-center rounded-full px-3 py-2 text-xs font-medium text-wine-800 transition-colors hover:bg-blush-50 hover:text-wine-950"
          >
            Venue
          </a>
          <a
            href="#family-rsvp"
            className="inline-flex min-h-[44px] items-center rounded-full px-3 py-2 text-xs font-medium text-wine-800 transition-colors hover:bg-blush-50 hover:text-wine-950"
          >
            RSVP
          </a>
          <a
            href="#finale"
            className="inline-flex min-h-[44px] items-center rounded-full px-3 py-2 text-xs font-medium text-wine-800 transition-colors hover:bg-blush-50 hover:text-wine-950"
          >
            Mandap
          </a>
        </nav>

        <div className="flex items-center gap-2">
          {!prefersReducedMotion ? (
            <button
              type="button"
              onClick={onToggleMotion}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-full border border-wine-700/20 bg-ivory-50 px-3 py-2 text-xs font-medium text-wine-900 transition-colors hover:bg-blush-50"
            >
              {isMotionPaused ? (
                <>
                  <Play className="h-3.5 w-3.5 text-wine-700" aria-hidden="true" />
                  <span className="hidden sm:inline">Play motion</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5 text-wine-700" aria-hidden="true" />
                  <span className="hidden sm:inline">Pause motion</span>
                </>
              )}
              <span className="sr-only sm:hidden">
                {isMotionPaused ? 'Play motion' : 'Pause motion'}
              </span>
            </button>
          ) : null}

          <button
            type="button"
            onClick={onReplayEntrance}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-wine-700/20 bg-ivory-50 px-3 py-2 text-xs font-medium text-wine-800 transition-colors hover:bg-blush-50 sm:px-3.5"
          >
            <RotateCcw className="h-3.5 w-3.5 text-wine-700" aria-hidden="true" />
            <span className="sm:hidden">Envelope</span>
            <span className="hidden sm:inline">Replay Envelope</span>
          </button>
        </div>
      </div>
    </header>
  );
}
