/**
 * VOW-ERA — Lead capture (Google Apps Script web app)
 * Receives project briefs from the website, appends them to a Google Sheet and emails a notification.
 *
 * Setup (once, ~3 minutes, from the Google account that should own the leads):
 * 1. Sheet "VOW-ERA Leads" already exists (SHEET_ID below).
 * 2. script.google.com → New project → paste this file → Save.
 * 3. Deploy → New deployment → type "Web app"
 *      Execute as: Me
 *      Who has access: Anyone
 *    → Deploy → Authorize → copy the Web app URL (ends with /exec).
 * 4. Put that URL in build/build.py → FORM_ENDPOINT = "https://script.google.com/macros/s/…/exec"
 *    then run: python3 build/build.py
 */
const NOTIFY_EMAIL = "ziaad.taarek90@gmail.com";
const SHEET_ID = "19V29AoP0s564aHYhFKhKydS0-0yFFRiX08ustW9D7Vg"; // "VOW-ERA Leads" in baashmaarketer@gmail.com Drive
const COLUMNS = ["timestamp","lang","name","email","brand","industry","links","about","goals","goalsOther","services",
                 "age","loc","interests","aud","styles","refs","budget","time","notes","page"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.tryLock(10000);
  try {
    const data = JSON.parse(e.postData.contents || "{}");
    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(COLUMNS);
    data.timestamp = new Date();
    // basic spam guard
    if (!data.email || !/^\S+@\S+\.\S+$/.test(String(data.email))) return out({ok:false});
    sheet.appendRow(COLUMNS.map(k => sanitize(data[k])));
    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      replyTo: String(data.email),
      subject: "New VOW-ERA brief — " + sanitize(data.brand) + " (" + sanitize(data.budget) + ")",
      body: String(data.summary || JSON.stringify(data, null, 2))
    });
    return out({ok:true});
  } finally {
    lock.releaseLock();
  }
}
function sanitize(v) {            // prevent spreadsheet formula injection
  const s = v === undefined || v === null ? "" : String(v);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
