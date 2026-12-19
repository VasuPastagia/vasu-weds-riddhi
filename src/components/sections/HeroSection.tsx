import { useEffect, useRef, useState, type RefObject } from 'react';
import { CalendarHeart, CalendarPlus, Flower2, Hand, MapPin, Sparkles } from 'lucide-react';
import { RiddhiCharacter } from '@/components/characters/RiddhiCharacter';
import { VasuCharacter } from '@/components/characters/VasuCharacter';
import { BotanicalCorner } from '@/components/florals/BotanicalCorner';
import { LotusStemDivider } from '@/components/florals/LotusStemDivider';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { VRMonogram } from '@/components/ui/VRMonogram';
import { translateDataText, useLanguage } from '@/context/LanguageContext';
import { WEDDING_DATA } from '@/data/wedding';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { FLORAL_MOTION, gsap, useGSAP } from '@/lib/gsap';
import { getInvitedGuestName } from '@/lib/guestInvite';

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isLive: boolean;
}

function getCountdownParts(targetMs: number): CountdownParts {
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isLive: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    isLive: false,
  };
}

import type { InviteSide } from '@/types/wedding';

function buildGoogleCalendarUrl(
  calendarDates: string,
  displayDates: string,
  side: InviteSide,
): string {
  const coupleHeading = side === 'riddhi' ? 'Riddhi Weds Vasu' : 'Vasu Weds Riddhi';
  const coupleNames =
    side === 'riddhi' ? 'Riddhi Rana & Vasu Pastagia' : 'Vasu Pastagia & Riddhi Rana';
  return (
    'https://calendar.google.com/calendar/render?' +
    new URLSearchParams({
      action: 'TEMPLATE',
      text: `${coupleHeading} — Wedding Celebrations`,
      dates: calendarDates,
      location: 'Surat, Gujarat, India',
      details: `Join us to celebrate the wedding of ${coupleNames} on ${displayDates} in Surat, Gujarat. #VasuWedsRiddhi`,
    }).toString()
  );
}

const HERO_PETALS = [
  { id: 1, left: '14%', color: '#F4A922', size: 15 },
  { id: 2, left: '22%', color: '#F6D6DE', size: 13 },
  { id: 3, left: '31%', color: '#F9CB64', size: 16 },
  { id: 4, left: '40%', color: '#EEB8C6', size: 14 },
  { id: 5, left: '48%', color: '#F4A922', size: 16 },
  { id: 6, left: '56%', color: '#F7C5A8', size: 14 },
  { id: 7, left: '64%', color: '#F6D6DE', size: 15 },
  { id: 8, left: '73%', color: '#F4A922', size: 14 },
  { id: 9, left: '82%', color: '#EEB8C6', size: 16 },
  { id: 10, left: '27%', color: '#DF3B2E', size: 12 },
  { id: 11, left: '69%', color: '#F9CB64', size: 13 },
  { id: 12, left: '51%', color: '#F6D6DE', size: 15 },
] as const;

interface HeroSectionProps {
  headingRef: RefObject<HTMLHeadingElement | null>;
  isMotionPaused: boolean;
  isHeroRevealed: boolean;
  side: InviteSide;
  displayDates: string;
  countdownStartIso: string;
  calendarDates: string;
}

/**
 * Section 2: Hero Section featuring animated Vasu & Riddhi.
 * Pairs each character portrait directly with their name and family lineage
 * inside one unified botanical jharokha garden arch.
 */
