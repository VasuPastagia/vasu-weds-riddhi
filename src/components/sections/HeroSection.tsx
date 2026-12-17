import { useRef, useState, type RefObject } from 'react';
import { CalendarHeart, Flower2, Hand, MapPin, Sparkles } from 'lucide-react';
import { RiddhiCharacter } from '@/components/characters/RiddhiCharacter';
import { VasuCharacter } from '@/components/characters/VasuCharacter';
import { BotanicalCorner } from '@/components/florals/BotanicalCorner';
import { LotusStemDivider } from '@/components/florals/LotusStemDivider';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { VRMonogram } from '@/components/ui/VRMonogram';
import { WEDDING_DATA } from '@/data/wedding';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { FLORAL_MOTION, gsap, useGSAP } from '@/lib/gsap';

interface HeroSectionProps {
  headingRef: RefObject<HTMLHeadingElement | null>;
  isMotionPaused: boolean;
  isEntranceOpen: boolean;
}

/**
 * Section 2: Hero Section featuring animated Vasu & Riddhi.
 * Pairs each character portrait directly with their name and family lineage
 * inside one unified botanical jharokha garden arch.
 */
export function HeroSection({
  headingRef,
  isMotionPaused,
  isEntranceOpen,
}: HeroSectionProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [waveTrigger, setWaveTrigger] = useState(0);
  const [hasWavedBack, setHasWavedBack] = useState(false);

  const heroScopeRef = useRef<HTMLDivElement>(null);
  const burstRef = useRef<HTMLDivElement>(null);

  const { couple, scheduleMeta } = WEDDING_DATA;
  const shouldAnimate = !prefersReducedMotion && !isMotionPaused;

  // Staggered hero entrance after envelope opens
  useGSAP(
    () => {
      if (isEntranceOpen || !shouldAnimate) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hero-stagger', {
          y: 22,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: FLORAL_MOTION.easeOut,
          clearProps: 'transform',
        });
      });

      return () => mm.revert();
    },
    { scope: heroScopeRef, dependencies: [isEntranceOpen, shouldAnimate] },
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
              {couple.themeTitle}
            </p>

            <p className="hero-stagger mt-1 text-xs font-semibold tracking-[0.22em] text-sage-600 uppercase">
              With the Blessings of Our Families
            </p>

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

              {/* Paired Character Silhouettes Grounded on One Baseline */}
              <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-0 sm:gap-3">
                <div className="flex h-[210px] items-end justify-center sm:h-[320px]">
                  <VasuCharacter
                    state="waving"
                    paused={isMotionPaused}
                    waveTrigger={waveTrigger}
                    className="h-[210px] sm:h-[320px]"
                  />
                </div>

                <div aria-hidden="true" className="flex items-end justify-center">
                  <LotusStemDivider className="h-24 w-8 opacity-90 sm:h-40 sm:w-14" />
                </div>

                <div className="flex h-[210px] items-end justify-center sm:h-[320px]">
                  <RiddhiCharacter
                    state="waving"
                    paused={isMotionPaused}
                    waveTrigger={waveTrigger}
                    className="h-[185px] sm:h-[282px]"
                  />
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
                <span className="font-display text-2xl font-semibold tracking-tight text-wine-950 sm:text-4xl lg:text-[2.75rem]">
                  {couple.groom.firstName}{' '}
                  <span className="block text-lg font-medium text-wine-800 sm:inline sm:text-3xl lg:text-4xl">
                    Pastagia
                  </span>
                </span>

                <span className="font-script text-2xl text-marigold-500 sm:text-4xl">&amp;</span>

                <span className="font-display text-2xl font-semibold tracking-tight text-wine-950 sm:text-4xl lg:text-[2.75rem]">
                  {couple.bride.firstName}{' '}
                  <span className="block text-lg font-medium text-wine-800 sm:inline sm:text-3xl lg:text-4xl">
                    Rana
                  </span>
                </span>
              </h1>

              {/* Parent Blessings Anchored Under Each Respective Name */}
              <div className="mt-1.5 grid grid-cols-[1fr_auto_1fr] items-start gap-1 text-xs leading-snug text-wine-muted sm:gap-4">
                <p>
                  <span className="block text-sage-600">Son of</span>
                  {couple.groom.parents}
                </p>
                <span aria-hidden="true" className="w-4 sm:w-8" />
                <p>
                  <span className="block text-sage-600">Daughter of</span>
                  {couple.bride.parents}
                </p>
              </div>

              {/* Interactive Wave-Back Action */}
              <div className="mt-6 flex flex-col items-center gap-2">
                <button
                  type="button"
                  onClick={handleWaveBack}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-marigold-400/75 bg-wine-700 px-5 py-2 text-xs font-semibold tracking-wide text-ivory-50 shadow-sm transition-colors hover:bg-wine-800 sm:text-sm"
                >
                  <Hand className="h-4 w-4 text-marigold-300" aria-hidden="true" />
                  <span>Wave Back to Vasu &amp; Riddhi</span>
                </button>
                <p aria-live="polite" className="min-h-[1rem] text-xs font-medium text-sage-600">
                  {hasWavedBack
                    ? 'Vasu & Riddhi are delighted to welcome you!'
                    : 'Say hello to the bride and groom'}
                </p>
              </div>
            </div>

            {/* Wedding Dates, Location & Hashtag Pills */}
            <div className="hero-stagger mt-5 flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-wine-900 sm:mt-6 sm:gap-3 sm:text-sm">
              <span className="inline-flex items-center gap-2 rounded-full bg-blush-100 px-3.5 py-1.5 sm:px-4 sm:py-2">
                <CalendarHeart className="h-4 w-4 text-wine-700" aria-hidden="true" />
                {scheduleMeta.displayDates}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-sage-100 px-3.5 py-1.5 text-sage-600 sm:px-4 sm:py-2">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {scheduleMeta.fullLocation}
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
