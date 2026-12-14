/**
 * Vinyas Interiors - lead receiver (Google Sheet + instant email alert)
 * 1. Create a Google Sheet. Extensions > Apps Script. Paste this file.
 * 2. Set NOTIFY_EMAIL below. Deploy > New deployment > Web app.
 *    Execute as: Me. Who has access: Anyone. Copy the Web app URL.
 * 3. Paste that URL into CONFIG.endpoint in assets/js/app.js.
 */
const NOTIFY_EMAIL = 'you@example.com';
const COLUMNS = ['submitted_at','name','phone','interest','ceiling','message','quiz','source','page','utm_source','utm_medium','utm_campaign','utm_term','variant','gclid','referrer','id'];

function doPost(e) {
  const p = e.parameter || {};
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sh.getLastRow() === 0) sh.appendRow(COLUMNS);
  sh.appendRow(COLUMNS.map(function (c) { return p[c] || ''; }));
  try {
    MailApp.sendEmail(NOTIFY_EMAIL, 'New lead: ' + (p.name || '') + ' (' + (p.source || 'website') + ')',
      'Name: ' + p.name + '\nPhone: +91 ' + p.phone + '\nNeeds: ' + (p.ceiling || p.interest || '') +
      '\nDetails: ' + (p.quiz || p.message || '') + '\nSource: ' + p.source + '\nPage: ' + p.page +
      '\n\nWhatsApp: https://wa.me/91' + p.phone);
  } catch (err) {}
  return ContentService.createTextOutput('ok');
}
