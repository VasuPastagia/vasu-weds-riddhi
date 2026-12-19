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
import { translateDataText, useLanguage } from '@/context/LanguageContext';
import { getSideSchedule, WEDDING_DATA } from '@/data/wedding';
import { ScrollTrigger } from '@/lib/gsap';
import { getInviteSideFromPath, isKnownInviteRoute } from '@/lib/guestInvite';
import type { InviteSide } from '@/types/wedding';

/**
 * Complete Vasu Weds Riddhi wedding invitation application:
 * - Clean path routing (`/vasu`, `/vasu-sangeet`, `/riddhi`) + fallback selector on `/`
 * - English (default) & Gujarati language switcher
 * - Animated Floral Envelope Entrance
 * - Hero, Side-specific Celebrations, Venues, RSVP & Mandap Finale
 */
export function App() {
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/',
  );
  const [selectedSide, setSelectedSide] = useState<InviteSide | null>(() =>
    typeof window !== 'undefined' ? getInviteSideFromPath(window.location.pathname) : null,
  );
  const [isEntranceOpen, setIsEntranceOpen] = useState(true);
  const [isHeroRevealed, setIsHeroRevealed] = useState(false);
  const [isMotionPaused, setIsMotionPaused] = useState(false);
  const mainHeadingRef = useRef<HTMLHeadingElement>(null);

  const { lang, tr } = useLanguage();
  const { couple, scheduleMeta } = WEDDING_DATA;
  const activeSide: InviteSide = selectedSide ?? 'vasu';
  const schedule = getSideSchedule(activeSide);
  const hasDayOne = schedule.dayOneEvents.length > 0;
  const hasDayTwo = schedule.dayTwoEvents.length > 0;
  const isBrideFirst = activeSide === 'riddhi';
  const allSideCeremonies = [...schedule.dayOneEvents, ...schedule.dayTwoEvents];

  useEffect(() => {
    const handlePopState = () => {
      const nextPath = window.location.pathname;
      setPathname(nextPath);
      setSelectedSide(getInviteSideFromPath(nextPath));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleSelectSide = useCallback((side: InviteSide) => {
    const nextPath = `/${side}${window.location.search}`;
    window.history.pushState({}, '', nextPath);
    setPathname(`/${side}`);
    setSelectedSide(side);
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
    setSelectedSide(null);
  }, []);

  if (!isKnownInviteRoute(pathname)) {
    return <NotFoundPage onReturnHome={handleReturnHome} />;
  }

  const groomFull = translateDataText(couple.groom.fullName, lang);
  const brideFull = translateDataText(couple.bride.fullName, lang);
  const groomParents = translateDataText(couple.groom.parents, lang);
  const brideParents = translateDataText(couple.bride.parents, lang);

  return (
    <>
      {isEntranceOpen ? (
        <FloralEntrance
          selectedSide={selectedSide}
          displayDates={schedule.displayDates}
          onSelectSide={handleSelectSide}
          onRevealStart={handleRevealStart}
          onOpenComplete={handleEntranceComplete}
        />
      ) : null}

      <StoryProgressTracker
        visible={!isEntranceOpen}
        hasDayOne={hasDayOne}
        hasDayTwo={hasDayTwo}
      />

      <PageShell
        inert={isEntranceOpen}
        header={
          <TopBar
            isBrideFirst={isBrideFirst}
            hasDayOne={hasDayOne}
            hasDayTwo={hasDayTwo}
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
              {isBrideFirst ? `${brideFull} & ${groomFull}` : `${groomFull} & ${brideFull}`} ·{' '}
              {translateDataText(schedule.displayDates, lang)}
            </p>
            <p className="mt-1">
              {tr('With love from', 'સ્નેહસભર આમંત્રણ:')}{' '}
              {isBrideFirst
                ? `${brideParents} & ${groomParents}`
                : `${groomParents} & ${brideParents}`}{' '}
              · {translateDataText(scheduleMeta.fullLocation, lang)}
            </p>
          </footer>
        }
      >
        <HeroSection
          headingRef={mainHeadingRef}
          isMotionPaused={isMotionPaused}
          isHeroRevealed={isHeroRevealed}
          side={activeSide}
          displayDates={schedule.displayDates}
          countdownStartIso={schedule.countdownStartIso}
          calendarDates={schedule.calendarDates}
        />

        {hasDayOne ? (
          <CelebrationDaySection
            sectionId="day-one"
            dayNumber={1}
            dateDisplay="15 February 2027"
            dayOfWeek="Monday"
            city={scheduleMeta.fullLocation}
            badgeLabel={
              activeSide === 'vasu-sangeet'
                ? 'Reception & Sangeet · 15 February 2027'
                : undefined
            }
            headingLabel={activeSide === 'vasu-sangeet' ? '15 February 2027' : undefined}
            events={schedule.dayOneEvents}
            theme="garden"
            isMotionPaused={isMotionPaused}
          />
        ) : null}

        {hasDayTwo ? (
          <CelebrationDaySection
            sectionId="day-two"
            dayNumber={2}
            dateDisplay="16 February 2027"
            dayOfWeek="Tuesday"
            city={scheduleMeta.fullLocation}
            badgeLabel={hasDayOne ? undefined : 'Wedding Celebration · 16 February 2027'}
            headingLabel={hasDayOne ? undefined : '16 February 2027'}
            events={schedule.dayTwoEvents}
            theme="festive"
            isMotionPaused={isMotionPaused}
          />
        ) : null}

        <VenueSection isMotionPaused={isMotionPaused} venues={schedule.venues} />

        <FamilyRsvpSection
          key={schedule.side}
          isMotionPaused={isMotionPaused}
          side={schedule.side}
          displayDates={schedule.displayDates}
          ceremonies={allSideCeremonies}
        />

        <WeddingFinaleSection
          isMotionPaused={isMotionPaused}
          isBrideFirst={isBrideFirst}
          onReplayEntrance={() => {
            setIsHeroRevealed(false);
            setIsEntranceOpen(true);
          }}
        />
      </PageShell>
    </>
  );
}

export default App;
