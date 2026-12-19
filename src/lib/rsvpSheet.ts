export interface RsvpSubmissionPayload {
  submittedAt: string;
  side: string;
  guestName: string;
  phone: string;
  attendance: 'attending' | 'declining';
  guestCount: number;
  events: string;
  wishes: string;
  source: string;
}

export interface RsvpSheetResult {
  synced: boolean;
  reason?: 'unconfigured' | 'network-error' | 'script-error';
}

const RSVP_WEBHOOK_URL = import.meta.env.RSVP_SHEET_WEBHOOK_URL?.trim() ?? '';

/**
 * Posts a guest RSVP payload to the deployed Google Apps Script Web App
 * connected to the couple's Google Sheet.
 *
 * Uses `text/plain;charset=utf-8` (a CORS-safelisted simple request) so the
 * browser skips preflight OPTIONS while still reading the JSON `{ ok: true }`
 * response from Apps Script.
 */
export async function submitRsvpToGoogleSheet(
  payload: RsvpSubmissionPayload,
): Promise<RsvpSheetResult> {
  if (!RSVP_WEBHOOK_URL) {
    return { synced: false, reason: 'unconfigured' };
  }

  try {
    const response = await fetch(RSVP_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return { synced: false, reason: 'script-error' };
    }

    const result = (await response.json()) as { ok?: boolean };
    if (!result?.ok) {
      return { synced: false, reason: 'script-error' };
    }

    return { synced: true };
  } catch {
    return { synced: false, reason: 'network-error' };
  }
}
