import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export const FLORAL_MOTION = {
  easeOut: 'power3.out',
  easeGentle: 'sine.inOut',
  durationReveal: 0.75,
  staggerItems: 0.1,
} as const;

export { gsap, ScrollTrigger, useGSAP };
