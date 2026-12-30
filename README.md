# SPOH 2027 — Engineering Tour Guide

A single-page site for student ambassadors guiding SPOH 2027 Engineering tours.
Pick **Public** or **Sec School**, then a Discovery group, then your assigned
sub-group, to get that sub-group's full script: tour info, step-by-step
notes/venue/timing, "Action" and "Walk & Talk" prompts, and the shared FAQ
(courses + beyond the classroom).

Vanilla HTML/CSS/JS — no build step, no backend. Open `index.html` directly,
or serve the folder with any static file server.

## Files

- `index.html` — page shell, loads the Google Fonts, then the data and app
  scripts.
- `styles.css` — all styling (dark theme, pill nav, tinted cards).
- `data-structure.js` — hand-authored navigation hierarchy: guide type →
  Discovery group → sub-group, each sub-group pointing at a key in
  `data-scripts.js`. Based on `SPOH2027_Engineering_Tours_Overview.pdf`
  (SPOH27 ENGG Plan v5.1).
- `data-scripts.js` — **auto-generated** from the supplied
  `SPOH2027_Tour_Scripts.zip` docx files (one script per sub-group, 16
  total). Do not hand-edit this file.
- `app.js` — the hash router and all page rendering.

## Updating the scripts

If the tour scripts change (new docx files from the planning team), the
content in `data-scripts.js` needs to be regenerated from the new docx
files using a docx → pandoc-JSON → structured-JSON parser (ask Claude to
redo this, pointing it at the new files — the parsing logic handles the
"Dates/Tour Size/.../Route" metadata lines, the "Ambassador Quick Notes"
bullet list, the step table (Sequence / Notes / Venue), and the trailing
"Additional Info for Ambassadors" FAQ sections).

If the tour **structure** changes (new/renamed Discovery groups or
sub-groups, different routes through them), edit `data-structure.js`
directly — it's plain, readable JS objects.

## In-browser edit mode

Click **✎ Edit** in the header (password `ENGG$888` — a casual click-guard,
not real auth, same as this password being visible in `app.js`) to make
most on-page text directly retypable: facts, Ambassador Quick Notes, every
step's venue/time/action/walk-&-talk/bullet text, FAQ headings/items, and
each sub-group's "stop" label on the group-picker page. Click any
dashed-outline text, retype it, then click elsewhere to save.

Edits auto-save to that browser's `localStorage` only — they don't reach
other visitors or the deployed site. A floating panel while editing shows
live, paste-ready text for every change made so far; copy it into
`data-structure.js` (for a "stop" change) or `data-scripts.js` (for
anything else, replacing that key's whole JSON block) and push, to make an
edit the new default for everyone. "Reset all edits (this browser)" clears
every saved override in that browser and reloads.

## Booth assignments

As of the 2026-12-09 script update, every sub-group's 2 SP I&I booths are
confirmed (see `SPOH2027_IandI_Booth_Assignment.xlsx`, Status column reads
"Done" for all 16 rows) and the scripts show the real booth number + project
title for each. If a booth is reassigned later, update the relevant step's
text in the source docx and regenerate `data-scripts.js`.

## I&I booths per day

`data-ii-days.js` holds each event day's (6, 7, 8, 9 Jan 2027) I&I booths for every tour. The page picks the day from today's Singapore date and shows it in the header and on the front page; off-event dates show Day 1's configuration. After unlocking **✎ Edit**, the "I&I test date" picker overrides the day (this browser only; the header badge turns red "TEST") — pick "Auto" to go back.

## Student Leader attendance entry

The 🎓 **Student Leader** button (password `8888`) turns the "Actual students / Actual teachers" cells of the Secondary School Tour Info box into inputs; numbers are written to the Google Sheet when you exit the mode through the Apps Script web app in `apps-script/Code.gs` (setup steps are in that file's header), and the box reads the same sheet back. Until `writeUrl` is filled in `data-signup.js`, the inputs show "saving is not set up yet". The password is a casual gate only — it is visible in this site's source.
