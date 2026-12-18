import { useCallback, useEffect, useRef, useState } from 'react';
import { PageShell } from '@/components/layout/PageShell';
import { StoryProgressTracker } from '@/components/layout/StoryProgressTracker';
import { TopBar } from '@/components/layout/TopBar';
import { CelebrationDaySection } from '@/components/sections/CelebrationDaySection';
import { FamilyRsvpSection } from '@/components/sections/FamilyRsvpSection';
import { FloralEntrance } from '@/components/sections/FloralEntrance';
import { HeroSection } from '@/components/sections/HeroSection';
import { NotFoundPage } from '@/components/sections/NotFoundPage';
import { VenueSection } from '@/components/sections/VenueSection';
import { WeddingFinaleSection } from '@/components/sections/WeddingFinaleSection';
import { WEDDING_DATA } from '@/data/wedding';
import { ScrollTrigger } from '@/lib/gsap';

function isKnownRoute(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return normalized === '/' || normalized === '/index.html';
}

/**
 * Complete Vasu Weds Riddhi wedding invitation application:
 * - Animated Floral Envelope Entrance
 * - Hero featuring Animated Vasu & Riddhi
 * - Celebrations & Dress Code — Day 1 (15 Feb 2027) & Day 2 (16 Feb 2027)
 * - Wedding Venues & Google Maps (Shree Party Plot & Khambhati Wadi, Surat)
 * - Family Invitation & Interactive RSVP
 * - Animated Wedding Mandap Finale & Keepsake Footer
 * - Custom 404 page for unmatched routes
 */
export function App() {
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/',
  );
  const [isEntranceOpen, setIsEntranceOpen] = useState(true);
  const [isHeroRevealed, setIsHeroRevealed] = useState(false);
  const [isMotionPaused, setIsMotionPaused] = useState(false);
  const mainHeadingRef = useRef<HTMLHeadingElement>(null);

  const { couple, dayOneEvents, dayTwoEvents, scheduleMeta } = WEDDING_DATA;

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleRevealStart = useCallback(() => {
    setIsHeroRevealed(true);
  }, []);

  const handleEntranceComplete = useCallback(() => {
    setIsEntranceOpen(false);
    setIsHeroRevealed(true);
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      mainHeadingRef.current?.focus();
    });
  }, []);

  const handleReturnHome = useCallback(() => {
    window.history.pushState({}, '', '/');
    setPathname('/');
  }, []);

  if (!isKnownRoute(pathname)) {
    return <NotFoundPage onReturnHome={handleReturnHome} />;
  }

  return (
    <>
      {isEntranceOpen ? (
        <FloralEntrance
          onRevealStart={handleRevealStart}
          onOpenComplete={handleEntranceComplete}
        />
      ) : null}

      <StoryProgressTracker visible={!isEntranceOpen} />

      <PageShell
        inert={isEntranceOpen}
        header={
          <TopBar
            isMotionPaused={isMotionPaused}
            onToggleMotion={() => setIsMotionPaused((prev) => !prev)}
            onReplayEntrance={() => {
              setIsHeroRevealed(false);
              setIsEntranceOpen(true);
            }}
          />
        }
        footer={
          <footer className="border-t border-wine-700/10 bg-ivory-200/55 px-4 py-8 text-center text-xs text-wine-800/85">
            <p className="font-display text-base font-semibold text-wine-950">
              {couple.groom.fullName} &amp; {couple.bride.fullName} · {scheduleMeta.displayDates}
            </p>
            <p className="mt-1">
              With love from {couple.groom.parents} &amp; {couple.bride.parents} ·{' '}
              {scheduleMeta.fullLocation}
            </p>
          </footer>
        }
      >
        <HeroSection
          headingRef={mainHeadingRef}
          isMotionPaused={isMotionPaused}
          isHeroRevealed={isHeroRevealed}
        />

        <CelebrationDaySection
          sectionId="day-one"
          dayNumber={1}
          dateDisplay="15 February 2027"
          dayOfWeek="Monday"
          city={scheduleMeta.fullLocation}
          characterState="walkingTogether"
          events={dayOneEvents}
          theme="garden"
          isMotionPaused={isMotionPaused}
        />

        <CelebrationDaySection
          sectionId="day-two"
          dayNumber={2}
          dateDisplay="16 February 2027"
          dayOfWeek="Tuesday"
          city={scheduleMeta.fullLocation}
          characterState="dancing"
          events={dayTwoEvents}
          theme="festive"
          isMotionPaused={isMotionPaused}
        />

        <VenueSection isMotionPaused={isMotionPaused} />

        <FamilyRsvpSection isMotionPaused={isMotionPaused} />

        <WeddingFinaleSection
          isMotionPaused={isMotionPaused}
          onReplayEntrance={() => setIsEntranceOpen(true)}
        />
      </PageShell>
    </>
  );
}

export default App;
