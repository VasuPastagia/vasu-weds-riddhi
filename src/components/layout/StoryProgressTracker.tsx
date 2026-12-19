import { useEffect, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface StoryProgressTrackerProps {
  visible: boolean;
  hasDayOne: boolean;
  hasDayTwo: boolean;
}

/**
 * Scroll-linked botanical story progress bar & floating chapter navigator
 * so guests can see where they are in the invitation and jump to any chapter.
 */
export function StoryProgressTracker({
  visible,
  hasDayOne,
  hasDayTwo,
}: StoryProgressTrackerProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { tr } = useLanguage();
  const [scrollPercent, setScrollPercent] = useState(0);
  const [activeId, setActiveId] = useState<string>('hero');

  const chapters =
    hasDayOne && hasDayTwo
      ? ([
          { id: 'hero', label: tr('Welcome', 'સ્વાગત') },
          { id: 'day-one', label: tr('Day 1', 'દિવસ ૧') },
          { id: 'day-two', label: tr('Day 2', 'દિવસ ૨') },
          { id: 'venue', label: tr('Venues', 'સ્થળ') },
          { id: 'family-rsvp', label: tr('RSVP', 'જવાબ') },
          { id: 'finale', label: tr('Mandap', 'મંડપ') },
        ] as const)
      : ([
          { id: 'hero', label: tr('Welcome', 'સ્વાગત') },
          { id: hasDayOne ? 'day-one' : 'day-two', label: tr('Event', 'પ્રસંગ') },
          { id: 'venue', label: tr('Venue', 'સ્થળ') },
          { id: 'family-rsvp', label: tr('RSVP', 'જવાબ') },
          { id: 'finale', label: tr('Mandap', 'મંડપ') },
        ] as const);

  useEffect(() => {
    if (!visible) return;

    const updateProgress = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0;
      setScrollPercent(pct);

      const triggerY = window.scrollY + window.innerHeight * 0.35;
      let current: string = chapters[0].id;
      for (const ch of chapters) {
        const el = document.getElementById(ch.id);
        if (el && el.offsetTop <= triggerY) {
          current = ch.id;
        }
      }
      setActiveId(current);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [visible, hasDayOne, hasDayTwo]);

  if (!visible) return null;

  const handleJump = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <nav
      aria-label="Invitation chapters"
      className="fixed bottom-3 left-1/2 z-40 w-[calc(100%-1rem)] max-w-md -translate-x-1/2 rounded-full border border-wine-700/15 bg-ivory-50/95 px-2 py-1.5 shadow-card backdrop-blur-md sm:w-[calc(100%-1.5rem)] sm:px-3"
    >
      <div
        aria-hidden="true"
        className="mx-2 mb-1 h-0.5 overflow-hidden rounded-full bg-wine-700/10"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-marigold-400 via-wine-700 to-sage-500 transition-[width] duration-150"
          style={{ width: `${scrollPercent}%` }}
        />
      </div>

      <ul
        className={`grid items-center gap-0.5 text-center ${
          chapters.length === 6 ? 'grid-cols-6' : 'grid-cols-5'
        }`}
      >
        {chapters.map((ch) => {
          const isActive = activeId === ch.id;
          return (
            <li key={ch.id} className="min-w-0">
              <button
                type="button"
                onClick={() => handleJump(ch.id)}
                className={`inline-flex min-h-[30px] w-full items-center justify-center whitespace-nowrap rounded-full px-1 py-1 text-[11px] font-semibold transition-colors sm:px-2 sm:text-xs ${
                  isActive
                    ? 'bg-wine-700 text-ivory-50 shadow-sm'
                    : 'text-wine-800 hover:bg-blush-100/70'
                }`}
              >
                {ch.label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
