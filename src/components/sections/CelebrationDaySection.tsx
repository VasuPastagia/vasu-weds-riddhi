import { useRef, useState } from 'react';
import { CalendarHeart, Clock, ExternalLink, MapPin, Shirt, Sparkles } from 'lucide-react';
import { RiddhiCharacter } from '@/components/characters/RiddhiCharacter';
import { VasuCharacter } from '@/components/characters/VasuCharacter';
import { BotanicalCorner } from '@/components/florals/BotanicalCorner';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { AttireMannequins } from '@/components/ui/AttireMannequins';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { FLORAL_MOTION, gsap, useGSAP } from '@/lib/gsap';
import type { CharacterAnimationState } from '@/types/character';
import type { CeremonyEvent, DressCodeSwatch } from '@/types/wedding';

interface CelebrationDaySectionProps {
  sectionId: 'day-one' | 'day-two';
  dayNumber: 1 | 2;
  dateDisplay: string;
  dayOfWeek: string;
  city: string;
  characterState: Extract<CharacterAnimationState, 'walkingTogether' | 'dancing'>;
  events: readonly CeremonyEvent[];
  theme: 'garden' | 'festive';
  isMotionPaused: boolean;
}

const THEME_STYLES = {
  garden: {
    badgeBg: 'bg-sage-100 text-sage-600',
    auraGradient:
      'bg-[radial-gradient(ellipse_at_center,rgba(200,182,226,0.36)_0%,rgba(246,214,222,0.28)_48%,rgba(255,253,249,0)_100%)]',
    accentBorder: 'border-sage-400/30',
    timelineDot: 'bg-marigold-400 ring-marigold-200',
    cardAccent: 'border-sage-300/45 bg-ivory-50/90',
    subtitle: 'Day One · 15 February 2027',
    caption: 'Walking into Day 1 together',
  },
  festive: {
    badgeBg: 'bg-blush-100 text-wine-800',
    auraGradient:
      'bg-[radial-gradient(ellipse_at_center,rgba(247,197,168,0.44)_0%,rgba(252,227,166,0.28)_48%,rgba(255,253,249,0)_100%)]',
    accentBorder: 'border-wine-700/20',
    timelineDot: 'bg-wine-700 ring-blush-200',
    cardAccent: 'border-blush-300/50 bg-ivory-50/90',
    subtitle: 'Day Two · 16 February 2027',
    caption: 'Dancing through Day 2 celebrations',
  },
} as const;

interface SwatchSelectorRowProps {
  label: string;
  options: readonly DressCodeSwatch[];
  selectedIndex: number;
  onSelect: (index: number) => void;
}

function SwatchSelectorRow({ label, options, selectedIndex, onSelect }: SwatchSelectorRowProps) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="min-w-[46px] text-[10px] font-semibold tracking-wide text-wine-800/75 uppercase">
        {label}:
      </span>
      {options.map((swatch, idx) => {
        const isActive = idx === selectedIndex;
        return (
          <button
            key={swatch.name}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelect(idx)}
            className={`inline-flex min-h-[28px] items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
              isActive
                ? 'bg-wine-700 text-ivory-50 shadow-sm'
                : 'border border-wine-700/15 bg-ivory-50 text-wine-900 hover:bg-blush-50'
            }`}
          >
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 shrink-0 rounded-full border border-wine-950/20"
              style={{ backgroundColor: swatch.hex }}
            />
            <span>{swatch.name}</span>
          </button>
        );
      })}
    </div>
  );
}

interface CeremonyCardProps {
  event: CeremonyEvent;
  cardAccent: string;
  timelineDot: string;
}

