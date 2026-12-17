import { useRef, useState } from 'react';
import { Check, Copy, ExternalLink, MapPin, Navigation, Sparkles } from 'lucide-react';
import { BotanicalCorner } from '@/components/florals/BotanicalCorner';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { WEDDING_DATA } from '@/data/wedding';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { FLORAL_MOTION, gsap, useGSAP } from '@/lib/gsap';

interface VenueSectionProps {
  isMotionPaused: boolean;
}

/**
 * Section 6: Wedding Venues & Google Maps.
 * Presents both Day 1 (Shree Party Plot, Surat) and Day 2 (Khambhati Wadi, Surat)
 * with interactive map switching, copyable venue details, and direct Google Maps links.
 */
export function VenueSection({ isMotionPaused }: VenueSectionProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const scopeRef = useRef<HTMLDivElement>(null);
  const [selectedVenueId, setSelectedVenueId] = useState(WEDDING_DATA.venues[0]?.id ?? '');
  const [copiedVenueId, setCopiedVenueId] = useState<string | null>(null);

  const activeVenue =
    WEDDING_DATA.venues.find((venue) => venue.id === selectedVenueId) ?? WEDDING_DATA.venues[0];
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

  const handleCopyVenue = async (id: string, name: string) => {
    try {
      await navigator.clipboard.writeText(name);
      setCopiedVenueId(id);
      window.setTimeout(() => {
        setCopiedVenueId((prev) => (prev === id ? null : prev));
      }, 1800);
    } catch {
      setCopiedVenueId(null);
    }
  };

  if (!activeVenue) return null;

  return (
    <SectionContainer
      id="venue"
      ariaLabel="Wedding Venue and Google Maps"
    >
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
          className="pointer-events-none absolute top-0 left-0 h-24 w-24 opacity-70 sm:h-32 sm:w-32"
        />
        <BotanicalCorner
          position="bottom-right"
          className="pointer-events-none absolute right-0 bottom-0 h-24 w-24 opacity-70 sm:h-32 sm:w-32"
        />

        <div className="relative z-10">
          {/* Header */}
          <div className="venue-reveal text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-100 px-3.5 py-1 text-xs font-semibold tracking-wider text-sage-600 uppercase">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              Locations in Surat
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-wine-950 sm:text-4xl">
              Wedding Venues &amp; Directions
            </h2>
            <p className="mx-auto mt-1.5 max-w-xl text-sm text-wine-800/85">
              Join us across two cherished venues in Surat, Gujarat — select a venue below to
              preview its map or open turn-by-turn directions.
            </p>
          </div>

          {/* Venue Cards + Interactive Map Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              {WEDDING_DATA.venues.map((venue) => {
                const isSelected = venue.id === activeVenue.id;
                const isCopied = copiedVenueId === venue.id;

                return (
                  <article
                    key={venue.id}
                    className={`venue-reveal rounded-2xl border p-5 transition-colors ${
                      isSelected
                        ? 'border-wine-700/45 bg-ivory-50'
                        : 'border-wine-700/15 bg-ivory-50/75 hover:border-wine-700/30'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-sage-600 uppercase">
                        <Sparkles className="h-3.5 w-3.5 text-marigold-500" aria-hidden="true" />
                        {venue.dayLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedVenueId(venue.id)}
                        aria-pressed={isSelected}
                        className={`inline-flex min-h-[40px] shrink-0 items-center rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                          isSelected
                            ? 'bg-wine-700 text-ivory-50'
                            : 'bg-blush-100 text-wine-800 hover:bg-blush-200'
                        }`}
                      >
                        {isSelected ? 'Showing Map' : 'View Map'}
                      </button>
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-semibold text-wine-950">
                      {venue.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-wine-800/85">
                      {venue.ceremoniesLabel}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-2.5">
                      <a
                        href={venue.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-wine-700 px-4 py-2 text-xs font-semibold text-ivory-50 shadow-sm transition-colors hover:bg-wine-800"
                      >
                        <Navigation className="h-3.5 w-3.5 text-marigold-300" aria-hidden="true" />
                        <span>Open in Google Maps</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>

                      <button
                        type="button"
                        onClick={() => handleCopyVenue(venue.id, venue.name)}
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-wine-700/20 bg-ivory-100 px-3.5 py-2 text-xs font-medium text-wine-900 transition-colors hover:bg-blush-50"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-sage-600" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-wine-700" aria-hidden="true" />
                            <span>Copy Venue</span>
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Embedded Google Map Panel */}
            <div className="venue-reveal lg:col-span-7">
              <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-wine-700/20 bg-ivory-50">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-wine-700/10 bg-ivory-100/90 px-4 py-3">
                  <div>
                    <p className="font-display text-lg font-semibold text-wine-950">
                      {activeVenue.name}
                    </p>
                    <p className="text-xs text-sage-600">{activeVenue.dayLabel}</p>
                  </div>
                  <a
                    href={activeVenue.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-wine-700 underline-offset-4 hover:underline"
                  >
                    <span>Directions</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="relative min-h-[260px] flex-1 bg-sage-100/50 sm:min-h-[360px]">
                  <iframe
                    key={activeVenue.id}
                    title={`Google Maps location for ${activeVenue.name}`}
                    src={`https://maps.google.com/maps?q=${activeVenue.embedQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full min-h-[260px] w-full border-0 sm:min-h-[360px]"
                  />
                </div>
              </div>
            </div>
          </div>

          <p aria-live="polite" className="sr-only">
            {copiedVenueId ? 'Venue name copied to clipboard' : ''}
          </p>
        </div>
      </div>
    </SectionContainer>
  );
}
