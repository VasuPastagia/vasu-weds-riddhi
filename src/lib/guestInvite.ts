import type { InviteSide } from '@/types/wedding';

const MAX_GUEST_NAME_LENGTH = 60;

/**
 * Reads an optional invitee name from the URL query string (`?to=`, `?guest=`, or `?name=`)
 * so the couple can send personalized invitation links (e.g., `/vasu?to=Patel+Family`).
 */
export function getInvitedGuestName(): string | null {
  if (typeof window === 'undefined') return null;

  const params = new URLSearchParams(window.location.search);
  const raw = params.get('to') ?? params.get('guest') ?? params.get('name');
  if (!raw) return null;

  const cleaned = raw.replace(/\s+/g, ' ').trim().slice(0, MAX_GUEST_NAME_LENGTH);
  return cleaned.length > 0 ? cleaned : null;
}

/**
 * Resolves the invitation side from clean path routes:
 * - `/vasu` -> all Vasu side functions (Day 1 & Day 2)
 * - `/vasu-sangeet` (or `/sangeet`, `/reception`) -> Reception & Sangeet only
 * - `/riddhi` -> Riddhi side Hast Melap only
 * Returns `null` on bare `/` so the fallback selector can prompt the guest.
 */
export function getInviteSideFromPath(pathname: string): InviteSide | null {
  const normalized = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (normalized === '/vasu') return 'vasu';
  if (normalized === '/vasu-sangeet' || normalized === '/sangeet' || normalized === '/reception') {
    return 'vasu-sangeet';
  }
  if (normalized === '/riddhi') return 'riddhi';
  return null;
}

/**
 * Checks whether the current URL pathname is a valid invitation route.
 */
export function isKnownInviteRoute(pathname: string): boolean {
  const normalized = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  return (
    normalized === '/' ||
    normalized === '/index.html' ||
    normalized === '/vasu' ||
    normalized === '/vasu-sangeet' ||
    normalized === '/sangeet' ||
    normalized === '/reception' ||
    normalized === '/riddhi'
  );
}
