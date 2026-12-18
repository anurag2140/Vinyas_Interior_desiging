/**
 * Vinyas Interiors - lead receiver (Google Sheet + optional instant email alert)
 *
 * SETUP (about 5 minutes)
 * 1. Create a new Google Sheet (name it "Vinyas Leads").
 * 2. In the sheet: Extensions > Apps Script. Delete the sample code and paste this whole file.
 * 3. Optional: put your email in NOTIFY_EMAIL below to get an alert for every lead.
 * 4. Click Deploy > New deployment > gear icon > Web app.
 *      Execute as: Me
 *      Who has access: Anyone
 *    Click Deploy, then Authorize access (Advanced > Go to project > Allow).
 * 5. Copy the Web app URL (it ends with /exec) and send it to the person maintaining the website.
 *
 * AFTER YOU EDIT THIS CODE: Deploy > Manage deployments > pencil icon > Version: New version > Deploy.
 * The URL stays the same. If you skip this, the old code keeps running.
 */

const NOTIFY_EMAIL = '';          // e.g. 'you@yourcompany.com'. Separate several with commas. Leave '' for no email.
const SHEET_NAME = 'Leads';       // the tab where leads are written (created if missing)
const SECRET = '';                // optional. If set, the site must send the same value as "token" (see CONFIG.extraFields)

/* Columns filled by the website, then columns you fill by hand to track each lead. */
const COLUMNS = ['submitted_at', 'name', 'phone', 'whatsapp_link', 'interest', 'ceiling', 'message', 'quiz', 'source', 'variant', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'gclid', 'page', 'referrer', 'id'];
const TRACKING_COLUMNS = ['status', 'quote_sent', 'job_value', 'notes'];

function doGet() {
  return ContentService.createTextOutput('Vinyas lead receiver is running');
}

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (SECRET && p.token !== SECRET) return ContentService.createTextOutput('denied');
  const name = String(p.name || '').trim();
  const phone = String(p.phone || '').replace(/\D/g, '').slice(-10);
  if (!name || phone.length !== 10) return ContentService.createTextOutput('ignored');

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = getSheet_();
    // The same lead can arrive twice (the site retries). Skip a repeat of the same id.
    if (p.id && sh.getLastRow() > 1) {
      const idCol = COLUMNS.indexOf('id') + 1;
      const ids = sh.getRange(2, idCol, sh.getLastRow() - 1, 1).getValues();
      for (var i = 0; i < ids.length; i++) if (ids[i][0] === p.id) return ContentService.createTextOutput('duplicate');
    }
    const row = COLUMNS.map(function (c) {
      if (c === 'submitted_at') return formatTime_(p.submitted_at);
      if (c === 'phone') return phone;
      if (c === 'whatsapp_link') return 'https://wa.me/91' + phone;
      return p[c] || '';
    });
    const next = sh.getLastRow() + 1;
    sh.getRange(next, COLUMNS.indexOf('phone') + 1).setNumberFormat('@');   // keep the number as text
    sh.getRange(next, 1, 1, row.length).setValues([row]);
    if (NOTIFY_EMAIL) notify_(p, name, phone);
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput('ok');
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    const header = COLUMNS.concat(TRACKING_COLUMNS);
    sh.getRange(1, 1, 1, header.length).setValues([header]).setFontWeight('bold').setBackground('#f3e9d2');
    sh.setFrozenRows(1);
  }
  return sh;
}

function formatTime_(iso) {
  const d = iso ? new Date(iso) : new Date();
  return Utilities.formatDate(isNaN(d.getTime()) ? new Date() : d, 'Asia/Kolkata', 'dd MMM yyyy, HH:mm');
}

function notify_(p, name, phone) {
  try {
    MailApp.sendEmail(NOTIFY_EMAIL, 'New lead: ' + name + ' (' + (p.source || 'website') + ')',
      'Name: ' + name + '\nPhone: +91 ' + phone + '\nNeeds: ' + (p.ceiling || p.interest || '') +
      '\nDetails: ' + (p.quiz || p.message || '') + '\nSource: ' + (p.source || '') +
      '\nCampaign: ' + (p.utm_campaign || '') + '  Keyword: ' + (p.utm_term || '') +
      '\nPage: ' + (p.page || '') + '\n\nWhatsApp: https://wa.me/91' + phone);
  } catch (err) { /* an email problem must never lose the lead */ }
}
