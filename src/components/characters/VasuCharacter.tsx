import { useRef } from 'react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { gsap, useGSAP } from '@/lib/gsap';
import type { CharacterAnimationState } from '@/types/character';

interface VasuCharacterProps {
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

const VASU_HERO_ASSET: CharacterPoseAsset = {
  src: '/assets/characters/vasu-hero.png',
  width: 299,
  height: 720,
  alt: 'Illustrated portrait of Vasu Pastagia smiling and waving in an ivory embroidered sherwani with a rose-wine stole',
};

const VASU_POSE_ASSETS: Partial<Record<CharacterAnimationState, CharacterPoseAsset>> = {
  walkingTogether: {
    src: '/assets/characters/vasu-walking.png',
    width: 326,
    height: 720,
    alt: 'Illustrated portrait of Vasu Pastagia walking joyfully in a lavender embroidered Nehru bundi and kurta',
  },
  dancing: {
    src: '/assets/characters/vasu-dancing.png',
    width: 469,
    height: 720,
    alt: 'Illustrated portrait of Vasu Pastagia dancing joyfully in an ivory embroidered sherwani',
  },
};

/**
 * Illustrated Groom character (Vasu Pastagia) preserving consistent facial likeness
 * and body proportions across Hero, Day 1 walking, and Day 2 dancing poses.
 */
export function VasuCharacter({
  state = 'waving',
  paused = false,
  waveTrigger = 0,
  className = '',
}: VasuCharacterProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const figureRef = useRef<HTMLImageElement>(null);

  const asset = VASU_POSE_ASSETS[state] ?? VASU_HERO_ASSET;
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
          rotation: isDancing ? -2.2 : isWalking ? 1.1 : -0.7,
          transformOrigin: 'bottom center',
          duration: isDancing ? 0.72 : isWalking ? 1.35 : 2.6,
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
          rotation: -2.5,
          scale: 1.02,
          transformOrigin: 'bottom center',
          duration: 0.22,
          ease: 'power2.out',
        })
        .to(figureRef.current, {
          y: 0,
          rotation: 1.2,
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
        className="pointer-events-none absolute bottom-0 h-3 w-3/4 rounded-full bg-wine-900/15 blur-[3px]"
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
