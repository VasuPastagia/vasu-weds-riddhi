const MAX_GUEST_NAME_LENGTH = 60;

/**
 * Reads an optional invitee name from the URL query string (`?to=`, `?guest=`, or `?name=`)
 * so the couple can send personalized invitation links (e.g., `?to=Patel+Family`).
 */
export function getInvitedGuestName(): string | null {
  if (typeof window === 'undefined') return null;

  const params = new URLSearchParams(window.location.search);
  const raw = params.get('to') ?? params.get('guest') ?? params.get('name');
  if (!raw) return null;

  const cleaned = raw.replace(/\s+/g, ' ').trim().slice(0, MAX_GUEST_NAME_LENGTH);
  return cleaned.length > 0 ? cleaned : null;
}
