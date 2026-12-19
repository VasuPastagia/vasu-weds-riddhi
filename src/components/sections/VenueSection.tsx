import { useRef } from 'react';
import { ExternalLink, MapPin, Navigation, Sparkles } from 'lucide-react';
import { BotanicalCorner } from '@/components/florals/BotanicalCorner';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { translateDataText, useLanguage } from '@/context/LanguageContext';
import { WEDDING_DATA } from '@/data/wedding';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { FLORAL_MOTION, gsap, useGSAP } from '@/lib/gsap';
import type { VenueDetails } from '@/types/wedding';

interface VenueSectionProps {
  isMotionPaused: boolean;
  venues?: readonly VenueDetails[];
}

/**
 * Section 6: Wedding Venues & Google Maps.
 * Presents the side's venue(s) in Surat, each with its own embedded map preview
 * and Google Maps directions button.
 */
export function VenueSection({ isMotionPaused, venues = WEDDING_DATA.venues }: VenueSectionProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { lang, tr } = useLanguage();
  const scopeRef = useRef<HTMLDivElement>(null);

  const shouldAnimate = !prefersReducedMotion && !isMotionPaused;

  useGSAP(
    () => {
      if (!shouldAnimate) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.venue-reveal', {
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
    <SectionContainer id="venue" ariaLabel="Wedding Venue and Google Maps">
      <div
        ref={scopeRef}
        className="floral-card relative overflow-hidden border border-sage-400/35 px-4 py-7 sm:px-9 sm:py-10"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-[inherit] border border-marigold-400/25"
        />

        <BotanicalCorner
          position="top-left"
          className="pointer-events-none absolute top-0 left-0 h-20 w-20 opacity-70 sm:h-32 sm:w-32"
        />
        <BotanicalCorner
          position="bottom-right"
          className="pointer-events-none absolute right-0 bottom-0 h-20 w-20 opacity-70 sm:h-32 sm:w-32"
        />

        <div className="relative z-10">
          {/* Header */}
          <div className="venue-reveal text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-100 px-3.5 py-1 text-xs font-semibold tracking-wider text-sage-600 uppercase">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {tr('Locations in Surat', 'સુરત ખાતે શુભ સ્થળો')}
            </span>
            <h2 className="mt-3 font-display text-2xl font-semibold text-wine-950 sm:text-4xl">
              {venues.length === 1
                ? tr('Wedding Venue & Directions', 'લગ્ન સ્થળ અને દિશા')
                : tr('Wedding Venues & Directions', 'લગ્ન સ્થળો અને દિશા')}
            </h2>
            <p className="mx-auto mt-1.5 max-w-xl text-sm text-wine-800/85">
              {venues.length === 1
                ? tr(
                    'Join us at this cherished venue in Surat, Gujarat.',
                    'સુરત, ગુજરાત ખાતે અમારા શુભ સ્થળે પધારવા વિનંતી.',
                  )
                : tr(
                    'Join us across two cherished venues in Surat, Gujarat.',
                    'સુરત, ગુજરાતના બે શુભ સ્થળોએ પધારવા વિનંતી.',
                  )}
            </p>
          </div>

          {/* Venue Card(s), Each With Its Own Map Preview */}
          <div
            className={`mt-7 grid grid-cols-1 gap-6 ${
              venues.length === 1 ? 'mx-auto max-w-lg' : 'md:grid-cols-2'
            }`}
          >
            {venues.map((venue) => (
              <article
                key={venue.id}
                className="venue-reveal flex flex-col justify-between overflow-hidden rounded-2xl border border-wine-700/20 bg-ivory-50/95 shadow-soft"
              >
                <div className="p-4 sm:p-5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-sage-600 uppercase">
                    <Sparkles className="h-3.5 w-3.5 text-marigold-500" aria-hidden="true" />
                    {translateDataText(venue.dayLabel, lang)}
                  </span>

                  <h3 className="mt-2 font-display text-2xl font-semibold text-wine-950">
                    {translateDataText(venue.name, lang)}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-wine-800/85 sm:text-sm">
                    {translateDataText(venue.ceremoniesLabel, lang)}
                  </p>
                </div>

                {/* Individual Embedded Map Preview */}
                <div className="mx-4 overflow-hidden rounded-xl border border-wine-700/15 bg-sage-100/50 sm:mx-5">
                  <iframe
                    title={`Google Maps location for ${venue.name}`}
                    src={`https://maps.google.com/maps?q=${venue.embedQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-52 w-full border-0 sm:h-60"
                  />
                </div>

                <div className="p-4 sm:p-5">
                  <a
                    href={venue.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-wine-700 px-5 py-2.5 text-xs font-semibold text-ivory-50 shadow-sm transition-colors hover:bg-wine-800 sm:w-auto sm:text-sm"
                  >
                    <Navigation className="h-4 w-4 text-marigold-300" aria-hidden="true" />
                    <span>{tr('Open in Google Maps', 'ગૂગલ મેપ્સમાં ખોલો')}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
