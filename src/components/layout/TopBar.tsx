import { Globe, Pause, Play, RotateCcw } from 'lucide-react';
import { VRMonogram } from '@/components/ui/VRMonogram';
import { translateDataText, useLanguage } from '@/context/LanguageContext';
import { WEDDING_DATA } from '@/data/wedding';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface TopBarProps {
  isBrideFirst: boolean;
  hasDayOne: boolean;
  hasDayTwo: boolean;
  isMotionPaused: boolean;
  onToggleMotion: () => void;
  onReplayEntrance: () => void;
}

/**
 * Sticky minimalist top header providing the VR monogram mark,
 * quick section links, English/Gujarati toggle, motion control, and entrance replay.
 */
export function TopBar({
  isBrideFirst,
  hasDayOne,
  hasDayTwo,
  isMotionPaused,
  onToggleMotion,
  onReplayEntrance,
}: TopBarProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { lang, toggleLang, tr } = useLanguage();
  const { couple } = WEDDING_DATA;

  const groomName = translateDataText(couple.groom.firstName, lang);
  const brideName = translateDataText(couple.bride.firstName, lang);

  return (
    <header className="sticky top-0 z-40 border-b border-wine-700/10 bg-ivory-100/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2 sm:gap-3 sm:px-6 sm:py-2.5 lg:px-8">
        <a
          href="#hero"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full pr-1 text-wine-950 transition-colors hover:text-wine-700 sm:gap-2.5 sm:pr-2"
        >
          <VRMonogram className="h-8 w-8 shrink-0 rounded-full shadow-sm sm:h-9 sm:w-9" showSealRing={false} />
          <span className="whitespace-nowrap font-display text-base font-semibold tracking-wide sm:text-lg">
            {isBrideFirst ? (
              <>
                {brideName} <span className="text-wine-700">&amp;</span> {groomName}
              </>
            ) : (
              <>
                {groomName} <span className="text-wine-700">&amp;</span> {brideName}
              </>
            )}
          </span>
        </a>

        <nav aria-label="Section navigation" className="hidden items-center gap-1 md:flex">
          <a
            href="#hero"
            className="inline-flex min-h-[44px] items-center rounded-full px-3 py-2 text-xs font-medium text-wine-800 transition-colors hover:bg-blush-50 hover:text-wine-950"
          >
            {tr('Couple', 'દંપતી')}
          </a>
          {hasDayOne && hasDayTwo ? (
            <>
              <a
                href="#day-one"
                className="inline-flex min-h-[44px] items-center rounded-full px-3 py-2 text-xs font-medium text-wine-800 transition-colors hover:bg-blush-50 hover:text-wine-950"
              >
                {tr('Day 1', 'દિવસ ૧')}
              </a>
              <a
                href="#day-two"
                className="inline-flex min-h-[44px] items-center rounded-full px-3 py-2 text-xs font-medium text-wine-800 transition-colors hover:bg-blush-50 hover:text-wine-950"
              >
                {tr('Day 2', 'દિવસ ૨')}
              </a>
            </>
          ) : (
            <a
              href={hasDayOne ? '#day-one' : '#day-two'}
              className="inline-flex min-h-[44px] items-center rounded-full px-3 py-2 text-xs font-medium text-wine-800 transition-colors hover:bg-blush-50 hover:text-wine-950"
            >
              {tr('Celebration', 'પ્રસંગ')}
            </a>
          )}
          <a
            href="#venue"
            className="inline-flex min-h-[44px] items-center rounded-full px-3 py-2 text-xs font-medium text-wine-800 transition-colors hover:bg-blush-50 hover:text-wine-950"
          >
            {tr('Venue', 'સ્થળ')}
          </a>
          <a
            href="#family-rsvp"
            className="inline-flex min-h-[44px] items-center rounded-full px-3 py-2 text-xs font-medium text-wine-800 transition-colors hover:bg-blush-50 hover:text-wine-950"
          >
            {tr('RSVP', 'આમંત્રણ જવાબ')}
          </a>
          <a
            href="#finale"
            className="inline-flex min-h-[44px] items-center rounded-full px-3 py-2 text-xs font-medium text-wine-800 transition-colors hover:bg-blush-50 hover:text-wine-950"
          >
            {tr('Mandap', 'મંડપ')}
          </a>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* English / Gujarati Language Switcher */}
          <button
            type="button"
            onClick={toggleLang}
            aria-label={lang === 'en' ? 'Switch language to Gujarati' : 'Switch language to English'}
            className="inline-flex min-h-[40px] items-center gap-1 rounded-full border border-wine-700/20 bg-ivory-50 px-2.5 py-1.5 text-xs font-semibold text-wine-900 transition-colors hover:bg-blush-50"
          >
            <Globe className="h-3.5 w-3.5 text-wine-700" aria-hidden="true" />
            <span>{lang === 'en' ? 'ગુજ' : 'EN'}</span>
          </button>

          {!prefersReducedMotion ? (
            <button
              type="button"
              onClick={onToggleMotion}
              aria-pressed={isMotionPaused}
              aria-label={isMotionPaused ? 'Resume page animations' : 'Pause page animations'}
              title={isMotionPaused ? 'Resume animations' : 'Pause animations'}
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-full border border-wine-700/15 bg-ivory-50 px-2.5 text-xs font-medium text-wine-800 transition-colors hover:bg-blush-50"
            >
              {isMotionPaused ? (
                <Play className="h-3.5 w-3.5 text-wine-700" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5 text-wine-700" aria-hidden="true" />
              )}
              <span className="sr-only">
                {isMotionPaused ? 'Resume animations' : 'Pause animations'}
              </span>
            </button>
          ) : null}

          <button
            type="button"
            onClick={onReplayEntrance}
            aria-label="Replay floral envelope entrance"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-wine-700/20 bg-ivory-50 px-2.5 py-1.5 text-xs font-medium text-wine-900 transition-colors hover:bg-blush-50 sm:px-3"
          >
            <RotateCcw className="h-3.5 w-3.5 text-wine-700" aria-hidden="true" />
            <span className="hidden sm:inline">{tr('Envelope', 'પરબીડિયું')}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
