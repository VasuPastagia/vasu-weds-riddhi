/**
 * Google Apps Script Web App for Vasu Weds Riddhi RSVP
 * Target Google Sheet ID: 12SqbDvHyYkTpaeYWNrVlPyoK0SsZQPTsawcGYvMTlsI
 *
 * Setup:
 * 1. Open the Google Sheet -> Extensions -> Apps Script.
 * 2. Paste this code and click Save.
 * 3. Click Deploy -> New deployment -> Web app:
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Copy the Web app URL (ends with /exec) and set it as
 *    RSVP_SHEET_WEBHOOK_URL in Vercel / .env.local.
 */

var SHEET_ID = '12SqbDvHyYkTpaeYWNrVlPyoK0SsZQPTsawcGYvMTlsI';

function doPost(e) {
  try {
    var lock = LockService.getScriptLock();
    lock.waitLock(10000);

    var ss = SpreadsheetApp.openById(SHEET_ID);
    var sheet = ss.getSheets()[0];

    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Submitted At',
        'Side',
        'Guest Name',
        'Phone / WhatsApp',
        'Attendance',
        'Guest Count',
        'Celebrations Attending',
        'Wishes / Blessings',
        'Source',
      ]);
      sheet.getRange(1, 1, 1, 9).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }

    var raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    var data = JSON.parse(raw);

    sheet.appendRow([
      data.submittedAt || new Date().toISOString(),
      data.side || '',
      data.guestName || '',
      data.phone || '',
      data.attendance || '',
      data.guestCount || 0,
      data.events || '',
      data.wishes || '',
      data.source || 'vasu-weds-riddhi',
    ]);

    lock.releaseLock();

    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(
      ContentService.MimeType.JSON,
    );
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) }),
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

