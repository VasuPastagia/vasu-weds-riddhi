import { useRef } from 'react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { gsap, useGSAP } from '@/lib/gsap';
import type { CharacterAnimationState } from '@/types/character';

interface RiddhiCharacterProps {
  state?: CharacterAnimationState;
  paused?: boolean;
  waveTrigger?: number;
  className?: string;
}

interface CharacterPoseAsset {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
}

const RIDDHI_HERO_ASSET: CharacterPoseAsset = {
  src: '/assets/characters/riddhi-hero.png',
  width: 384,
  height: 720,
  alt: 'Illustrated portrait of Riddhi Rana smiling and waving in a blush pink and rose-wine floral bridal lehenga',
};

const RIDDHI_POSE_ASSETS: Partial<Record<CharacterAnimationState, CharacterPoseAsset>> = {
  walkingTogether: {
    src: '/assets/characters/riddhi-walking.png',
    width: 457,
    height: 720,
    alt: 'Illustrated portrait of Riddhi Rana walking gracefully in a lavender floral embroidered lehenga',
  },
  dancing: {
    src: '/assets/characters/riddhi-dancing.png',
    width: 524,
    height: 720,
    alt: 'Illustrated portrait of Riddhi Rana dancing joyfully in a tomato-red embroidered bridal lehenga',
  },
};

/**
 * Illustrated Bride character (Riddhi Rana) preserving consistent facial likeness
 * and body proportions across Hero, Day 1 walking, and Day 2 dancing poses.
 */
export function RiddhiCharacter({
  state = 'waving',
  paused = false,
  waveTrigger = 0,
  className = '',
}: RiddhiCharacterProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const figureRef = useRef<HTMLImageElement>(null);

  const asset = RIDDHI_POSE_ASSETS[state] ?? RIDDHI_HERO_ASSET;
  const shouldAnimate = !prefersReducedMotion && !paused;

  useGSAP(
    () => {
      if (!shouldAnimate || !figureRef.current) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const isDancing = state === 'dancing';
        const isWalking = state === 'walkingTogether';

        gsap.to(figureRef.current, {
          y: isDancing ? -7 : isWalking ? -4 : -3,
          rotation: isDancing ? 2.2 : isWalking ? -1.1 : 0.7,
          transformOrigin: 'bottom center',
          duration: isDancing ? 0.76 : isWalking ? 1.4 : 2.8,
          delay: 0.25,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });

      return () => mm.revert();
    },
    { scope: wrapperRef, dependencies: [shouldAnimate, state] },
  );

  useGSAP(
    () => {
      if (!shouldAnimate || waveTrigger === 0 || !figureRef.current) return;

      gsap
        .timeline()
        .to(figureRef.current, {
          y: -10,
          rotation: 2.5,
          scale: 1.02,
          transformOrigin: 'bottom center',
          duration: 0.22,
          delay: 0.06,
          ease: 'power2.out',
        })
        .to(figureRef.current, {
          y: 0,
          rotation: -1.2,
          scale: 1,
          duration: 0.26,
          ease: 'sine.inOut',
        })
        .to(figureRef.current, {
          y: 0,
          rotation: 0,
          duration: 0.28,
          ease: 'power2.out',
        });
    },
    { scope: wrapperRef, dependencies: [waveTrigger, shouldAnimate] },
  );

  return (
    <div ref={wrapperRef} className={`relative flex items-end justify-center ${className}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 h-3 w-4/5 rounded-full bg-wine-900/15 blur-[3px]"
      />
      <img
        ref={figureRef}
        src={asset.src}
        alt={asset.alt}
        width={asset.width}
        height={asset.height}
        loading={state === 'waving' || state === 'smiling' ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={state === 'waving' ? 'high' : 'auto'}
        className="relative z-10 h-full w-auto object-contain drop-shadow-[0_8px_16px_rgba(66,19,36,0.12)] select-none"
      />
    </div>
  );
}
