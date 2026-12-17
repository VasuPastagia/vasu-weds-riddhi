import { useRef, useState } from 'react';
import { ArrowUp, Check, Copy, Flower2, HeartHandshake, RotateCcw, Sparkles } from 'lucide-react';
import { RiddhiCharacter } from '@/components/characters/RiddhiCharacter';
import { VasuCharacter } from '@/components/characters/VasuCharacter';
import { BotanicalCorner } from '@/components/florals/BotanicalCorner';
import { MandapCanopy } from '@/components/florals/MandapCanopy';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { VRMonogram } from '@/components/ui/VRMonogram';
import { WEDDING_DATA } from '@/data/wedding';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { FLORAL_MOTION, gsap, useGSAP } from '@/lib/gsap';

interface WeddingFinaleSectionProps {
  isMotionPaused: boolean;
  onReplayEntrance: () => void;
}

const SHOWER_PETALS = [
  { id: 1, x: '18%', color: '#F4A922', size: 16 },
  { id: 2, x: '28%', color: '#F6D6DE', size: 14 },
  { id: 3, x: '37%', color: '#DF3B2E', size: 15 },
  { id: 4, x: '46%', color: '#F9CB64', size: 17 },
  { id: 5, x: '54%', color: '#EEB8C6', size: 14 },
  { id: 6, x: '63%', color: '#F4A922', size: 16 },
  { id: 7, x: '72%', color: '#F7C5A8', size: 15 },
  { id: 8, x: '82%', color: '#F6D6DE', size: 14 },
] as const;

/**
 * Section 8: Animated Wedding Mandap Finale & Keepsake Footer.
 * Frames Vasu & Riddhi under a marigold-and-lotus wedding mandap with an
 * interactive floral petal shower, shareable #VasuWedsRiddhi keepsake, and <footer>.
 */
