/**
 * Aj & Dior — RSVP receiver
 *
 * Deploy: Extensions → Apps Script → paste this in → Deploy → Web app
 *  - Execute as: Me
 *  - Who has access: Anyone
 *
 * Then paste the resulting /exec URL into /lib/content.ts → rsvp.webhookUrl
 */

// TODO: edit these two email addresses.
var NOTIFY_EMAILS = ['aj@example.com', 'dior@example.com'];

var HEADERS = [
  'receivedAt', 'fullName', 'email', 'mobile',
  'attending', 'partySize', 'guestNames', 'events',
  'dietary', 'song', 'room', 'note'
];

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];

    // Ensure header row exists
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
    }

    var row = [
      new Date(),
      data.fullName || '',
      data.email || '',
      data.mobile || '',
      data.attending || '',
      data.partySize || '',
      data.guestNames || '',
      Array.isArray(data.events) ? data.events.join(', ') : (data.events || ''),
      data.dietary || '',
      data.song || '',
      data.room || '',
      data.note || ''
    ];
    sheet.appendRow(row);

    // Email notification
    var subject = 'A new reply from ' + (data.fullName || 'a guest');
    var body =
      'A reply has arrived.\n\n' +
      HEADERS.map(function (h, i) { return h + ': ' + (row[i] || ''); }).join('\n');

    NOTIFY_EMAILS.forEach(function (addr) {
      try { MailApp.sendEmail(addr, subject, body); } catch (err) { /* ignore */ }
    });

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, message: 'aj-dior rsvp endpoint' }))
    .setMimeType(ContentService.MimeType.JSON);
}
