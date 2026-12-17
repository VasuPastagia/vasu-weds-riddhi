import { useRef } from 'react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { gsap, useGSAP } from '@/lib/gsap';

export type CoupleSceneType = 'holdingHands' | 'mandapFinale';

interface CoupleSceneProps {
  scene: CoupleSceneType;
  paused?: boolean;
  className?: string;
}

const SCENE_ASSETS: Record<
  CoupleSceneType,
  { readonly src: string; readonly width: number; readonly height: number; readonly alt: string }
> = {
  holdingHands: {
    src: '/assets/characters/couple-holding-hands.png',
    width: 456,
    height: 720,
    alt: 'Illustrated portrait of Vasu Pastagia and Riddhi Rana standing side-by-side holding hands in ivory, sage, and peach-blush wedding attire',
  },
  mandapFinale: {
    src: '/assets/characters/couple-mandap.png',
    width: 468,
    height: 720,
    alt: 'Illustrated portrait of Vasu Pastagia and Riddhi Rana in ivory sherwani with safa and tomato-red bridal lehenga performing Hast Melap with varmalas',
  },
};

/**
 * Unified couple scene component for coordinated two-person poses
 * (Holding Hands in RSVP and Hast Melap in the Wedding Mandap Finale).
 */
export function CoupleScene({ scene, paused = false, className = '' }: CoupleSceneProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const figureRef = useRef<HTMLImageElement>(null);

  const asset = SCENE_ASSETS[scene];
  const shouldAnimate = !prefersReducedMotion && !paused;

  useGSAP(
    () => {
      if (!shouldAnimate || !figureRef.current) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.to(figureRef.current, {
          y: -3,
          scale: 1.006,
          transformOrigin: 'bottom center',
          duration: 2.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });

      return () => mm.revert();
    },
    { scope: wrapperRef, dependencies: [shouldAnimate, scene] },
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
        loading="lazy"
        decoding="async"
        className="relative z-10 h-full w-auto object-contain drop-shadow-[0_8px_16px_rgba(66,19,36,0.12)] select-none"
      />
    </div>
  );
}