export function WeddingFinaleSection({
  isMotionPaused,
  onReplayEntrance,
}: WeddingFinaleSectionProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [blessingCount, setBlessingCount] = useState(0);
  const [showerTrigger, setShowerTrigger] = useState(0);
  const [copiedHashtag, setCopiedHashtag] = useState(false);

  const scopeRef = useRef<HTMLDivElement>(null);
  const petalBurstRef = useRef<HTMLDivElement>(null);

  const { couple } = WEDDING_DATA;
  const shouldAnimate = !prefersReducedMotion && !isMotionPaused;

  useGSAP(
    () => {
      if (!shouldAnimate) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.finale-reveal', {
          y: 26,
          opacity: 0,
          duration: 0.8,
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

  // Interactive Phoolon Ki Barish (petal shower) burst inside the mandap
  useGSAP(
    () => {
      if (showerTrigger === 0 || !shouldAnimate || !petalBurstRef.current) return;

      const items = petalBurstRef.current.querySelectorAll('.mandap-shower-petal');
      gsap.fromTo(
        items,
        { y: -20, opacity: 0, scale: 0.7, rotation: 0 },
        {
          y: 190,
          opacity: 1,
          scale: 1,
          rotation: 195,
          stagger: { each: 0.06, from: 'random' },
          duration: 1.25,
          ease: 'power1.out',
          onComplete: () => {
            gsap.to(items, {
              opacity: 0,
              duration: 0.35,
            });
          },
        },
      );
    },
    { scope: scopeRef, dependencies: [showerTrigger, shouldAnimate] },
  );

  const handleShowerPetals = () => {
    setBlessingCount((prev) => prev + 1);
    setShowerTrigger((prev) => prev + 1);
  };

  const handleCopyHashtag = async () => {
    try {
      await navigator.clipboard.writeText(couple.hashtag);
      setCopiedHashtag(true);
      window.setTimeout(() => setCopiedHashtag(false), 1800);
    } catch {
      setCopiedHashtag(false);
    }
  };

  return (
    <SectionContainer
      id="finale"
      ariaLabel="Animated Wedding Mandap Finale"
      className="pt-3.5 pb-10 sm:pt-5 sm:pb-14"
    >
      <div
        ref={scopeRef}
        className={`floral-card jharokha-arch relative overflow-hidden border border-wine-700/20 px-4 pt-8 pb-8 shadow-floating sm:px-10 sm:pt-12 sm:pb-10 ${
          !shouldAnimate ? 'motion-paused' : ''
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-[inherit] border border-marigold-400/35"
        />

        <BotanicalCorner
          position="bottom-left"
          className="pointer-events-none absolute bottom-0 left-0 h-24 w-24 opacity-70 sm:h-32 sm:w-32"
        />
        <BotanicalCorner
          position="bottom-right"
          className="pointer-events-none absolute right-0 bottom-0 h-24 w-24 opacity-70 sm:h-32 sm:w-32"
        />

        <div className="relative z-10 flex flex-col items-center text-center">
          <span className="finale-reveal inline-flex items-center gap-1.5 rounded-full bg-marigold-100 px-3.5 py-1 text-xs font-semibold tracking-wider text-wine-900 uppercase">
            <Sparkles className="h-3.5 w-3.5 text-marigold-500" aria-hidden="true" />
            Shubh Vivah · Forever Begins
          </span>

          <h2 className="finale-reveal mt-3 font-display text-3xl font-semibold text-wine-950 sm:text-5xl">
            Under the Wedding Mandap
          </h2>

          <p className="finale-reveal mt-2 max-w-xl text-sm text-wine-800/85">
            We cannot wait to celebrate every ritual, dance, and blessing with you in Surat.
          </p>

          {/* Mandap Scene Stage */}
          <div className="finale-reveal relative mt-7 w-full max-w-2xl">
            {/* Interactive Petal Shower Layer */}
            <div
              ref={petalBurstRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-12 z-30 h-56 overflow-hidden"
            >
              {SHOWER_PETALS.map((petal) => (
                <svg
                  key={petal.id}
                  viewBox="0 0 24 24"
                  width={petal.size}
                  height={petal.size}
                  style={{ left: petal.x }}
                  className="mandap-shower-petal absolute top-0 opacity-0"
                >
                  <path
                    d="M12 2C17 6 20 12 16 18C13.5 21.5 9.5 21.5 7 18C3.5 13 6 6 12 2Z"
                    fill={petal.color}
                  />
                </svg>
              ))}
            </div>

            <div className="relative mx-auto flex aspect-[720/420] w-full items-end justify-center">
              <MandapCanopy className="absolute inset-0 h-full w-full" />

              {/* Vasu & Riddhi Centered Inside the Mandap */}
              <div className="relative z-20 flex h-full w-full items-end justify-center pb-[4.5%]">
                <div className="flex h-[58%] items-end justify-center">
                  <VasuCharacter
                    state="dancing"
                    paused={isMotionPaused}
                    className="h-full"
                  />
                </div>
                <div className="-ml-3 flex h-[51%] items-end justify-center sm:-ml-4">
                  <RiddhiCharacter
                    state="dancing"
                    paused={isMotionPaused}
                    className="h-full"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Shower Blessings Action */}
          <div className="finale-reveal mt-6 flex flex-col items-center gap-2">
            <button
              type="button"
              onClick={handleShowerPetals}
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-marigold-400/80 bg-wine-700 px-6 py-2.5 text-sm font-semibold text-ivory-50 shadow-card transition-colors hover:bg-wine-800"
            >
              <Flower2 className="h-4 w-4 text-marigold-300" aria-hidden="true" />
              <span>Shower Petals &amp; Blessings</span>
              <HeartHandshake className="h-4 w-4 text-blush-200" aria-hidden="true" />
            </button>

            <p aria-live="polite" className="min-h-[1.25rem] text-xs font-medium text-sage-600">
              {blessingCount > 0
                ? `Blessings showered ${blessingCount} ${
                    blessingCount === 1 ? 'time' : 'times'
                  } — thank you!`
                : 'Send your warm floral blessings to Vasu & Riddhi'}
            </p>
          </div>

          {/* Keepsake Monogram & Hashtag Copy */}
          <div className="finale-reveal mt-8 flex flex-col items-center gap-3 border-t border-wine-700/15 pt-7">
            <VRMonogram className="h-12 w-12 rounded-full shadow-sm" />
            <p className="font-script text-3xl text-wine-700">{couple.themeTitle}</p>

            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyHashtag}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-wine-700/20 bg-ivory-50 px-4 py-1.5 text-xs font-semibold tracking-wider text-wine-900 uppercase transition-colors hover:bg-blush-50"
              >
                {copiedHashtag ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-sage-600" aria-hidden="true" />
                    <span>Copied {couple.hashtag}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-wine-700" aria-hidden="true" />
                    <span>Share {couple.hashtag}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onReplayEntrance}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-wine-700/20 bg-ivory-50 px-4 py-1.5 text-xs font-medium text-wine-800 transition-colors hover:bg-blush-50"
              >
                <RotateCcw className="h-3.5 w-3.5 text-wine-700" aria-hidden="true" />
                <span>Replay Envelope</span>
              </button>

              <a
                href="#hero"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-wine-700/20 bg-ivory-50 px-4 py-1.5 text-xs font-medium text-wine-800 transition-colors hover:bg-blush-50"
              >
                <ArrowUp className="h-3.5 w-3.5 text-wine-700" aria-hidden="true" />
                <span>Back to Top</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
