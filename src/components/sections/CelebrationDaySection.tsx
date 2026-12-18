import { useRef, useState } from 'react';
import {
  CalendarHeart,
  Clock,
  ExternalLink,
  MapPin,
  Shirt,
  Sparkles,
} from 'lucide-react';
import { RiddhiCharacter } from '@/components/characters/RiddhiCharacter';
import { VasuCharacter } from '@/components/characters/VasuCharacter';
import { BotanicalCorner } from '@/components/florals/BotanicalCorner';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { AttireMannequins } from '@/components/ui/AttireMannequins';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { FLORAL_MOTION, gsap, useGSAP } from '@/lib/gsap';
import type { CharacterAnimationState } from '@/types/character';
import type { CeremonyEvent } from '@/types/wedding';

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
    cardAccent: 'border-sage-300/45 bg-ivory-50/95',
    highlightBadge: 'bg-sage-100/95 text-sage-700 border-sage-400/30',
    subtitle: 'Day One · 15 February 2027',
    caption: 'Walking into Day 1 together',
  },
  festive: {
    badgeBg: 'bg-blush-100 text-wine-800',
    auraGradient:
      'bg-[radial-gradient(ellipse_at_center,rgba(247,197,168,0.44)_0%,rgba(252,227,166,0.28)_48%,rgba(255,253,249,0)_100%)]',
    accentBorder: 'border-wine-700/20',
    cardAccent: 'border-blush-300/50 bg-ivory-50/95',
    highlightBadge: 'bg-blush-100/95 text-wine-800 border-blush-300/50',
    subtitle: 'Day Two · 16 February 2027',
    caption: 'Dancing through Day 2 celebrations',
  },
} as const;

interface CeremonyCardProps {
  event: CeremonyEvent;
  index: number;
  totalCount: number;
  cardAccent: string;
  highlightBadge: string;
}

