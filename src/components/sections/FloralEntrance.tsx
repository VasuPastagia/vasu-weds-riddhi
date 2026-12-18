import { useCallback, useEffect, useRef, useState } from 'react';
import { CalendarHeart, MailOpen, MapPin, Pause, Play } from 'lucide-react';
import { BotanicalCorner } from '@/components/florals/BotanicalCorner';
import { MarigoldToran } from '@/components/florals/MarigoldToran';
import { PetalDrift } from '@/components/florals/PetalDrift';
import { VRMonogram } from '@/components/ui/VRMonogram';
import { WEDDING_DATA } from '@/data/wedding';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { FLORAL_MOTION, gsap, useGSAP } from '@/lib/gsap';
import { getInvitedGuestName } from '@/lib/guestInvite';

interface FloralEntranceProps {
  onRevealStart?: () => void;
  onOpenComplete: () => void;
}

/**
 * Section 1: Animated Floral Envelope Entrance.
 * Renders a sealed royal-garden wedding envelope with a V & R wax seal.
 * When opened, the seal releases, the 3D top flap folds back, the invitation
 * card glides up concisely, and the view cross-fades seamlessly into the Hero.
 */
export function FloralEntrance({ onRevealStart, onOpenComplete }: FloralEntranceProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isOpening, setIsOpening] = useState(false);
  const [isMotionPaused, setIsMotionPaused] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const toranRef = useRef<HTMLDivElement>(null);
  const envelopeWrapperRef = useRef<HTMLDivElement>(null);
  const flapRef = useRef<HTMLDivElement>(null);
  const sealWrapRef = useRef<HTMLDivElement>(null);
  const cardSlipRef = useRef<HTMLDivElement>(null);
  const actionRowRef = useRef<HTMLDivElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);

  const { couple, scheduleMeta } = WEDDING_DATA;
  const guestName = getInvitedGuestName();

  useEffect(() => {
    openButtonRef.current?.focus();
  }, []);

  const { contextSafe } = useGSAP(
    () => {
      if (prefersReducedMotion) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from(toranRef.current, {
          yPercent: -30,
          opacity: 0,
          duration: 0.75,
          ease: FLORAL_MOTION.easeOut,
        });

        gsap.from(envelopeWrapperRef.current, {
          y: 26,
          scale: 0.96,
          opacity: 0,
          duration: 0.85,
          ease: FLORAL_MOTION.easeOut,
          clearProps: 'transform',
        });

        gsap.from(actionRowRef.current, {
          y: 14,
          opacity: 0,
          duration: 0.7,
          delay: 0.18,
          ease: FLORAL_MOTION.easeOut,
          clearProps: 'transform',
        });
      });

      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [prefersReducedMotion] },
  );

  const handleOpen = useCallback(
    () =>
      contextSafe(() => {
        if (isOpening) return;
        setIsOpening(true);

        if (prefersReducedMotion || isMotionPaused) {
          onRevealStart?.();
          gsap.to(rootRef.current, {
            opacity: 0,
            duration: 0.18,
            onComplete: onOpenComplete,
          });
          return;
        }

        const tl = gsap.timeline({
          onComplete: onOpenComplete,
        });

        // 1. Fade helper CTA and lift/release the wax seal
        tl.to(actionRowRef.current, {
          opacity: 0,
          y: 10,
          duration: 0.25,
          ease: 'power2.in',
        })
          .to(
            sealWrapRef.current,
            {
              scale: 1.14,
              opacity: 0,
              duration: 0.34,
              ease: 'power2.inOut',
            },
            '<',
          )
          // 2. Fold open the 3D top triangular flap
          .to(
            flapRef.current,
            {
              rotationX: 176,
              duration: 0.72,
              ease: 'power2.inOut',
            },
            '-=0.12',
          )
          // Drop flap behind the card once past 90deg so the rising card sits cleanly in front
          .set(flapRef.current, { zIndex: 5 })
          // 3. Glide the invitation card upward out of the envelope pocket
          .to(
            cardSlipRef.current,
            {
              yPercent: -42,
              scale: 1.04,
              duration: 0.68,
              ease: 'power3.out',
            },
            '-=0.18',
          )
          .to(
            envelopeWrapperRef.current,
            {
              y: 34,
              duration: 0.68,
              ease: 'power3.out',
            },
            '<',
          )
          // 4. Zoom the invitation card forward into the main page while the envelope recedes
          .call(() => onRevealStart?.(), undefined, '-=0.18')
          .to(
            toranRef.current,
            {
              yPercent: -35,
              opacity: 0,
              duration: 0.4,
              ease: 'power2.in',
            },
            '<',
          )
          .to(
            cardSlipRef.current,
            {
              yPercent: -52,
              scale: 1.18,
              duration: 0.45,
              ease: 'power2.inOut',
            },
            '<',
          )
          .to(
            rootRef.current,
            {
              opacity: 0,
              duration: 0.42,
              ease: 'power2.inOut',
            },
            '<0.08',
          );
      })(),
    [contextSafe, isMotionPaused, isOpening, onOpenComplete, onRevealStart, prefersReducedMotion],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleOpen();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleOpen]);

  const effectivePaused = prefersReducedMotion || isMotionPaused;

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="entrance-heading"
      className={`fixed inset-0 z-50 flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-ivory-100 px-4 pt-28 pb-8 sm:pt-32 ${effectivePaused ? 'motion-paused' : ''
        }`}
    >
      {/* Top Marigold & Mango-Leaf Toran */}
      <div
        ref={toranRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20"
      >
        <MarigoldToran className="h-20 w-full sm:h-28" />
      </div>

      {/* Drifting Watercolour Petals */}
      {!prefersReducedMotion ? <PetalDrift paused={isMotionPaused} className="z-10" /> : null}

      {/* Accessible Motion Pause/Play Control (WCAG 2.2.2) */}
      {!prefersReducedMotion ? (
        <div className="absolute top-4 right-4 z-40 sm:top-6 sm:right-6">
          <button
            type="button"
            onClick={() => setIsMotionPaused((prev) => !prev)}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-wine-700/20 bg-ivory-50/95 px-3.5 py-2 text-xs font-medium text-wine-900 shadow-sm transition-colors hover:bg-blush-50"
          >
            {isMotionPaused ? (
              <>
                <Play className="h-3.5 w-3.5 text-wine-700" aria-hidden="true" />
                <span>Play motion</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5 text-wine-700" aria-hidden="true" />
                <span>Pause motion</span>
              </>
            )}
          </button>
        </div>
      ) : null}

      {/* 3D Floral Envelope Stage */}
      <div
        ref={envelopeWrapperRef}
        className="envelope-stage relative z-20 mx-auto w-full max-w-[360px] sm:max-w-[460px]"
      >
        <div className="relative h-[270px] w-full sm:h-[325px]">
          {/* Envelope Back Interior */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-2xl border border-wine-700/20 bg-gradient-to-b from-blush-100/85 via-ivory-200 to-peach-100/80 shadow-floating"
          />

          {/* Inner Invitation Card (Glides Up Out of Pocket) */}
          <div
            ref={cardSlipRef}
            className="absolute inset-x-3 top-4 bottom-3 z-10 flex flex-col items-center justify-center rounded-xl border border-marigold-400/50 bg-ivory-50 px-5 py-4 text-center shadow-card sm:inset-x-5 sm:px-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2 rounded-lg border border-wine-700/15"
            />
            <img
              src="/assets/florals/ganesh-ji.png"
              alt=""
              aria-hidden="true"
              width={274}
              height={360}
              decoding="async"
              className="mb-1.5 h-11 w-auto object-contain sm:h-14"
            />
            <p className="font-script text-2xl text-wine-700 sm:text-3xl">
              {couple.themeTitle}
            </p>
            <h1
              id="entrance-heading"
              className="mt-1 font-display text-3xl font-semibold tracking-tight text-wine-950 sm:text-4xl"
            >
              {couple.groom.firstName} <span className="text-marigold-500">&amp;</span>{' '}
              {couple.bride.firstName}
            </h1>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-wine-800">
              <span className="inline-flex items-center gap-1 rounded-full bg-blush-100/90 px-3 py-1">
                <CalendarHeart className="h-3.5 w-3.5 text-wine-700" aria-hidden="true" />
                {scheduleMeta.displayDates}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-sage-100 px-3 py-1 text-sage-600">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {scheduleMeta.city}, {scheduleMeta.state}
              </span>
            </div>
            <p className="mt-2.5 text-xs font-medium tracking-widest text-wine-muted uppercase">
              {couple.hashtag}
            </p>
          </div>

          {/* Envelope Front Pocket (Left, Right, Bottom Folded Flaps) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-2xl border border-wine-700/20"
          >
            {/* Left Fold */}
            <div
              className="absolute inset-0 bg-gradient-to-br from-ivory-50 via-blush-50/75 to-ivory-200"
              style={{ clipPath: 'polygon(0 0, 52% 54%, 0 100%)' }}
            />
            {/* Right Fold */}
            <div
              className="absolute inset-0 bg-gradient-to-bl from-ivory-50 via-peach-100/75 to-ivory-200"
              style={{ clipPath: 'polygon(100% 0, 48% 54%, 100% 100%)' }}
            />
            {/* Bottom Overlap Fold */}
            <div
              className="absolute inset-0 bg-gradient-to-t from-ivory-50 via-ivory-100 to-blush-50/85"
              style={{
                clipPath: 'polygon(0 100%, 50% 45%, 100% 100%)',
                filter: 'drop-shadow(0 -3px 6px rgba(66, 19, 36, 0.08))',
              }}
            />

            {/* V-Seam Gold & Wine Hairline */}
            <svg
              viewBox="0 0 460 325"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
              fill="none"
            >
              <path
                d="M0 325 L230 146 L460 325"
                stroke="#D9860B"
                strokeOpacity="0.4"
                strokeWidth="1.5"
              />
              <path
                d="M0 0 L230 176 L460 0"
                stroke="#7D2948"
                strokeOpacity="0.16"
                strokeWidth="1.2"
              />
            </svg>

            {/* Botanical Flourishes on Lower Pocket Corners */}
            <BotanicalCorner
              position="bottom-left"
              className="absolute bottom-0 left-0 h-28 w-28 opacity-90 sm:h-36 sm:w-36"
            />
            <BotanicalCorner
              position="bottom-right"
              className="absolute right-0 bottom-0 h-28 w-28 opacity-90 sm:h-36 sm:w-36"
            />

            {/* Recipient Callout on Front Pocket */}
            <div className="absolute inset-x-0 bottom-5 px-6 text-center sm:bottom-6">
              {guestName ? (
                <>
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-sage-600 uppercase">
                    Sneh Amantran
                  </p>
                  <p className="mt-0.5 font-display text-xl font-semibold text-wine-950 sm:text-2xl">
                    {guestName}
                  </p>
                </>
              ) : (
                <>
                  <p className="font-script text-2xl text-wine-800 sm:text-3xl">
                    {couple.themeTitle}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold tracking-[0.2em] text-sage-600 uppercase">
                    {couple.groom.firstName} &amp; {couple.bride.firstName} · {scheduleMeta.city}
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Top 3D Envelope Flap (Hinges Open Upward) */}
          <div
            ref={flapRef}
            aria-hidden="true"
            className="preserve-3d pointer-events-none absolute inset-x-0 top-0 z-30 h-[58%] origin-top"
          >
            {/* Outer Front Face of Flap */}
            <div
              className="backface-hidden absolute inset-0"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                background:
                  'linear-gradient(180deg, #FFFDF9 0%, #FBE9EE 65%, #F7C5A8 100%)',
                filter: 'drop-shadow(0 6px 12px rgba(66, 19, 36, 0.12))',
              }}
            >
              <svg
                viewBox="0 0 460 188"
                preserveAspectRatio="none"
                className="h-full w-full"
                fill="none"
              >
                <path
                  d="M8 4 L230 180 L452 4"
                  stroke="#D9860B"
                  strokeOpacity="0.45"
                  strokeWidth="1.6"
                />
              </svg>
            </div>

            {/* Inner Botanical Watercolour Lining (Revealed Once Flipped Open) */}
            <div
              className="backface-hidden absolute inset-0"
              style={{
                transform: 'rotateX(180deg)',
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                background:
                  'radial-gradient(circle at 50% 35%, #DCE6DC 0%, #F6D6DE 58%, #FDE0CF 100%)',
              }}
            />
          </div>

          {/* Interactive Rose-Wine Wax Seal Centered on Flap Tip */}
          <div
            ref={sealWrapRef}
            className="absolute top-[52%] left-1/2 z-40 -translate-x-1/2 -translate-y-1/2"
          >
            <button
              type="button"
              onClick={handleOpen}
              disabled={isOpening}
              aria-label="Break wax seal and open wedding invitation"
              className="group relative flex h-20 w-20 items-center justify-center rounded-full focus-visible:outline-wine-700 sm:h-24 sm:w-24"
            >
              <span
                aria-hidden="true"
                className="animate-seal-halo absolute inset-0 rounded-full bg-gradient-to-tr from-marigold-300/70 via-blush-200/80 to-peach-200/70"
              />
              <span className="relative flex h-16 w-16 items-center justify-center rounded-full border-2 border-marigold-300 shadow-floating transition-transform duration-200 group-hover:scale-105 group-active:scale-95 sm:h-20 sm:w-20">
                <VRMonogram className="h-full w-full rounded-full" />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Clear Accessible CTA Below Envelope */}
      <div ref={actionRowRef} className="relative z-30 mt-8 text-center sm:mt-10">
        <p className="mb-3 text-xs font-medium tracking-[0.2em] text-wine-800/80 uppercase">
          Tap the seal to unseal your invitation
        </p>
        <button
          ref={openButtonRef}
          type="button"
          onClick={handleOpen}
          disabled={isOpening}
          className="inline-flex min-h-[48px] min-w-[220px] items-center justify-center gap-2.5 rounded-full border border-marigold-400/70 bg-wine-700 px-7 py-3 text-sm font-semibold tracking-wide text-ivory-50 shadow-card transition-colors duration-200 hover:bg-wine-800 disabled:opacity-75"
        >
          <MailOpen className="h-4 w-4 text-marigold-300" aria-hidden="true" />
          <span>{isOpening ? 'Opening Envelope…' : 'Open Invitation'}</span>
        </button>
      </div>
    </div>
  );
}