function CeremonyCard({ event, cardAccent, timelineDot }: CeremonyCardProps) {
  const [gentsIdx, setGentsIdx] = useState(event.defaultGentlemanIndex ?? 0);
  const [ladiesIdx, setLadiesIdx] = useState(event.defaultLadyIndex ?? 0);

  const selectedGent = event.gentlemanOptions[gentsIdx] ?? event.gentlemanOptions[0];
  const selectedLady = event.ladyOptions[ladiesIdx] ?? event.ladyOptions[0];

  return (
    <li className={`day-reveal relative rounded-2xl border p-3.5 shadow-sm sm:p-5 ${cardAccent}`}>
      <span
        aria-hidden="true"
        className={`absolute -left-[23px] top-6 h-3 w-3 rounded-full ring-4 sm:-left-[27px] ${timelineDot}`}
      />

      <div className="flex flex-wrap items-start justify-between gap-2">
        <h3 className="font-display text-xl font-semibold text-wine-950 sm:text-2xl">
          {event.name}
        </h3>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-marigold-100 px-3 py-1 text-xs font-semibold text-wine-900">
          <Clock className="h-3.5 w-3.5 text-marigold-500" aria-hidden="true" />
          {event.timeLabel}
        </span>
      </div>

      {event.description ? (
        <p className="mt-1.5 text-xs italic text-wine-800/85 sm:text-sm">{event.description}</p>
      ) : null}

      {/* Venue & Google Maps Link */}
      <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-wine-800 sm:text-sm">
        <a
          href={event.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-medium text-sage-600 underline-offset-4 hover:text-wine-700 hover:underline"
        >
          <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{event.venueName}</span>
          <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
        </a>
      </div>

      {/* Interactive Dress Code Showcase with Faceless Mannequins */}
      <div className="mt-3.5 flex flex-col gap-4 rounded-xl bg-ivory-100/85 p-3.5 ring-1 ring-wine-700/10 sm:flex-row sm:items-center">
        <div className="flex shrink-0 flex-col items-center">
          <AttireMannequins
            look={event.attireLook}
            gentlemanColor={selectedGent?.hex ?? '#F4A922'}
            gentlemanAccent={selectedGent?.accentHex}
            ladyColor={selectedLady?.hex ?? '#F6D6DE'}
            ladyAccent={selectedLady?.accentHex}
            className="h-28 w-auto sm:h-32"
          />
          <p className="mt-0.5 text-[10px] font-medium text-wine-700/75">
            Tap colours below to preview
          </p>
        </div>

        <div className="min-w-0 flex-1 space-y-2.5 text-left">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-wine-900">
            <Shirt className="h-3.5 w-3.5 shrink-0 text-wine-700" aria-hidden="true" />
            <span>Dress Code: {event.dressCodeSummary}</span>
          </p>

          {event.gentlemenAttire || event.ladiesAttire ? (
            <dl className="space-y-1 text-xs leading-relaxed text-wine-800/90">
              {event.gentlemenAttire ? (
                <div>
                  <dt className="inline font-semibold text-wine-900">Gentlemen: </dt>
                  <dd className="inline">{event.gentlemenAttire}</dd>
                </div>
              ) : null}
              {event.ladiesAttire ? (
                <div>
                  <dt className="inline font-semibold text-wine-900">Ladies: </dt>
                  <dd className="inline">{event.ladiesAttire}</dd>
                </div>
              ) : null}
            </dl>
          ) : (
            <p className="text-xs text-wine-800/80">
              Tap the colour swatches below to preview traditional Indian attire combinations.
            </p>
          )}

          {/* Interactive Gentlemen & Ladies Colour Selectors */}
          <div className="space-y-1.5 pt-1">
            <SwatchSelectorRow
              label="Gents"
              options={event.gentlemanOptions}
              selectedIndex={gentsIdx}
              onSelect={setGentsIdx}
            />
            <SwatchSelectorRow
              label="Ladies"
              options={event.ladyOptions}
              selectedIndex={ladiesIdx}
              onSelect={setLadiesIdx}
            />
          </div>
        </div>
      </div>
    </li>
  );
}

/**
 * Reusable Wedding Celebration Day Section (used for Section 3 — Day 1
 * and Section 4 — Day 2) featuring Vasu & Riddhi in custom day-specific poses
 * alongside each ceremony's timing, venue link, and interactive dress-code mannequins.
 */
export function CelebrationDaySection({
  sectionId,
  dayNumber,
  dateDisplay,
  dayOfWeek,
  city,
  characterState,
  events,
  theme,
  isMotionPaused,
}: CelebrationDaySectionProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const scopeRef = useRef<HTMLDivElement>(null);
  const styles = THEME_STYLES[theme];
  const shouldAnimate = !prefersReducedMotion && !isMotionPaused;

  useGSAP(
    () => {
      if (!shouldAnimate) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.day-reveal', {
          y: 26,
          opacity: 0,
          duration: 0.75,
          stagger: 0.12,
          ease: FLORAL_MOTION.easeOut,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: scopeRef.current,
            start: 'top 78%',
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: scopeRef, dependencies: [shouldAnimate] },
  );

  return (
    <SectionContainer
      id={sectionId}
      ariaLabel={`Wedding Celebrations Day ${dayNumber} — ${dateDisplay}`}
    >
      <div
        ref={scopeRef}
        className={`floral-card relative overflow-hidden border px-4 py-7 sm:px-9 sm:py-10 ${styles.accentBorder}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-[inherit] border border-marigold-400/25"
        />

        <BotanicalCorner
          position={dayNumber === 1 ? 'top-left' : 'top-right'}
          className={`pointer-events-none absolute top-0 h-28 w-28 opacity-75 sm:h-36 sm:w-36 ${
            dayNumber === 1 ? 'left-0' : 'right-0'
          }`}
        />

        <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Couple Pose Column (Alternates Side on Desktop for Visual Rhythm) */}
          <div
            className={`day-reveal relative flex flex-col items-center lg:col-span-5 ${
              dayNumber === 2 ? 'lg:order-2' : ''
            }`}
          >
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-4 rounded-full blur-2xl ${styles.auraGradient}`}
            />

            <div className="relative flex items-end justify-center pt-2">
              <div className="flex h-[205px] items-end justify-center sm:h-[260px]">
                <VasuCharacter
                  state={characterState}
                  paused={isMotionPaused}
                  className="h-[205px] sm:h-[260px]"
                />
              </div>
              <div className="-ml-4 flex h-[205px] items-end justify-center sm:-ml-2 sm:h-[260px]">
                <RiddhiCharacter
                  state={characterState}
                  paused={isMotionPaused}
                  className="h-[180px] sm:h-[228px]"
                />
              </div>
            </div>

            <div
              aria-hidden="true"
              className="mx-auto -mt-0.5 h-px w-4/5 bg-gradient-to-r from-transparent via-sage-400/55 to-transparent"
            />
            <p className="mt-2.5 text-center font-script text-2xl text-wine-700">
              {styles.caption}
            </p>
          </div>

          {/* Schedule & Inline Dress Code Mannequin Column */}
          <div className={`lg:col-span-7 ${dayNumber === 2 ? 'lg:order-1' : ''}`}>
            <div className="day-reveal">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold tracking-wider uppercase ${styles.badgeBg}`}
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {styles.subtitle}
              </span>

              <h2 className="mt-3 font-display text-3xl font-semibold text-wine-950 sm:text-4xl">
                Day {dayNumber} · {dateDisplay}
              </h2>

              <div className="mt-2.5 flex flex-wrap items-center gap-3 text-xs font-medium text-wine-800/85 sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarHeart className="h-4 w-4 text-wine-700" aria-hidden="true" />
                  {dayOfWeek}
                </span>
                <span aria-hidden="true" className="text-marigold-500">
                  •
                </span>
                <span className="inline-flex items-center gap-1.5 text-sage-600">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  {city}
                </span>
              </div>
            </div>

            <ol className="mt-5 space-y-3.5 border-l-2 border-marigold-400/45 pl-4 sm:mt-6 sm:space-y-4 sm:pl-5">
              {events.map((event) => (
                <CeremonyCard
                  key={event.id}
                  event={event}
                  cardAccent={styles.cardAccent}
                  timelineDot={styles.timelineDot}
                />
              ))}
            </ol>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
