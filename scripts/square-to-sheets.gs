/**
 * Square to Google Sheets: free starter script from awesome-ai-dashboards
 * https://github.com/NoMathDash/awesome-ai-dashboards
 *
 * What it does
 *   Pulls your Square payments into a "Square Payments" tab, then keeps it
 *   current every hour. No exporting, no typing numbers in.
 *
 * Setup (about 5 minutes)
 *   1. Open a Google Sheet > Extensions > Apps Script. Paste this file in. Save.
 *   2. Get a Square access token: developer.squareup.com > Applications > your app >
 *      Production > Access token. Treat it like a password.
 *   3. In Apps Script: Project Settings (gear) > Script Properties > Add property
 *      Name: SQUARE_ACCESS_TOKEN   Value: your token
 *      Never paste the token into the code.
 *   4. Pick "setup" in the function menu and click Run. Approve the permissions.
 *      It loads the last 90 days and turns on the hourly refresh.
 *
 * Then ask ChatGPT, Claude or Gemini to build the dashboard tab on top of
 * "Square Payments". Prompts for that: https://nomathdash.ai
 *
 * Want it done for you, with orders, items, refunds and staff?
 * Dashboards in a Week: https://nomathdash.ai/#done-for-you
 *
 * MIT License. Not affiliated with Square.
 */

const SQ_TAB = 'Square Payments';
const SQ_HEADERS = ['Payment ID', 'Date', 'Time', 'Location ID', 'Status', 'Source',
  'Amount', 'Tip', 'Total', 'Refunded', 'Currency', 'Receipt #'];
const SQ_BACKFILL_DAYS = 90;
const SQ_API = 'https://connect.squareup.com/v2/payments';
const SQ_VERSION = '2024-01-18';

/** Run once: creates the tab, loads history, schedules the hourly refresh. */
function setup() {
  sheet_();
  const since = new Date(Date.now() - SQ_BACKFILL_DAYS * 864e5);
  syncPayments_(since);
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === 'refresh')
    .forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('refresh').timeBased().everyHours(1).create();
}

/** Runs every hour. Re-reads the last 3 days so late tips and refunds update. */
function refresh() {
  syncPayments_(new Date(Date.now() - 3 * 864e5));
}

function syncPayments_(since) {
  const token = PropertiesService.getScriptProperties().getProperty('SQUARE_ACCESS_TOKEN');
  if (!token) throw new Error('Add SQUARE_ACCESS_TOKEN in Project Settings > Script Properties.');
  const tz = Session.getScriptTimeZone();
  const sh = sheet_();

  // Existing rows by Payment ID, so a re-sync updates instead of duplicating.
  const last = sh.getLastRow();
  const ids = last > 1 ? sh.getRange(2, 1, last - 1, 1).getValues().map(r => String(r[0])) : [];
  const rowOf = new Map(ids.map((id, i) => [id, i + 2]));

  let cursor = '';
  const fresh = [];
  do {
    const q = 'begin_time=' + encodeURIComponent(since.toISOString()) +
      '&sort_order=ASC&limit=100' + (cursor ? '&cursor=' + encodeURIComponent(cursor) : '');
    const res = UrlFetchApp.fetch(SQ_API + '?' + q, {
      headers: { Authorization: 'Bearer ' + token, 'Square-Version': SQ_VERSION },
      muteHttpExceptions: true
    });
    if (res.getResponseCode() !== 200) {
      throw new Error('Square said ' + res.getResponseCode() + ': ' + res.getContentText().slice(0, 300));
    }
    const body = JSON.parse(res.getContentText());
    (body.payments || []).forEach(p => {
      const when = new Date(p.created_at);
      const money = m => (m && m.amount ? m.amount / 100 : 0);
      const row = [
        p.id,
        Utilities.formatDate(when, tz, 'yyyy-MM-dd'),
        Utilities.formatDate(when, tz, 'HH:mm'),
        p.location_id || '',
        p.status || '',
        p.source_type || '',
        money(p.amount_money),
        money(p.tip_money),
        money(p.total_money),
        money(p.refunded_money),
        (p.total_money && p.total_money.currency) || '',
        p.receipt_number || ''
      ];
      if (rowOf.has(p.id)) sh.getRange(rowOf.get(p.id), 1, 1, row.length).setValues([row]);
      else fresh.push(row);
    });
    cursor = body.cursor || '';
  } while (cursor);

  if (fresh.length) sh.getRange(sh.getLastRow() + 1, 1, fresh.length, SQ_HEADERS.length).setValues(fresh);
  sh.getRange('G:J').setNumberFormat('$#,##0.00');
}

function sheet_() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(SQ_TAB);
  if (!sh) {
    sh = ss.insertSheet(SQ_TAB);
    sh.getRange(1, 1, 1, SQ_HEADERS.length).setValues([SQ_HEADERS]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}
