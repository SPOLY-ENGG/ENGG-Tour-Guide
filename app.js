(function () {
  var appEl = document.getElementById('app');
  var STRUCTURE = window.TOUR_STRUCTURE;
  var SCRIPTS = window.TOUR_SCRIPTS;
  var II_MAP = window.II_MAP;
  var II_DAYS = window.II_DAYS;
  var DAY_OVERRIDE_KEY = 'etg.dayOverride.v1';

  var EDIT_PASSWORD = 'ENGG$888';
  var STRUCT_STORAGE_KEY = 'etg.edits.structure.v1';
  var SCRIPT_STORAGE_KEY = 'etg.edits.scripts.v1';
  var editUnlocked = false;

  var editToggleBtn = document.getElementById('editToggleBtn');
  var editPanel = document.getElementById('editPanel');
  var editPanelBody = document.getElementById('editPanelBody');
  var editPanelCloseBtn = document.getElementById('editPanelCloseBtn');
  var editResetBtn = document.getElementById('editResetBtn');

  function loadJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }
  function saveJSON(key, obj) {
    try { localStorage.setItem(key, JSON.stringify(obj)); } catch (e) { /* ignore */ }
  }

  var structOverrides = loadJSON(STRUCT_STORAGE_KEY, {});
  var scriptOverrides = loadJSON(SCRIPT_STORAGE_KEY, {});

  // Apply any saved edits over the shipped defaults before the first render.
  Object.keys(structOverrides).forEach(function (k) {
    var parts = k.split('/');
    var t = STRUCTURE[parts[0]];
    if (!t) return;
    var g = t.groups.filter(function (x) { return x.id === parts[1]; })[0];
    if (!g) return;
    var sg = g.subgroups.filter(function (x) { return x.id === parts[2]; })[0];
    if (!sg) return;
    sg.stop = structOverrides[k];
  });
  Object.keys(scriptOverrides).forEach(function (k) {
    if (SCRIPTS[k]) SCRIPTS[k] = scriptOverrides[k];
  });

  function saveStructureOverride(typeId, groupId, subId, stop) {
    structOverrides[typeId + '/' + groupId + '/' + subId] = stop;
    saveJSON(STRUCT_STORAGE_KEY, structOverrides);
  }
  function saveScriptOverride(key, script) {
    scriptOverrides[key] = script;
    saveJSON(SCRIPT_STORAGE_KEY, scriptOverrides);
  }


  // ---- Event day: auto from today's Singapore date, or an admin test override ----
  function sgToday() {
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Singapore' }).format(new Date());
  }
  function sgMinutes() {
    var parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Singapore', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
    var h = 0, m = 0;
    parts.forEach(function (p) { if (p.type === 'hour') h = +p.value % 24; if (p.type === 'minute') m = +p.value; });
    return h * 60 + m;
  }
  function dayByDate(date) {
    return II_DAYS.days.filter(function (d) { return d.date === date; })[0] || null;
  }
  function sessionById(day, id) {
    return day.sessions.filter(function (x) { return x.id === id; })[0] || null;
  }
  // The session running now: the last one whose start time has passed.
  function autoSession(day) {
    var now = sgMinutes(), cur = day.sessions[0];
    day.sessions.forEach(function (x) { if (x.from <= now) cur = x; });
    return cur;
  }
  function getDayOverride() {
    try { return localStorage.getItem(DAY_OVERRIDE_KEY) || ''; } catch (e) { return ''; }
  }
  function setDayOverride(value) {
    try {
      if (value) localStorage.setItem(DAY_OVERRIDE_KEY, value);
      else localStorage.removeItem(DAY_OVERRIDE_KEY);
    } catch (e) { /* ignore */ }
  }
  // { day, session, mode: 'test' | 'auto' | 'offday' } — day is always a configured
  // day (off-event dates fall back to Day 1's first session). A test override is
  // "date|sessionId".
  function resolveDay() {
    var ov = getDayOverride().split('|');
    var oday = dayByDate(ov[0]);
    if (oday) return { day: oday, session: sessionById(oday, ov[1]) || oday.sessions[0], mode: 'test' };
    var today = dayByDate(sgToday());
    if (today) return { day: today, session: autoSession(today), mode: 'auto' };
    return { day: II_DAYS.days[0], session: II_DAYS.days[0].sessions[0], mode: 'offday' };
  }
  function sessionSuffix(r) {
    return r.day.sessions.length > 1 ? ' · ' + r.session.label : '';
  }
  function dayText(r) {
    var d = r.day;
    if (r.mode === 'test') return 'TEST · ' + d.label + ' · ' + d.short + sessionSuffix(r);
    if (r.mode === 'offday') return 'Not an event day · showing ' + d.label + ' (' + d.short + ')' + sessionSuffix(r);
    return 'Today: ' + d.label + ' · ' + d.short + sessionSuffix(r);
  }
  function renderDayBadge() {
    var r = resolveDay();
    var el = document.getElementById('dayBadge');
    el.textContent = '📅 ' + dayText(r);
    document.querySelectorAll('[data-type-pill]').forEach(function (a) {
      a.hidden = !typeRunsToday(a.getAttribute('data-type-pill'));
    });
    el.className = 'day-badge' + (r.mode === 'test' ? ' is-test' : '') + (r.mode === 'offday' ? ' is-off' : '');
  }
  function typeRunsToday(typeId) {
    return resolveDay().session.tours.indexOf(typeId) !== -1;
  }
  function typeName(typeId) { return typeId === 'public' ? 'Public' : 'Sec School'; }
  function runningText(r) { return r.session.note; }
  function noTourNotice(typeId) {
    if (typeRunsToday(typeId)) return '';
    var r = resolveDay();
    return '<div class="no-tour-notice">⚠ The ' + typeName(typeId) + ' Tour Guide scripts aren\'t in use on ' + esc(r.day.label + ' (' + r.day.short + ')' + sessionSuffix(r)) + '.</div>';
  }
  // The day/session's booths for a script, as a list of sets: one set of 2
  // booths normally, or 2 labelled sets when a group splits in halves at I&I.
  function dayBoothsFor(scriptKey, half) {
    var r = resolveDay();
    var cfg = II_DAYS.booths[r.day.date];
    cfg = cfg && cfg[r.session.id];
    var e = cfg && cfg[scriptKey];
    if (!e) return null;
    if (e.halves && half !== undefined) return [{ label: '', booths: e.halves[half] }];
    if (e.halves) return e.halves.map(function (h, i) { return { label: 'I&I half ' + (i + 1), booths: h }; });
    return [{ label: '', booths: e }];
  }


  // ---- Public Tour Signup Info: live counts from the attendance Google Sheets ----
  var SIGNUP = window.SIGNUP;
  var signupTimer = null;

  function parseCsv(text) {
    var rows = [], row = [], cell = '', q = false;
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (q) {
        if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
        else if (c === '"') q = false;
        else cell += c;
      } else if (c === '"') q = true;
      else if (c === ',') { row.push(cell); cell = ''; }
      else if (c === '\n' || c === '\r') {
        if (c === '\r' && text[i + 1] === '\n') i++;
        row.push(cell); rows.push(row); row = []; cell = '';
      } else cell += c;
    }
    row.push(cell); rows.push(row);
    return rows;
  }
  function num(v) { var n = parseFloat(String(v || '').replace(/,/g, '')); return isNaN(n) ? 0 : n; }
  function hhmm(t) { var s = String(Math.round(num(t))); while (s.length < 4) s = '0' + s; return s.slice(0, 2) + ':' + s.slice(2); }

  // One tour tab -> [{ time: '1000', count: n }, ...] in sheet order.
  function fetchTourSlots(sheetId, tab) {
    var url = 'https://docs.google.com/spreadsheets/d/' + sheetId + '/gviz/tq?tqx=out:csv&sheet=' + encodeURIComponent(tab) + '&range=A1:AU8&_ts=' + Date.now();
    return fetch(url, { cache: 'no-store' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.text();
    }).then(function (text) {
      var rows = parseCsv(text);
      var tIdx = -1, totIdx = -1;
      rows.forEach(function (r, i) {
        if (tIdx < 0 && /^Time 1:/i.test(r[0] || '')) tIdx = i;
        else if (tIdx >= 0 && totIdx < 0 && /^Total$/i.test((r[0] || '').trim())) totIdx = i;
      });
      if (tIdx < 0 || totIdx < 0) throw new Error('layout');
      var slots = [];
      for (var c = 0; c + 1 < rows[tIdx].length; c += 3) {
        if (!/^Time \d+:/i.test(rows[tIdx][c] || '')) continue;
        slots.push({ time: String(Math.round(num(rows[tIdx][c + 1]))), count: num(rows[totIdx][c + 1]) });
      }
      return slots;
    });
  }

  function signupHtml(day, results, stamp) {
    var times = [];
    results.forEach(function (res) { (res.slots || []).forEach(function (s) { if (times.indexOf(s.time) < 0) times.push(s.time); }); });
    times.sort();
    var html = '<h2>📋 Public Tour Signup Info</h2><p class="signup-sub">' + esc(day.shown) + ' · live sign-ups per run' + (stamp ? ' · updated ' + stamp : '') + '</p>';
    html += '<div class="signup-table-wrap"><table class="signup-table"><thead><tr><th>Start</th>';
    SIGNUP.tours.forEach(function (t) { html += '<th>' + esc(t.label) + '<small>max ' + t.max + '</small></th>'; });
    html += '<th>Total</th></tr></thead><tbody>';
    var colTot = SIGNUP.tours.map(function () { return 0; });
    times.forEach(function (tm) {
      var rowTot = 0;
      html += '<tr><th>' + hhmm(tm) + '</th>';
      SIGNUP.tours.forEach(function (t, i) {
        var res = results[i], slot = res && res.slots && res.slots.filter(function (s) { return s.time === tm; })[0];
        if (!slot) { html += '<td class="na">' + (res && res.error ? '?' : '–') + '</td>'; return; }
        rowTot += slot.count; colTot[i] += slot.count;
        html += '<td class="' + (slot.count >= t.max ? 'full' : slot.count ? 'has' : 'zero') + '">' + slot.count + '</td>';
      });
      html += '<td class="tot">' + rowTot + '</td></tr>';
    });
    html += '</tbody><tfoot><tr><th>Day total</th>';
    var grand = 0;
    colTot.forEach(function (n) { grand += n; html += '<td>' + n + '</td>'; });
    html += '<td class="tot">' + grand + '</td></tr></tfoot></table></div>';
    var errs = results.filter(function (r) { return r.error; });
    if (errs.length) html += '<p class="signup-err">Couldn\'t read ' + errs.map(function (r) { return esc(r.label); }).join(', ') + ' — check the sheet is shared “Anyone with the link: Viewer” and is a Google Sheet.</p>';
    return html;
  }

  function startSignup() {
    if (signupTimer) { clearInterval(signupTimer); signupTimer = null; }
    var box = document.getElementById('signupBox');
    if (!box || !SIGNUP) return;
    var r = resolveDay();
    var day = SIGNUP.days[r.day.date];
    if (day) day = { id: day.id, label: day.label, shown: r.day.short };
    if (!day) {
      box.innerHTML = '<h2>📋 Public Tour Signup Info</h2><p class="signup-sub">No public tours on ' + esc(r.day.label + ' (' + r.day.short + ')') + '.</p>';
      return;
    }
    box.innerHTML = '<h2>📋 Public Tour Signup Info</h2><p class="signup-sub">Loading ' + esc(day.label) + '…</p>';
    function load() {
      if (!document.getElementById('signupBox')) { clearInterval(signupTimer); signupTimer = null; return; }
      Promise.all(SIGNUP.tours.map(function (t) {
        return fetchTourSlots(day.id, t.tab).then(function (slots) { return { label: t.label, slots: slots }; })
          .catch(function () { return { label: t.label, error: true }; });
      })).then(function (results) {
        var el = document.getElementById('signupBox');
        if (!el) return;
        var d = new Date(), stamp = ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
        el.innerHTML = signupHtml(day, results, stamp);
      });
    }
    load();
    signupTimer = setInterval(load, SIGNUP.refreshSeconds * 1000);
  }


  // ---- Secondary School Tour Info: schools, times and counts from the Sec Tour tab ----
  function secTourName(t) {
    return String(t || '').replace(/^S\d\s*·\s*(\w+)/, '$1 Discovery');
  }
  function fetchSecRows(sheetId) {
    var url = 'https://docs.google.com/spreadsheets/d/' + sheetId + '/gviz/tq?tqx=out:csv&sheet=' + encodeURIComponent(SIGNUP.sec.tab) + '&range=A3:J80&_ts=' + Date.now();
    return fetch(url, { cache: 'no-store' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.text();
    }).then(function (text) {
      var out = [];
      parseCsv(text).forEach(function (r) {
        if (!/^\d+$/.test((r[0] || '').trim()) || !(r[1] || '').trim()) return;
        var filled = function (v) { return String(v || '').trim() !== ''; };
        out.push({
          sn: r[0].trim(), school: r[1].trim(), time: String(Math.round(num(r[2]))), tour: secTourName(r[3]),
          projected: num(r[4]) + num(r[5]),
          students: filled(r[6]) ? num(r[6]) : null, teachers: filled(r[7]) ? num(r[7]) : null,
        });
      });
      return out;
    });
  }
  function secHtml(day, rows, stamp) {
    var html = '<h2>🏫 Secondary School Tour Info</h2><p class="signup-sub">' + esc(day.shown) + ' · schools, projected and actual counts' + (stamp ? ' · updated ' + stamp : '') + '</p>';
    html += '<div class="signup-table-wrap"><table class="signup-table sec-table"><thead><tr><th>Time</th><th>Tour</th><th>School (group)</th><th>Projected</th><th>Actual students</th><th>Actual teachers</th></tr></thead><tbody>';
    var tp = 0, ts = 0, tt = 0;
    rows.forEach(function (x) {
      tp += x.projected; ts += x.students || 0; tt += x.teachers || 0;
      var cell = function (v, field) {
        if (!leaderUnlocked()) return '<td class="' + (v === null ? 'zero' : 'has') + '">' + (v === null ? '–' : v) + '</td>';
        return '<td><input class="leader-in" type="number" min="0" inputmode="numeric" data-sn="' + esc(x.sn) + '" data-school="' + esc(x.school) + '" data-field="' + field + '" data-orig="' + (v === null ? '' : v) + '" value="' + (v === null ? '' : v) + '"></td>';
      };
      html += '<tr><th>' + hhmm(x.time) + '</th><td class="left">' + esc(x.tour) + '</td><td class="left">' + esc(x.school) + '</td><td>' + x.projected + '</td>' + cell(x.students, 'students') + cell(x.teachers, 'teachers') + '</tr>';
    });
    html += '</tbody><tfoot><tr><th colspan="3">Day total (' + rows.length + ' groups)</th><td>' + tp + '</td><td>' + ts + '</td><td>' + tt + '</td></tr></tfoot></table></div>';
    if (leaderUnlocked()) html += '<p class="signup-sub" id="leaderStatus">Student Leader mode: type the actual numbers, then press ✕ Student Leader to save.</p>';
    return html;
  }
  function startSecSignup() {
    if (signupTimer) { clearInterval(signupTimer); signupTimer = null; }
    var box = document.getElementById('secSignupBox');
    if (!box || !SIGNUP || !SIGNUP.sec) return;
    var r = resolveDay();
    var d = SIGNUP.sec.days[r.day.date];
    var title = '<h2>🏫 Secondary School Tour Info</h2>';
    if (!d) { box.innerHTML = title + '<p class="signup-sub">No secondary school tours on ' + esc(r.day.label + ' (' + r.day.short + ')') + '.</p>'; return; }
    var day = { id: d.id, label: d.label, shown: r.day.short };
    box.innerHTML = title + '<p class="signup-sub">Loading ' + esc(day.shown) + '…</p>';
    function load() {
      if (!document.getElementById('secSignupBox')) { clearInterval(signupTimer); signupTimer = null; return; }
      var ae = document.activeElement;
      if (ae && ae.classList && ae.classList.contains('leader-in')) return;
      fetchSecRows(day.id).then(function (rows) {
        var el = document.getElementById('secSignupBox'); if (!el) return;
        var n = new Date(), stamp = ('0' + n.getHours()).slice(-2) + ':' + ('0' + n.getMinutes()).slice(-2);
        el.innerHTML = secHtml(day, applyOverlay(r.day.date, rows), stamp);
      }).catch(function () {
        var el = document.getElementById('secSignupBox'); if (!el) return;
        el.innerHTML = title + '<p class="signup-err">Couldn\'t read the ' + esc(day.label) + ' sheet — check it is shared “Anyone with the link: Viewer” and is a Google Sheet.</p>';
      });
    }
    load();
    signupTimer = setInterval(load, SIGNUP.refreshSeconds * 1000);
  }


  // ---- Student Leader: key in actual attendance, written to the Google Sheet ----
  function leaderUnlocked() {
    try { return sessionStorage.getItem('etg.leader') === '1'; } catch (e) { return false; }
  }
  function setLeader(on) {
    try { if (on) sessionStorage.setItem('etg.leader', '1'); else sessionStorage.removeItem('etg.leader'); } catch (e) { /* ignore */ }
    var b = document.getElementById('leaderBtn');
    b.textContent = on ? '✕ Student Leader' : '🎓 Student Leader';
    b.classList.toggle('is-on', on);
    route();
  }
  // Just-saved numbers are remembered for 10 min so the table never flashes back to stale sheet data.
  function overlayGet() { try { return JSON.parse(localStorage.getItem('etg.savedAtt.v1') || '{}'); } catch (e) { return {}; } }
  function overlaySet(date, sn, students, teachers) {
    var o = overlayGet(), now = Date.now();
    Object.keys(o).forEach(function (k) { if (now - o[k].ts > 600000) delete o[k]; });
    o[date + '|' + sn] = { s: students, t: teachers, ts: now };
    try { localStorage.setItem('etg.savedAtt.v1', JSON.stringify(o)); } catch (e) { /* ignore */ }
  }
  function applyOverlay(date, rows) {
    var o = overlayGet(), now = Date.now();
    rows.forEach(function (x) {
      var e = o[date + '|' + x.sn];
      if (!e || now - e.ts > 600000) return;
      x.students = e.s === '' ? null : num(e.s); x.teachers = e.t === '' ? null : num(e.t);
    });
    return rows;
  }
  function saveAttendance(sn, school, date) {
    var inputs = document.querySelectorAll('.leader-in[data-sn="' + sn + '"]');
    var v = {};
    inputs.forEach(function (i) { v[i.getAttribute('data-field')] = i.value.trim(); });
    var status = document.getElementById('leaderStatus');
    if (!SIGNUP.writeUrl) { status.textContent = 'Saving is not set up yet — the Google Apps Script link is missing.'; status.className = 'signup-err'; return Promise.resolve(false); }
    status.textContent = 'Saving…'; status.className = 'signup-sub';
    return fetch(SIGNUP.writeUrl, {
      method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'setSecAttendance', password: SIGNUP.leaderPassword, date: date, sn: sn, school: school, students: v.students, teachers: v.teachers }),
    }).then(function (r) { return r.json(); }).then(function (res) {
      if (!res.ok) throw new Error(res.error || 'Save failed');
      inputs.forEach(function (i) { i.setAttribute('data-orig', i.value.trim()); });
      overlaySet(date, sn, v.students, v.teachers);
      status.textContent = 'Saved ' + school + '.'; status.className = 'signup-sub';
      return true;
    }).catch(function (err) {
      status.textContent = 'Couldn\'t save: ' + err.message; status.className = 'signup-err';
      return false;
    });
  }
  // Leaving Student Leader mode saves any number not yet saved, and only locks once they're stored.
  function exitLeader() {
    var date = resolveDay().day.date, groups = {};
    var talkInputs = [];
    document.querySelectorAll('.leader-in').forEach(function (i) {
      if (i.value.trim() === i.getAttribute('data-orig')) return;
      if (i.classList.contains('talk-in')) talkInputs.push(i); else groups[i.getAttribute('data-sn')] = i.getAttribute('data-school');
    });
    var sns = Object.keys(groups);
    if (!sns.length && !talkInputs.length) { setLeader(false); return; }
    var btn = document.getElementById('leaderBtn');
    btn.textContent = 'Saving…'; btn.disabled = true;
    Promise.all(sns.map(function (sn) { return saveAttendance(sn, groups[sn], date); }).concat(talkInputs.map(function (i) { return saveTalk(i, date); }))).then(function (oks) {
      btn.disabled = false;
      if (oks.every(Boolean)) setLeader(false);
      else {
        btn.textContent = '✕ Student Leader';
        var bad = document.querySelector('.signup-err');
        if (bad && !document.getElementById('leaderForceExit')) {
          var f = document.createElement('button');
          f.type = 'button'; f.id = 'leaderForceExit'; f.className = 'pill-link'; f.textContent = 'Exit without saving';
          f.addEventListener('click', function () { setLeader(false); });
          bad.insertAdjacentElement('afterend', f);
        }
        if (bad && bad.scrollIntoView) bad.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }
    });
  }
  document.getElementById('leaderBtn').addEventListener('click', function () {
    if (leaderUnlocked()) { exitLeader(); return; }
    var pw = window.prompt('Student Leader password:');
    if (pw === null) return;
    if (pw === SIGNUP.leaderPassword) setLeader(true); else window.alert('Incorrect password.');
  });


  // ---- School Talk: audience figures from the Figures tab (Student Leader can edit) ----
  var talkTimer = null;
  function fetchTalks(sheetId) {
    var url = 'https://docs.google.com/spreadsheets/d/' + sheetId + '/gviz/tq?tqx=out:csv&sheet=Figures&range=A10:C24&_ts=' + Date.now();
    return fetch(url, { cache: 'no-store' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.text();
    }).then(function (text) {
      var out = [];
      parseCsv(text).forEach(function (r) {
        if (!/Talk@/i.test(r[0] || '')) return;
        var t = String(r[1] || '').trim().match(/^(\d{1,2}):(\d{2})/);
        out.push({ label: r[0].trim(), time: t ? ('0' + t[1]).slice(-2) + ':' + t[2] : String(r[1] || '').trim(), audience: String(r[2] || '').trim() === '' ? null : num(r[2]) });
      });
      return out;
    });
  }
  function talkTitle(day) { return '<h2>🎤 School Talk</h2><p class="signup-sub">' + esc(day.shown) + ' · audience per talk'; }
  function talkHtml(day, talks, stamp) {
    var html = talkTitle(day) + (stamp ? ' · updated ' + stamp : '') + '</p>';
    if (!talks.length) return html + '<p class="signup-sub">No school talks listed for this day.</p>';
    html += '<div class="signup-table-wrap"><table class="signup-table sec-table"><thead><tr><th>Time</th><th>Talk</th><th>Audience</th></tr></thead><tbody>';
    var total = 0;
    talks.forEach(function (x) {
      total += x.audience || 0;
      var cell = leaderUnlocked()
        ? '<td><input class="leader-in talk-in" type="number" min="0" inputmode="numeric" data-label="' + esc(x.label) + '" data-time="' + esc(x.time) + '" data-orig="' + (x.audience === null ? '' : x.audience) + '" value="' + (x.audience === null ? '' : x.audience) + '"></td>'
        : '<td class="' + (x.audience === null ? 'zero' : 'has') + '">' + (x.audience === null ? '–' : x.audience) + '</td>';
      html += '<tr><th>' + esc(x.time) + '</th><td class="left">' + esc(x.label.replace(/\s*Talk@/i, ' Talk @ ')) + '</td>' + cell + '</tr>';
    });
    html += '</tbody><tfoot><tr><th colspan="2">Total audience</th><td>' + total + '</td></tr></tfoot></table></div>';
    if (leaderUnlocked()) html += '<p class="signup-sub" id="talkStatus">Student Leader mode: type the audience, then press ✕ Student Leader to save.</p>';
    return html;
  }
  function startTalk() {
    if (talkTimer) { clearInterval(talkTimer); talkTimer = null; }
    var box = document.getElementById('talkBox');
    if (!box || !SIGNUP) return;
    var r = resolveDay(), d = SIGNUP.days[r.day.date];
    if (!d) { box.innerHTML = '<h2>🎤 School Talk</h2><p class="signup-sub">No public tours on ' + esc(r.day.label + ' (' + r.day.short + ')') + '.</p>'; return; }
    var day = { id: d.id, label: d.label, shown: r.day.short }, date = r.day.date;
    box.innerHTML = talkTitle(day) + ' · loading…</p>';
    function load() {
      if (!document.getElementById('talkBox')) { clearInterval(talkTimer); talkTimer = null; return; }
      var ae = document.activeElement;
      if (ae && ae.classList && ae.classList.contains('talk-in')) return;
      fetchTalks(day.id).then(function (talks) {
        var el = document.getElementById('talkBox'); if (!el) return;
        var o = overlayGet(), now = Date.now();
        talks.forEach(function (x) {
          var e = o['talk|' + date + '|' + x.label + '|' + x.time];
          if (e && now - e.ts <= 600000) x.audience = e.s === '' ? null : num(e.s);
        });
        var n = new Date(), stamp = ('0' + n.getHours()).slice(-2) + ':' + ('0' + n.getMinutes()).slice(-2);
        el.innerHTML = talkHtml(day, talks, stamp);
      }).catch(function () {
        var el = document.getElementById('talkBox'); if (!el) return;
        el.innerHTML = talkTitle(day) + '</p><p class="signup-err">Couldn\'t read the ' + esc(day.label) + ' sheet — check it is shared “Anyone with the link: Viewer” and is a Google Sheet.</p>';
      });
    }
    load();
    talkTimer = setInterval(load, SIGNUP.refreshSeconds * 1000);
  }
  function saveTalk(input, date) {
    var label = input.getAttribute('data-label'), time = input.getAttribute('data-time'), val = input.value.trim();
    var status = document.getElementById('talkStatus') || document.getElementById('leaderStatus') || { };
    if (!SIGNUP.writeUrl) { status.textContent = 'Saving is not set up yet — the Google Apps Script link is missing.'; status.className = 'signup-err'; return Promise.resolve(false); }
    status.textContent = 'Saving…'; status.className = 'signup-sub';
    return fetch(SIGNUP.writeUrl, {
      method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'setTalkAudience', password: SIGNUP.leaderPassword, date: date, label: label, time: time, audience: val }),
    }).then(function (r) { return r.json(); }).then(function (res) {
      if (!res.ok) throw new Error(res.error || 'Save failed');
      input.setAttribute('data-orig', val);
      var o = overlayGet(); o['talk|' + date + '|' + label + '|' + time] = { s: val, t: '', ts: Date.now() };
      try { localStorage.setItem('etg.savedAtt.v1', JSON.stringify(o)); } catch (e) { /* ignore */ }
      status.textContent = 'Saved ' + label + ' ' + time + '.'; status.className = 'signup-sub';
      return true;
    }).catch(function (err) {
      status.textContent = 'Couldn\'t save: ' + err.message; status.className = 'signup-err';
      return false;
    });
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // Builds the contenteditable + data-ep-* attributes for an editable field.
  // Returns '' when not in edit mode, so normal visitors see no difference.
  function edAttr(attrs) {
    if (!editUnlocked) return '';
    var out = ' contenteditable="true" class="editable"';
    Object.keys(attrs).forEach(function (k) {
      out += ' data-' + k + '="' + esc(String(attrs[k])) + '"';
    });
    return out;
  }

  function crumbs(parts) {
    // parts: [{label, href} | {label}]
    var html = '<nav class="breadcrumb">';
    html += '<a href="#/">Home</a>';
    parts.forEach(function (p) {
      html += '<span class="sep">/</span>';
      if (p.href) {
        html += '<a href="' + p.href + '">' + esc(p.label) + '</a>';
      } else {
        html += '<span class="current">' + esc(p.label) + '</span>';
      }
    });
    html += '</nav>';
    return html;
  }

  function renderHome() {
    var html = '';
    html += '<h1>🛫 SPOH 2027 — Engineering Tour Guide</h1>';
    var dr = resolveDay();
    html += '<div class="day-banner' + (dr.mode === 'test' ? ' is-test' : '') + (dr.mode === 'offday' ? ' is-off' : '') + '">📅 ' + esc(dayText(dr)) + '<small>' + esc(runningText(dr)) + ' I&I booths follow this day.</small></div>';
    html += '<div class="type-grid">';
    ['public', 'sec'].filter(typeRunsToday).forEach(function (typeId) {
      var t = STRUCTURE[typeId];
      html += '<a class="type-card tint-' + (t.tint || 1) + (typeRunsToday(typeId) ? '' : ' not-running') + '" href="#/' + typeId + '">';
      html += '<span class="icon">' + t.icon + '</span>';
      html += '<h2>' + esc(t.label) + '</h2>';
      if (!typeRunsToday(typeId)) html += '<span class="not-running-tag">No tour today</span>';
      html += '</a>';
    });
    html += '</div>';
    html += '<a class="type-card fire-card" href="#/fire"><span class="icon">🚨</span><h2>Emergency Plan</h2></a>';
    appEl.innerHTML = html;
  }

  function renderFire() {
    var F = window.FIRE, html = '';
    html += crumbs([{ label: 'Emergency Plan' }]);
    html += '<h1>🚨 Emergency Plan</h1>';
    html += '<div class="fire-contacts">';
    F.contacts.forEach(function (c) {
      html += '<div><strong>' + esc(c.label) + '</strong> ' + (c.tel ? '<a href="tel:' + c.tel + '">' + esc(c.value) + '</a>' : esc(c.value)) + '</div>';
    });
    html += '</div>';
    html += '<section class="fire-sec"><h2>Where to go</h2><div class="fire-venues fire-summary">';
    F.venues.forEach(function (v) {
      html += '<div class="fire-venue"><div class="fire-venue-head"><strong>' + esc(v.place) + '</strong><span>' + esc(v.use) + '</span></div>';
      html += '<div class="fire-go"><small>🔥 Assembly point</small><b>' + esc(v.primary) + '</b><span>Alternate: ' + esc(v.alternate) + '</span></div>';
      html += '<div class="fire-go"><small>🩺 Medical aid point</small><b>' + esc(v.medical) + '</b><span>' + esc(v.who) + '</span></div>';
      html += '</div>';
    });
    html += '</div></section>';
    var M = F.map;
    html += '<section class="fire-sec"><h2>Campus map</h2><div class="fire-tabs">' + M.tabs.map(function (t, i) {
      return '<button type="button" class="fire-tab" data-tab="' + i + '" aria-pressed="false">' + esc(t.name) + '</button>';
    }).join('') + '</div>';
    html += '<div class="fire-map"><img src="' + M.image + '" alt="SP campus map" width="' + M.w + '" height="' + M.h + '"><svg id="fireMapMarks" viewBox="0 0 ' + M.w + ' ' + M.h + '" aria-hidden="true"></svg></div>';
    html += '<div id="fireMapInfo" aria-live="polite"></div></section>';
    html += '<section class="fire-sec"><h2>If you discover a fire</h2><ol>' + F.response.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol></section>';
    html += '<section class="fire-sec"><h2>Two-stage alarm</h2><div class="fire-alarms">' + F.alarms.map(function (a) { return '<div><strong>' + esc(a.name) + '</strong><p>' + esc(a.text) + '</p></div>'; }).join('') + '</div></section>';
    html += '<section class="fire-sec"><h2>Using an extinguisher — PASS</h2><div class="fire-pass">' + F.pass.map(function (x) { return '<div><b>' + x[0] + '</b><span>' + esc(x[1]) + '</span></div>'; }).join('') + '</div></section>';
    html += '<section class="fire-sec fire-big"><h2>🚨 Security emergency</h2><p>' + esc(F.security.intro) + '</p><div class="fire-pass fire-rht">' + F.security.steps.map(function (x) { return '<div><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></div>'; }).join('') + '</div></section>';
    html += '<section class="fire-sec fire-big"><h2>🩺 Medical assistance</h2><p>' + esc(F.medical.intro) + '</p><div class="fire-venues">' + F.medical.cases.map(function (c) { return '<div class="fire-venue"><div class="fire-venue-head"><strong>' + esc(c.level) + '</strong><span>' + esc(c.example) + '</span></div><div>' + esc(c.action) + '</div></div>'; }).join('') + '</div><div class="fire-where">' + F.medical.where.map(function (w) { return '<div><small>' + esc(w[0]) + '</small><b>' + esc(w[1]) + '</b></div>'; }).join('') + '</div></section>';
    html += '<section class="fire-sec"><h2>Campus zones and assembly areas</h2><p class="signup-sub"><span class="fire-ours-key">★</span> Highlighted rows are our locations.</p><div class="signup-table-wrap"><table class="signup-table sec-table fire-zones"><thead><tr><th>Zone</th><th>Leading school</th><th>Assemble at</th><th>If not available</th><th>Blocks</th></tr></thead><tbody>';
    F.zones.forEach(function (z) {
      html += '<tr' + (z.ours ? ' class="fire-ours"' : '') + '><th>' + z.zone + (z.ours ? '<span class="fire-ours-tag">★ ' + esc(z.ours) + '</span>' : '') + '</th><td>' + esc(z.school) + '</td><td class="has">' + esc(z.primary) + '</td><td>' + esc(z.alternate) + '</td><td class="left wrap">' + esc(z.blocks) + '</td></tr>';
    });
    html += '</tbody></table></div><p class="signup-sub">From the SPOH27 safety briefing and campus zone table. Follow the instructions of SP staff, lecturers and security officers on the ground.</p></section>';
    appEl.innerHTML = html;
    showFireTab(null);
    var tabBtns = appEl.querySelectorAll('.fire-tab');
    tabBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var on = btn.getAttribute('aria-pressed') !== 'true';
        tabBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(on && b === btn)); });
        showFireTab(on ? M.tabs[btn.dataset.tab] : null);
      });
    });
  }

  // Draws only the touched tab's circles; touching the lit tab again clears the map.
  function showFireTab(tab) {
    var P = window.FIRE.map.places, red = '#e5334b', green = '#1f9d55', shapes = '', badges = '', rows = '';
    function mark(p, color, badge, role, dashed) {
      var bx = p.x + (p.badge ? p.badge[0] : -p.r * 0.72), by = p.y + (p.badge ? p.badge[1] : -p.r * 0.72);
      shapes += '<circle cx="' + p.x + '" cy="' + p.y + '" r="' + p.r + '" fill="' + color + '" fill-opacity="0.14" stroke="' + color + '" stroke-width="9"' + (dashed ? ' stroke-dasharray="22 12"' : '') + '/>';
      badges += '<circle cx="' + bx + '" cy="' + by + '" r="22" fill="' + color + '" stroke="#fff" stroke-width="4"/><text x="' + bx + '" y="' + (by + 10) + '" class="fire-map-num">' + badge + '</text>';
      rows += '<li><span class="fire-map-badge" style="background:' + color + '">' + badge + '</span> ' + role + ': <b>' + esc(p.label) + '</b></li>';
    }
    if (tab) {
      tab.fire.forEach(function (id, i) { mark(P[id], red, i + 1, i ? 'Alternate' : 'Fire assembly', i > 0); });
      mark(P[tab.med], green, '+', esc(tab.medLabel || 'Medical aid'), false);
      tab.dots.forEach(function (d) {
        shapes += '<circle cx="' + d.x + '" cy="' + d.y + '" r="13" fill="#1d4ed8" stroke="#fff" stroke-width="4"/>';
        badges += '<text x="' + (d.x + d.dx) + '" y="' + (d.y + d.dy) + '" style="text-anchor:' + d.anchor + '" class="fire-map-label venue">' + esc(d.label) + '</text>';
      });
    }
    document.getElementById('fireMapMarks').innerHTML = shapes + badges;
    document.getElementById('fireMapInfo').innerHTML = tab
      ? '<ul class="fire-map-list">' + rows + '</ul><p class="signup-sub">Circles are approximate; follow the staff and marshals on the ground.</p>'
      : '<p class="signup-sub">Touch a tab to see its locations.</p>';
  }

  function renderGroupPicker(typeId) {
    var t = STRUCTURE[typeId];
    if (!t) { renderNotFound(); return; }
    var html = '';
    html += crumbs([{ label: t.label }]);
    html += '<h1>' + esc(t.icon) + ' ' + esc(t.label) + '</h1>';
    html += noTourNotice(typeId);
    html += '<div class="card-grid">';
    t.groups.forEach(function (g) {
      html += '<a class="pick-card tint-' + g.tint + '" href="#/' + typeId + '/' + g.id + '">';
      html += '<h3>' + esc(g.name) + '</h3>';
      html += '<p>' + esc(g.summary) + '</p>';
      html += '</a>';
    });
    html += '</div>';
    if (typeId === 'public') html += '<div class="signup-box" id="signupBox"></div><div class="signup-box" id="talkBox"></div>';
    if (typeId === 'sec') html += '<div class="signup-box" id="secSignupBox"></div>';
    appEl.innerHTML = html;
    if (typeId === 'public') { startSignup(); startTalk(); }
    if (typeId === 'sec') startSecSignup();
  }

  function renderSubgroupPicker(typeId, groupId) {
    var t = STRUCTURE[typeId];
    if (!t) { renderNotFound(); return; }
    var g = t.groups.filter(function (x) { return x.id === groupId; })[0];
    if (!g) { renderNotFound(); return; }
    var html = '';
    html += crumbs([
      { label: t.label, href: '#/' + typeId },
      { label: g.name },
    ]);
    html += '<h1>' + esc(g.name) + '</h1>';
    html += noTourNotice(typeId);
    html += '<p class="lede">' + esc(g.summary) + '</p>';
    html += '<div class="card-grid">';
    g.subgroups.forEach(function (sg) {
      html += '<a class="pick-card tint-' + g.tint + '" href="#/' + typeId + '/' + groupId + '/' + sg.id + '">';
      html += '<h3>' + esc(sg.name) + '</h3>';
      html += '<p class="stop"' + edAttr({ ep: 'stop', 'ep-type': typeId, 'ep-group': groupId, 'ep-sub': sg.id }) + '>' + esc(sg.stop) + '</p>';
      html += '</a>';
    });
    html += '</div>';
    appEl.innerHTML = html;
  }

  function factsStrip(meta, scriptKey) {
    var order = ['Dates', 'Tour Size', 'Frequency', 'Duration', 'Route'];
    var html = '<div class="facts-strip">';
    order.forEach(function (key) {
      if (meta[key]) {
        html += '<div class="fact"><strong>' + esc(key) + '</strong><span' +
          edAttr({ ep: 'fact', 'ep-key': key, 'ep-script': scriptKey }) + '>' + esc(meta[key]) + '</span></div>';
      }
    });
    html += '</div>';
    return html;
  }

  function renderStep(step, i, scriptKey) {
    var html = '<div class="step">';
    html += '<div class="step-head">';
    html += '<span class="step-num">' + (i + 1) + '</span>';
    html += '<span class="step-venue"' + edAttr({ ep: 'step-venue', 'ep-step': i, 'ep-script': scriptKey }) + '>' + esc(step.venue) + '</span>';
    if (step.time || editUnlocked) {
      html += '<span class="step-time"' + edAttr({ ep: 'step-time', 'ep-step': i, 'ep-script': scriptKey }) + '>' + esc(step.time || '') + '</span>';
    }
    html += '</div>';
    html += '<div class="step-body">';
    (step.blocks || []).forEach(function (b, bi) {
      if (b.cat === 'bullets') {
        html += '<div class="block block-bullets"><ul>';
        (b.items || []).forEach(function (it, ii) {
          if (b.dayBooths) { html += '<li>' + it + '</li>'; return; }
          html += '<li' + edAttr({ ep: 'bullet', 'ep-step': i, 'ep-block': bi, 'ep-item': ii, 'ep-script': scriptKey }) + '>' + it + '</li>';
        });
        html += '</ul></div>';
      } else {
        html += '<div class="block block-' + b.cat + '"' + edAttr({ ep: 'block', 'ep-step': i, 'ep-block': bi, 'ep-script': scriptKey }) + '>' + b.html + '</div>';
      }
    });
    html += '</div></div>';
    return html;
  }

  function renderIIMap(scriptKey, half) {
    if (!II_MAP) return '';
    var sets = dayBoothsFor(scriptKey, half);
    if (!sets || !sets.length) return '';
    var r = resolveDay();
    var total = sets.reduce(function (n, x) { return n + x.booths.length; }, 0);
    var html = '<div class="ii-map"><h2>📍 Find Your Booths at I&I</h2>';
    html += '<p class="ii-map-hint">' + (sets.length > 1 ? 'Each half\'s 2 booths (' + total + ' in all)' : 'Your 2 booths') + ' for ' + esc(r.day.label + ' (' + r.day.short + ')' + sessionSuffix(r)) + ' are circled on the SP I&I floor plan (Eleven Square, T11SQ).</p>';
    html += '<div class="ii-map-wrap"><img src="' + II_MAP.image + '" alt="SP I&I floor plan">';
    sets.forEach(function (set, si) {
      set.booths.forEach(function (bt, i) {
        var pos = II_MAP.boothPositions[bt.code];
        if (!pos) return;
        html += '<span class="ii-map-marker half-' + (si + 1) + '" style="left:' + pos.xPct + '%; top:' + pos.yPct + '%;" title="' + esc((set.label ? set.label + ' · ' : '') + 'Booth ' + (i + 1) + ': ' + bt.code) + '">' + (i + 1) + '</span>';
      });
    });
    html += '</div><div class="ii-map-legend">';
    sets.forEach(function (set, si) {
      set.booths.forEach(function (bt, i) {
        html += '<span class="ii-map-legend-item"><span class="ii-map-dot half-' + (si + 1) + '">' + (i + 1) + '</span>' + (set.label ? esc(set.label) + ' · ' : '') + 'Booth ' + (i + 1) + ': ' + esc(bt.code) + '</span>';
      });
    });
    html += '</div></div>';
    return html;
  }

  function renderScript(typeId, groupId, subId) {
    var t = STRUCTURE[typeId];
    if (!t) { renderNotFound(); return; }
    var g = t.groups.filter(function (x) { return x.id === groupId; })[0];
    if (!g) { renderNotFound(); return; }
    var sg = g.subgroups.filter(function (x) { return x.id === subId; })[0];
    if (!sg) { renderNotFound(); return; }
    var script = SCRIPTS[sg.key];
    if (!script) {
      appEl.innerHTML = '<p>Script data not found for "' + esc(sg.key) + '".</p>';
      return;
    }

    var dayBooths = dayBoothsFor(sg.key, sg.half);
    if (dayBooths) {
      script = JSON.parse(JSON.stringify(script));
      var items = [];
      if (dayBooths.length > 1) items.push('<strong>The group splits in 2 at I&I only</strong> — each half visits its own 2 booths.');
      dayBooths.forEach(function (set) {
        set.booths.forEach(function (bt, n) {
          items.push('<strong>' + (set.label ? esc(set.label) + ' · ' : '') + 'Booth ' + (n + 1) + ':</strong> ' + esc(bt.code) + ' – ' + esc(bt.title));
        });
      });
      script.steps.forEach(function (st) {
        if (sg.half !== undefined) st.venue = st.venue.replace('(Aero Discovery group)', '(' + sg.name + ')');
        (st.blocks || []).forEach(function (b) {
          if (sg.half !== undefined && b.cat === 'heading' && b.html.indexOf('I&I booths') !== -1) b.html = '<strong>' + esc(sg.name) + ' booths</strong>';
          if (b.cat === 'bullets' && (b.items || []).some(function (it) { return it.indexOf('Booth 1:') !== -1 || it.indexOf('<strong>Booths:</strong>') !== -1; })) {
            b.items = items;
            b.dayBooths = true;
          }
        });
      });
    }

    var html = '';
    html += crumbs([
      { label: t.label, href: '#/' + typeId },
      { label: g.name, href: '#/' + typeId + '/' + groupId },
      { label: sg.name },
    ]);
    html += noTourNotice(typeId);
    html += '<div class="script-header">';
    html += '<h1>' + esc(script.title) + '</h1>';
    html += factsStrip(script.meta, sg.key);
    html += '</div>';

    (script.steps || []).forEach(function (step, i) {
      html += renderStep(step, i, sg.key);
    });

    html += renderIIMap(sg.key, sg.half);

    if (script.faq && script.faq.length) {
      html += '<div class="faq"><h2>Additional Info for Ambassadors <span style="font-weight:400;color:var(--text-muted);font-size:0.85rem;">(for answering questions)</span></h2>';
      script.faq.forEach(function (f, fi) {
        html += '<div class="faq-section' + (fi === 0 ? ' is-open' : '') + '">';
        html += '<button type="button" class="faq-toggle" data-faq-toggle><span' +
          edAttr({ ep: 'faq-heading', 'ep-faq': fi, 'ep-script': sg.key }) + '>' + esc(f.heading) + '</span><span class="chev">›</span></button>';
        html += '<div class="faq-content"><ul>';
        f.items.forEach(function (it, ii) {
          html += '<li' + edAttr({ ep: 'faq-item', 'ep-faq': fi, 'ep-item': ii, 'ep-script': sg.key }) + '>' + it + '</li>';
        });
        html += '</ul></div></div>';
      });
      html += '</div>';
    }

    appEl.innerHTML = html;

    appEl.querySelectorAll('[data-faq-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        if (editUnlocked && e.target.closest('[contenteditable="true"]')) return;
        btn.closest('.faq-section').classList.toggle('is-open');
      });
    });
  }

  function renderNotFound() {
    appEl.innerHTML = '<p>Page not found. <a href="#/">Go home</a>.</p>';
  }

  function route() {
    var hash = window.location.hash.replace(/^#\/?/, '');
    var parts = hash.split('/').filter(Boolean);
    if (parts.length === 0) {
      renderHome();
    } else if (parts[0] === 'fire') {
      renderFire();
    } else if (parts.length === 1) {
      renderGroupPicker(parts[0]);
    } else if (parts.length === 2) {
      renderSubgroupPicker(parts[0], parts[1]);
    } else if (parts.length === 3) {
      renderScript(parts[0], parts[1], parts[2]);
    } else {
      renderNotFound();
    }
    renderDayBadge();
    window.scrollTo(0, 0);
  }

  // --- Edit mode: save handling + the copy-changes panel ---

  function handleEditSave(el) {
    var kind = el.getAttribute('data-ep');
    if (!kind) return;
    var scriptKey = el.getAttribute('data-ep-script');
    var script = scriptKey ? SCRIPTS[scriptKey] : null;

    if (kind === 'stop') {
      var typeId = el.getAttribute('data-ep-type');
      var groupId = el.getAttribute('data-ep-group');
      var subId = el.getAttribute('data-ep-sub');
      var text = el.textContent.trim();
      var t = STRUCTURE[typeId];
      var g = t && t.groups.filter(function (x) { return x.id === groupId; })[0];
      var sg = g && g.subgroups.filter(function (x) { return x.id === subId; })[0];
      if (sg) sg.stop = text;
      saveStructureOverride(typeId, groupId, subId, text);
    } else if (!script) {
      return;
    } else if (kind === 'fact') {
      script.meta[el.getAttribute('data-ep-key')] = el.textContent.trim();
      saveScriptOverride(scriptKey, script);
    } else if (kind === 'step-venue') {
      script.steps[+el.getAttribute('data-ep-step')].venue = el.textContent.trim();
      saveScriptOverride(scriptKey, script);
    } else if (kind === 'step-time') {
      script.steps[+el.getAttribute('data-ep-step')].time = el.textContent.trim();
      saveScriptOverride(scriptKey, script);
    } else if (kind === 'block') {
      script.steps[+el.getAttribute('data-ep-step')].blocks[+el.getAttribute('data-ep-block')].html = el.innerHTML;
      saveScriptOverride(scriptKey, script);
    } else if (kind === 'bullet') {
      script.steps[+el.getAttribute('data-ep-step')].blocks[+el.getAttribute('data-ep-block')].items[+el.getAttribute('data-ep-item')] = el.innerHTML;
      saveScriptOverride(scriptKey, script);
    } else if (kind === 'faq-heading') {
      script.faq[+el.getAttribute('data-ep-faq')].heading = el.textContent.trim();
      saveScriptOverride(scriptKey, script);
    } else if (kind === 'faq-item') {
      script.faq[+el.getAttribute('data-ep-faq')].items[+el.getAttribute('data-ep-item')] = el.innerHTML;
      saveScriptOverride(scriptKey, script);
    } else {
      return;
    }
    refreshEditPanel();
  }

  function refreshEditPanel() {
    var parts = [];
    var structKeys = Object.keys(structOverrides);
    if (structKeys.length) {
      var body = structKeys.map(function (k) {
        return esc(k) + ' → "' + esc(structOverrides[k]) + '"';
      }).join('\n');
      parts.push('<div class="edit-panel-entry"><h4>Venue / stop changes (' + structKeys.length + ')</h4><pre>' + body + '</pre></div>');
    }
    var scriptKeys = Object.keys(scriptOverrides);
    scriptKeys.forEach(function (k) {
      var json = esc(JSON.stringify(scriptOverrides[k], null, 1));
      parts.push('<div class="edit-panel-entry"><h4>' + esc(k) + '</h4><pre>"' + esc(k) + '": ' + json + '</pre></div>');
    });
    if (!parts.length) {
      parts.push('<p class="edit-panel-empty">No edits yet — click any dashed-outline text on the page to retype it.</p>');
    }
    editPanelBody.innerHTML = parts.join('');
  }

  function setEditing(on) {
    editUnlocked = on;
    document.body.classList.toggle('is-editing', on);
    editPanel.hidden = !on;
    editToggleBtn.textContent = on ? '✕ Exit edit' : '✎ Edit';
    if (on) refreshEditPanel();
    route();
  }

  editToggleBtn.addEventListener('click', function () {
    if (editUnlocked) { setEditing(false); return; }
    var pw = window.prompt('Enter edit password:');
    if (pw === null) return;
    if (pw === EDIT_PASSWORD) {
      setEditing(true);
    } else {
      window.alert('Incorrect password.');
    }
  });
  editPanelCloseBtn.addEventListener('click', function () { setEditing(false); });
  editResetBtn.addEventListener('click', function () {
    if (!window.confirm('Reset all edits made in this browser? This cannot be undone.')) return;
    try {
      localStorage.removeItem(STRUCT_STORAGE_KEY);
      localStorage.removeItem(SCRIPT_STORAGE_KEY);
    } catch (e) { /* ignore */ }
    window.location.reload();
  });

  // Editable fields can sit inside an <a> card (e.g. a sub-group's "stop"
  // label) — block the card's own navigation when the click lands on the
  // editable text itself, so it can be focused/typed into instead.
  appEl.addEventListener('click', function (e) {
    if (!editUnlocked) return;
    if (e.target.closest('[contenteditable="true"]')) {
      e.preventDefault();
    }
  });

  appEl.addEventListener('focusout', function (e) {
    if (!editUnlocked) return;
    var el = e.target;
    if (el && el.getAttribute && el.getAttribute('data-ep')) {
      handleEditSave(el);
    }
  });

  // Admin test-date picker (inside the edit panel, so it needs the edit password).
  var dayTestSelect = document.getElementById('dayTestSelect');
  dayTestSelect.innerHTML = '<option value="">Auto (today\'s date and time)</option>' + II_DAYS.days.map(function (d) {
    return d.sessions.map(function (x) {
      return '<option value="' + d.date + '|' + x.id + '">' + esc(d.label + ' · ' + d.short + (d.sessions.length > 1 ? ' · ' + x.label : '')) + '</option>';
    }).join('');
  }).join('');
  dayTestSelect.value = getDayOverride();
  dayTestSelect.addEventListener('change', function () {
    setDayOverride(dayTestSelect.value);
    route();
  });
  editResetBtn.addEventListener('click', function () { setDayOverride(''); });

  // Roll over to the next day or session (AM→PM) without a reload.
  function dayKey() { var r = resolveDay(); return r.day.date + '|' + r.session.id; }
  var shownDay = dayKey();
  setInterval(function () {
    var d = dayKey();
    if (d !== shownDay) {
      shownDay = d;
      if (!editUnlocked) route(); else renderDayBadge();
    }
  }, 60000);

  window.addEventListener('hashchange', route);
  window.addEventListener('DOMContentLoaded', route);
})();
