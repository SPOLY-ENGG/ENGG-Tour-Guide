# SPOH 2027 — Engineering Tour Guide

A single-page site for student ambassadors guiding SPOH 2027 Engineering tours.
Pick **Public** or **Sec School**, then a Discovery group, then your assigned
sub-group, to get that sub-group's full script: tour info, step-by-step
notes/venue/timing, "Action" and "Walk & Talk" prompts, the shared FAQ
(courses + beyond the classroom), and a QR code linking back to that page.

Vanilla HTML/CSS/JS — no build step, no backend. Open `index.html` directly,
or serve the folder with any static file server.

## Files

- `index.html` — page shell, loads the Google Fonts, the QR library (CDN),
  then the data and app scripts.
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

## Booth assignments

As of SPOH27 ENGG Plan v5.1, every sub-group's 2 SP I&I booths are still
**TBC** (see `SPOH2027_IandI_Booth_Assignment.xlsx`) — the scripts show
this as a highlighted "[booth no. / project title TBC]" placeholder.
Once booths are confirmed, update the relevant step's text in the source
docx and regenerate `data-scripts.js`.

## QR code

Each script page's QR code currently encodes **that page's own URL**, so
a guide can show it to a visitor who wants to pull the same tour info up
on their own phone afterward. If you'd rather it link somewhere else
(e.g. a registration page, the main course info site), change the `url`
variable in `renderQr()` in `app.js`.