export function HeroSection({
  headingRef,
  isMotionPaused,
  isHeroRevealed,
  side,
  displayDates,
  countdownStartIso,
  calendarDates,
}: HeroSectionProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [waveTrigger, setWaveTrigger] = useState(0);
  const [hasWavedBack, setHasWavedBack] = useState(false);
  const targetMs = new Date(countdownStartIso).getTime();
  const [countdown, setCountdown] = useState<CountdownParts>(() => getCountdownParts(targetMs));
  const { lang, tr } = useLanguage();
  const { couple, scheduleMeta } = WEDDING_DATA;
  const isBrideFirst = side === 'riddhi';

  const groomFirst = translateDataText(couple.groom.firstName, lang);
  const brideFirst = translateDataText(couple.bride.firstName, lang);
  const groomParents = translateDataText(couple.groom.parents, lang);
  const brideParents = translateDataText(couple.bride.parents, lang);
  const pairLabel = isBrideFirst ? `${brideFirst} & ${groomFirst}` : `${groomFirst} & ${brideFirst}`;

  const heroScopeRef = useRef<HTMLDivElement>(null);
  const burstRef = useRef<HTMLDivElement>(null);
  const petalLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCountdown(getCountdownParts(targetMs));
    const timer = window.setInterval(() => {
      setCountdown(getCountdownParts(targetMs));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [targetMs]);

  const guestName = getInvitedGuestName();
  const shouldAnimate = !prefersReducedMotion && !isMotionPaused;

  // Staggered hero entrance synchronized with envelope cross-fade (no dead gap)
  useGSAP(
    () => {
      if (!isHeroRevealed || !shouldAnimate) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hero-stagger', {
          y: 18,
          opacity: 0,
          duration: 0.6,
          stagger: 0.07,
          ease: FLORAL_MOTION.easeOut,
          clearProps: 'transform,opacity',
        });
      });

      return () => mm.revert();
    },
    { scope: heroScopeRef, dependencies: [isHeroRevealed, shouldAnimate] },
  );

  // Heart & sparkle burst animation when guest clicks "Wave Back"
  useGSAP(
    () => {
      if (waveTrigger === 0 || !shouldAnimate || !burstRef.current) return;

      const items = burstRef.current.querySelectorAll('.wave-burst-item');
      gsap.fromTo(
        items,
        { y: 12, opacity: 0, scale: 0.5 },
        {
          y: -36,
          opacity: 1,
          scale: 1,
          stagger: 0.08,
          duration: 0.45,
          ease: 'power2.out',
          onComplete: () => {
            gsap.to(items, {
              y: -58,
              opacity: 0,
              duration: 0.45,
              ease: 'power1.in',
            });
          },
        },
      );
    },
    { scope: heroScopeRef, dependencies: [waveTrigger, shouldAnimate] },
  );

  // Continuous ambient flower petal shower over Vasu & Riddhi (no click required)
  useGSAP(
    () => {
      if (!shouldAnimate || !petalLayerRef.current) return;

      const petals = petalLayerRef.current.querySelectorAll('.hero-petal-item');
      petals.forEach((petal, idx) => {
        gsap.fromTo(
          petal,
          { y: -24, x: 0, opacity: 0, scale: 0.75, rotation: 0 },
          {
            y: 250,
            x: idx % 2 === 0 ? 18 : -18,
            opacity: 0.9,
            scale: 1,
            rotation: idx % 2 === 0 ? 220 : -220,
            duration: 3.4 + (idx % 4) * 0.55,
            delay: idx * 0.35,
            repeat: -1,
            ease: 'none',
          },
        );
      });
    },
    { scope: heroScopeRef, dependencies: [shouldAnimate] },
  );

  const handleWaveBack = () => {
    setWaveTrigger((prev) => prev + 1);
    setHasWavedBack(true);
  };

  return (
    <SectionContainer id="hero" ariaLabel="Couple Hero" className="pt-4 pb-3.5 sm:pt-7 sm:pb-5">
      <div ref={heroScopeRef} className="relative mx-auto max-w-4xl">
        {/* Outer Jharokha Floral Garden Sanctuary */}
        <div className="floral-card jharokha-arch relative overflow-hidden border border-wine-700/20 px-4 pt-8 pb-7 shadow-floating sm:px-10 sm:pt-12 sm:pb-10">
          {/* Inner Gold Arch Accent Border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-[inherit] border border-marigold-400/35"
          />

          {/* Seamless Watercolour Garden Aura Behind Couple */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-32 bottom-24 mx-auto max-w-2xl rounded-full bg-[radial-gradient(ellipse_at_center,rgba(246,214,222,0.42)_0%,rgba(253,224,207,0.28)_42%,rgba(220,230,220,0.22)_68%,rgba(255,253,249,0)_100%)] blur-2xl"
          />

          {/* Four-Corner Indian Miniature Botanical Flourishes */}
          <BotanicalCorner
            position="top-left"
            className="pointer-events-none absolute top-0 left-0 h-28 w-28 opacity-85 sm:h-40 sm:w-40"
          />
          <BotanicalCorner
            position="top-right"
            className="pointer-events-none absolute top-0 right-0 h-28 w-28 opacity-85 sm:h-40 sm:w-40"
          />
          <BotanicalCorner
            position="bottom-left"
            className="pointer-events-none absolute bottom-0 left-0 h-24 w-24 opacity-75 sm:h-32 sm:w-32"
          />
          <BotanicalCorner
            position="bottom-right"
            className="pointer-events-none absolute right-0 bottom-0 h-24 w-24 opacity-75 sm:h-32 sm:w-32"
          />

          <div className="relative z-10 flex flex-col items-center text-center">
            {/* Auspicious Ganesh Ji Invocation */}
            <div className="hero-stagger flex flex-col items-center">
              <img
                src="/assets/florals/ganesh-ji.png"
                alt="Auspicious watercolour illustration of Lord Ganesha seated on a lotus"
                width={274}
                height={360}
                decoding="async"
                className="h-24 w-auto object-contain drop-shadow-sm sm:h-28"
              />
              <p className="mt-1.5 text-xs font-semibold tracking-[0.2em] text-marigold-700">
                ॥ श्री गणेशाय नमः ॥
              </p>
            </div>

            {/* Crest Monogram & Invitation Intro */}
            <div className="hero-stagger mt-3">
              <VRMonogram className="h-12 w-12 rounded-full shadow-md sm:h-14 sm:w-14" />
            </div>

            <p className="hero-stagger mt-3 font-script text-3xl text-wine-700 sm:text-4xl">
              {translateDataText(couple.themeTitle, lang)}
            </p>

            <p className="hero-stagger mt-1 text-xs font-semibold tracking-[0.22em] text-sage-600 uppercase">
              {tr('With the Blessings of Our Families', 'અમારા પરિવારોના શુભ આશીર્વાદ સાથે')}
            </p>

            {guestName ? (
              <p className="hero-stagger mt-3 inline-flex items-center gap-2 rounded-full border border-marigold-400/55 bg-blush-100/80 px-4 py-1.5 text-xs font-semibold text-wine-950 sm:text-sm">
                <Sparkles className="h-3.5 w-3.5 text-marigold-500" aria-hidden="true" />
                <span>
                  {tr('Sneh Amantran', 'સસ્નેહ આમંત્રણ')} · {guestName}
                </span>
              </p>
            ) : null}

            {/* Connected Couple Stage: Characters Directly Above Their Paired Names */}
            <div className="hero-stagger relative mt-5 w-full max-w-2xl">
              {/* Floating Blossom & Sparkle Burst Container */}
              <div
                ref={burstRef}
                aria-hidden="true"
                className="pointer-events-none absolute top-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3"
              >
                <Flower2 className="wave-burst-item h-4 w-4 text-blush-400 opacity-0" />
                <Sparkles className="wave-burst-item h-5 w-5 text-marigold-500 opacity-0" />
                <Flower2 className="wave-burst-item h-4 w-4 text-wine-600 opacity-0" />
              </div>

              {/* Floating Petal Shower Layer */}
              <div
                ref={petalLayerRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-20 h-60 overflow-hidden"
              >
                {HERO_PETALS.map((petal) => (
                  <span
                    key={petal.id}
                    className="hero-petal-item absolute top-0 block rounded-tl-full rounded-br-full opacity-0"
                    style={{
                      left: petal.left,
                      width: petal.size,
                      height: petal.size * 0.72,
                      backgroundColor: petal.color,
                    }}
                  />
                ))}
              </div>

              {/* Paired Character Silhouettes Grounded on One Baseline */}
              <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-0 sm:gap-3">
                <div className="flex h-[210px] items-end justify-center sm:h-[320px]">
                  {isBrideFirst ? (
                    <RiddhiCharacter
                      state="waving"
                      paused={isMotionPaused}
                      waveTrigger={waveTrigger}
                      className="h-[185px] -scale-x-100 sm:h-[282px]"
                    />
                  ) : (
                    <VasuCharacter
                      state="waving"
                      paused={isMotionPaused}
                      waveTrigger={waveTrigger}
                      className="h-[210px] sm:h-[320px]"
                    />
                  )}
                </div>

                <div aria-hidden="true" className="flex items-end justify-center">
                  <LotusStemDivider className="h-24 w-8 opacity-90 sm:h-40 sm:w-14" />
                </div>

                <div className="flex h-[210px] items-end justify-center sm:h-[320px]">
                  {isBrideFirst ? (
                    <VasuCharacter
                      state="waving"
                      paused={isMotionPaused}
                      waveTrigger={waveTrigger}
                      className="h-[210px] -scale-x-100 sm:h-[320px]"
                    />
                  ) : (
                    <RiddhiCharacter
                      state="waving"
                      paused={isMotionPaused}
                      waveTrigger={waveTrigger}
                      className="h-[185px] sm:h-[282px]"
                    />
                  )}
                </div>
              </div>

              {/* Shared Botanical Horizon Line Right Under Their Feet */}
              <div
                aria-hidden="true"
                className="mx-auto -mt-0.5 h-px w-11/12 bg-gradient-to-r from-transparent via-sage-400/60 to-transparent"
              />

              {/* Unified H1 Anchored Directly Beneath Each Character */}
              <h1
                id="main-heading"
                ref={headingRef}
                tabIndex={-1}
                className="mt-3 grid grid-cols-[1fr_auto_1fr] items-baseline gap-1 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wine-700 sm:gap-4"
              >
                <span className="font-display text-3xl font-semibold tracking-tight text-wine-950 sm:text-4xl lg:text-[2.75rem]">
                  {isBrideFirst ? brideFirst : groomFirst}
                </span>

                <span className="font-script text-2xl text-marigold-500 sm:text-4xl">&amp;</span>

                <span className="font-display text-3xl font-semibold tracking-tight text-wine-950 sm:text-4xl lg:text-[2.75rem]">
                  {isBrideFirst ? groomFirst : brideFirst}
                </span>
              </h1>

              {/* Parent Blessings Anchored Under Each Respective Name */}
              <div className="mt-1.5 grid grid-cols-[1fr_auto_1fr] items-start gap-1 text-xs leading-snug text-wine-muted sm:gap-4">
                <p>
                  <span className="block text-sage-600">
                    {isBrideFirst ? tr('Daughter of', 'સુપુત્રી') : tr('Son of', 'સુપુત્ર')}
                  </span>
                  {isBrideFirst ? brideParents : groomParents}
                </p>
                <span aria-hidden="true" className="w-4 sm:w-8" />
                <p>
                  <span className="block text-sage-600">
                    {isBrideFirst ? tr('Son of', 'સુપુત્ર') : tr('Daughter of', 'સુપુત્રી')}
                  </span>
                  {isBrideFirst ? groomParents : brideParents}
                </p>
              </div>

              {/* Interactive Couple Action: Wave Back */}
              <div className="mt-6 flex flex-col items-center gap-2">
                <button
                  type="button"
                  onClick={handleWaveBack}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-marigold-400/75 bg-wine-700 px-5 py-2 text-xs font-semibold tracking-wide text-ivory-50 shadow-sm transition-colors hover:bg-wine-800 sm:text-sm"
                >
                  <Hand className="h-4 w-4 text-marigold-300" aria-hidden="true" />
                  <span>
                    {tr('Wave Back to', 'શુભેચ્છા પાઠવો:')} {pairLabel}
                  </span>
                </button>

                <p aria-live="polite" className="min-h-[1rem] text-xs font-medium text-sage-600">
                  {hasWavedBack
                    ? `${pairLabel} ${tr('are delighted to welcome you!', 'આપનું હાર્દિક સ્વાગત કરે છે!')}`
                    : tr('Say hello to the bride and groom', 'વર-વધૂને પ્રેમપૂર્વક સ્વાગત કરો')}
                </p>
              </div>
            </div>

            {/* Live Wedding Countdown + Save the Date */}
            <div className="hero-stagger mt-5 flex flex-col items-center gap-3">
              {countdown.isLive ? (
                <p className="rounded-full bg-marigold-100 px-4 py-1.5 text-xs font-semibold tracking-wider text-wine-900 uppercase">
                  {tr('Celebrations Have Begun!', 'શુભ પ્રસંગોની શરૂઆત થઈ ગઈ છે!')}
                </p>
              ) : (
                <div
                  aria-label="Countdown to celebration"
                  className="grid w-full max-w-xs grid-cols-4 gap-1.5 sm:max-w-sm sm:gap-3"
                >
                  {[
                    { label: tr('Days', 'દિવસ'), value: countdown.days },
                    { label: tr('Hours', 'કલાક'), value: countdown.hours },
                    { label: tr('Mins', 'મિનિટ'), value: countdown.minutes },
                    { label: tr('Secs', 'સેકન્ડ'), value: countdown.seconds },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className="flex min-w-0 flex-col items-center rounded-xl border border-wine-700/15 bg-ivory-50/90 px-1.5 py-2 shadow-sm sm:px-3"
                    >
                      <span className="font-display text-lg font-semibold tabular-nums text-wine-950 sm:text-2xl">
                        {String(unit.value).padStart(2, '0')}
                      </span>
                      <span className="text-[11px] font-semibold tracking-wider text-sage-600 uppercase sm:text-xs">
                        {unit.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <a
                href={buildGoogleCalendarUrl(calendarDates, displayDates, side)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-sage-400/50 bg-ivory-50 px-4 py-1.5 text-xs font-semibold text-wine-900 transition-colors hover:bg-sage-100/70"
              >
                <CalendarPlus className="h-3.5 w-3.5 text-sage-600" aria-hidden="true" />
                <span>{tr('Save the Date', 'તારીખ સાચવો')}</span>
              </a>
            </div>

            {/* Wedding Dates, Location & Hashtag Pills */}
            <div className="hero-stagger mt-5 flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-wine-900 sm:mt-6 sm:gap-3 sm:text-sm">
              <span className="inline-flex items-center gap-2 rounded-full bg-blush-100 px-3.5 py-1.5 sm:px-4 sm:py-2">
                <CalendarHeart className="h-4 w-4 text-wine-700" aria-hidden="true" />
                {translateDataText(displayDates, lang)}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-sage-100 px-3.5 py-1.5 text-sage-600 sm:px-4 sm:py-2">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {translateDataText(scheduleMeta.fullLocation, lang)}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-marigold-100 px-3.5 py-1.5 text-wine-900 sm:px-4 sm:py-2">
                <Sparkles className="h-3.5 w-3.5 text-marigold-500" aria-hidden="true" />
                {couple.hashtag}
              </span>
            </div>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
