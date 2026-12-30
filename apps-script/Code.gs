/**
 * Student Leader attendance writer for the SPOH 2027 Tour Guide web app.
 *
 * Deploy (once, from the SP/Google account that OWNS the three attendance sheets):
 *   1. The Day 0 / Day 1 / Day 2 attendance files must be native Google Sheets
 *      (File > Save as Google Sheets if they are still uploaded .xlsx files) and the
 *      IDs below must be the IDs of those Google Sheets.
 *   2. script.google.com > New project > paste this file > Deploy > New deployment >
 *      type "Web app" > Execute as: Me > Who has access: Anyone > Deploy.
 *   3. Copy the web app URL (ends in /exec) into data-signup.js as `writeUrl`.
 *
 * It only ever writes: "No of Students" (column G) and "No of Teachers" (column H) of the
 * "Sec Tour" tab (row matched by S/N and school name), and the Audience cell (column C) of
 * the "Figures" tab's school-talk rows (row matched by talk label and time).
 */
var PASSWORD = '8888';
var SEC_SHEETS = {
  '2027-01-06': '1DwrEnaguLsDSlPvjPFYvE-PB4mXkCH5r9KfehocLjtg', // Day 0, Wed 6 Jan
  '2027-01-07': '1E382TmwE0e2MHgF0fLw2eU1uC3uSq81ayrGnBNiacDk', // Day 1, Thu 7 Jan
  '2027-01-08': '1HwiyNOvhrO1V58uQFQiwa8s1Ge1G7GEJPIEVALIwH7Q'  // Day 2, Fri 8 Jan
};

var PUBLIC_SHEETS = {
  '2027-01-07': '1E382TmwE0e2MHgF0fLw2eU1uC3uSq81ayrGnBNiacDk', // Day 1, Thu 7 Jan
  '2027-01-08': '1HwiyNOvhrO1V58uQFQiwa8s1Ge1G7GEJPIEVALIwH7Q', // Day 2, Fri 8 Jan
  '2027-01-09': '1W09puGe9KWEuPwk1D2BWL98ivwV05AVXuMFVeawg8uw'  // Day 3, Sat 9 Jan
};

function doGet() { return reply({ ok: true, message: 'Attendance writer is running.' }); }

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var b = JSON.parse(e.postData.contents);
    if (String(b.password) !== PASSWORD) return reply({ ok: false, error: 'Wrong password.' });
    if (b.action === 'setTalkAudience') return setTalkAudience(b, lock);
    if (b.action !== 'setSecAttendance') return reply({ ok: false, error: 'Unknown action.' });
    var id = SEC_SHEETS[b.date];
    if (!id) return reply({ ok: false, error: 'No sheet for that date.' });
    var students = parseCount(b.students), teachers = parseCount(b.teachers);
    if (students === undefined || teachers === undefined) return reply({ ok: false, error: 'Counts must be whole numbers (or blank).' });

    lock.waitLock(15000);
    var sh = SpreadsheetApp.openById(id).getSheetByName('Sec Tour');
    var last = sh.getLastRow();
    var vals = sh.getRange(4, 1, Math.max(last - 3, 1), 2).getValues();
    var row = -1;
    for (var i = 0; i < vals.length; i++) {
      if (String(vals[i][0]) === String(b.sn) && String(vals[i][1]).trim() === String(b.school).trim()) { row = 4 + i; break; }
    }
    if (row < 0) return reply({ ok: false, error: 'Group not found in the sheet.' });
    sh.getRange(row, 7).setValue(students);   // G: actual students
    sh.getRange(row, 8).setValue(teachers);   // H: actual teachers
    SpreadsheetApp.flush();
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (x) { /* not held */ }
  }
}

function setTalkAudience(b, lock) {
  var id = PUBLIC_SHEETS[b.date];
  if (!id) return reply({ ok: false, error: 'No sheet for that date.' });
  var audience = parseCount(b.audience);
  if (audience === undefined) return reply({ ok: false, error: 'Audience must be a whole number (or blank).' });
  lock.waitLock(15000);
  var sh = SpreadsheetApp.openById(id).getSheetByName('Figures');
  var disp = sh.getRange(10, 1, 15, 2).getDisplayValues(); // rows 10-24, columns A:B
  var want = String(b.time).substring(0, 5);
  var row = -1;
  for (var i = 0; i < disp.length; i++) {
    if (String(disp[i][0]).trim() === String(b.label).trim() && String(disp[i][1]).trim().substring(0, 5).replace(/^(\d):/, '0$1:') === want) { row = 10 + i; break; }
  }
  if (row < 0) return reply({ ok: false, error: 'Talk not found in the sheet.' });
  sh.getRange(row, 3).setValue(audience);
  SpreadsheetApp.flush();
  return reply({ ok: true });
}

function parseCount(v) {
  if (v === '' || v === null || v === undefined) return '';
  var n = Number(v);
  return (isFinite(n) && n >= 0 && Math.floor(n) === n) ? n : undefined;
}
function reply(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