function CeremonyCard({
  event,
  index,
  totalCount,
  cardAccent,
  highlightBadge,
}: CeremonyCardProps) {
  const [isActiveMoment, setIsActiveMoment] = useState(false);
  const defaultGent = event.gentlemanOptions[event.defaultGentlemanIndex ?? 0] ?? event.gentlemanOptions[0];
  const defaultLady = event.ladyOptions[event.defaultLadyIndex ?? 0] ?? event.ladyOptions[0];

  const cardWidthClass =
    totalCount === 1 ? 'w-full max-w-[420px] mx-auto' : 'w-full';

  const isPetalCeremony =
    event.id === 'phoolon-ki-haldi' || event.id === 'vargodo-varmala-hast-melap';
  const isSangeet = event.id === 'mocktail-reception-sangeet';

  return (
    <li
      data-card-index={index}
      onMouseEnter={() => setIsActiveMoment(true)}
      onMouseLeave={() => setIsActiveMoment(false)}
      onClick={() => setIsActiveMoment((prev) => !prev)}
      className={`day-reveal group flex flex-col overflow-hidden rounded-2xl border shadow-soft transition-shadow hover:shadow-card ${cardAccent} ${cardWidthClass}`}
    >
      {/* Unique Ceremony Watercolour Illustration + Interactive Micro-Moment */}
      <div className="relative overflow-hidden bg-ivory-100">
        <img
          src={event.illustrationSrc}
          alt={event.illustrationAlt}
          width={800}
          height={600}
          loading="lazy"
          decoding="async"
          className="aspect-[16/10] w-full object-cover object-[50%_35%] transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-ivory-50/95 via-ivory-50/35 to-transparent"
        />

        {/* Ceremony-specific interactive micro-moment overlay */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
            isActiveMoment ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {isPetalCeremony ? (
            <>
              <span className="animate-bounce absolute top-6 left-[18%] h-3 w-4 rounded-tl-full rounded-br-full bg-marigold-400/85" />
              <span className="animate-pulse absolute top-10 left-[44%] h-2.5 w-3.5 rounded-tl-full rounded-br-full bg-blush-300/90" />
              <span className="animate-bounce absolute top-7 right-[22%] h-3 w-4 rounded-tl-full rounded-br-full bg-marigold-500/80" />
              <span className="animate-pulse absolute bottom-10 left-[30%] h-2.5 w-3.5 rounded-tl-full rounded-br-full bg-rose-400/80" />
            </>
          ) : isSangeet ? (
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(249,203,100,0.28),transparent_42%),radial-gradient(circle_at_72%_30%,rgba(246,214,222,0.28),transparent_42%)]" />
          ) : (
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_68%,rgba(244,169,34,0.26),transparent_55%)]" />
          )}
        </div>

        {/* Subtle Feature Tag */}
        <div className="absolute top-3 left-3">
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold shadow-sm backdrop-blur-[2px] ${highlightBadge}`}
          >
            <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>{event.highlightTag}</span>
          </span>
        </div>
      </div>

      {/* Ceremony Details Body */}
      <div className="flex flex-1 flex-col justify-between gap-3.5 p-4 sm:p-5">
        <div className="space-y-2.5">
          <div>
            <h3 className="font-display text-2xl font-semibold leading-snug text-wine-950">
              {event.name}
            </h3>
            {event.description ? (
              <p className="mt-0.5 text-xs font-medium italic text-wine-muted sm:text-sm">
                {event.description}
              </p>
            ) : null}
          </div>

          {/* Clear, High-Contrast Timing & Venue Row */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-marigold-400/60 bg-marigold-100 px-3 py-1 text-xs font-bold tracking-wide tabular-nums text-wine-950">
              <Clock className="h-3.5 w-3.5 text-wine-700" aria-hidden="true" />
              <span>{event.timeLabel}</span>
            </span>

            <a
              href={event.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[34px] items-center gap-1.5 text-xs font-medium text-sage-600 underline-offset-4 hover:text-wine-700 hover:underline sm:text-sm"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{event.venueName}</span>
              <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Clean Dress Code Showcase: Character Preview + Value */}
        <div className="flex items-center gap-4 rounded-xl border border-wine-700/10 bg-ivory-100/90 p-3.5">
          <AttireMannequins
            look={event.attireLook}
            gentlemanColor={defaultGent?.hex ?? '#F4A922'}
            gentlemanAccent={defaultGent?.accentHex}
            ladyColor={defaultLady?.hex ?? '#F6D6DE'}
            ladyAccent={defaultLady?.accentHex}
            className="h-24 w-auto shrink-0 sm:h-28"
          />

          <div className="min-w-0 flex-1 text-left">
            <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-sage-600 uppercase">
              <Shirt className="h-3.5 w-3.5 shrink-0 text-wine-700" aria-hidden="true" />
              <span>Dress Code</span>
            </p>
            <p className="mt-1 text-sm font-semibold leading-snug text-wine-950">
              {event.dressCodeSummary}
            </p>
          </div>
        </div>
      </div>
    </li>
  );
}

/**
 * Reusable Wedding Celebration Day Section (used for Section 3 — Day 1
 * and Section 4 — Day 2) featuring Vasu & Riddhi in custom day-specific poses
 * and a horizontal-scrolling showcase of function cards with bespoke ritual illustrations.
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
  const hasMultiple = events.length > 1;

  useGSAP(
    () => {
      if (!shouldAnimate) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.day-reveal', {
          y: 22,
          opacity: 0.25,
          duration: 0.7,
          stagger: 0.1,
          ease: FLORAL_MOTION.easeOut,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: scopeRef.current,
            start: 'top 92%',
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
        className={`floral-card relative overflow-hidden border px-4 py-7 sm:px-8 sm:py-10 ${styles.accentBorder}`}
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

        {/* Day Header + Couple Pose Banner */}
        <div className="relative z-10 grid grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-8">
          <div
            className={`day-reveal text-center lg:col-span-7 lg:text-left ${
              dayNumber === 2 ? 'lg:order-2' : ''
            }`}
          >
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold tracking-wider uppercase ${styles.badgeBg}`}
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {styles.subtitle}
            </span>

            <h2 className="mt-3 font-display text-3xl font-semibold text-wine-950 sm:text-4xl">
              Day {dayNumber} · {dateDisplay}
            </h2>

            <div className="mt-2.5 flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-wine-800/85 sm:text-sm lg:justify-start">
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

          {/* Couple Pose Column */}
          <div
            className={`day-reveal relative flex flex-col items-center lg:col-span-5 ${
              dayNumber === 2 ? 'lg:order-1' : ''
            }`}
          >
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-4 rounded-full blur-2xl ${styles.auraGradient}`}
            />

            <div className="relative flex items-end justify-center pt-1">
              <div className="flex h-[175px] items-end justify-center sm:h-[215px]">
                <VasuCharacter
                  state={characterState}
                  paused={isMotionPaused}
                  className="h-[175px] sm:h-[215px]"
                />
              </div>
              <div className="-ml-4 flex h-[175px] items-end justify-center sm:-ml-2 sm:h-[215px]">
                <RiddhiCharacter
                  state={characterState}
                  paused={isMotionPaused}
                  className="h-[155px] sm:h-[190px]"
                />
              </div>
            </div>

            <div
              aria-hidden="true"
              className="mx-auto -mt-0.5 h-px w-4/5 bg-gradient-to-r from-transparent via-sage-400/55 to-transparent"
            />
            <p className="mt-2 text-center font-script text-2xl text-wine-700">{styles.caption}</p>
          </div>
        </div>

        {/* Vertical Function Cards Layout */}
        <div className="relative z-10 mt-6">
          <ol
            aria-label={`Day ${dayNumber} Wedding Functions`}
            className={
              hasMultiple
                ? 'grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3'
                : 'flex justify-center'
            }
          >
            {events.map((event, index) => (
              <CeremonyCard
                key={event.id}
                event={event}
                index={index}
                totalCount={events.length}
                cardAccent={styles.cardAccent}
                highlightBadge={styles.highlightBadge}
              />
            ))}
          </ol>
        </div>
      </div>
    </SectionContainer>
  );
}
