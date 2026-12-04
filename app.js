(function () {
  var appEl = document.getElementById('app');
  var STRUCTURE = window.TOUR_STRUCTURE;
  var SCRIPTS = window.TOUR_SCRIPTS;

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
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
    html += '<p class="lede">Pick which kind of tour you’re guiding today to get the tour info, step-by-step script and ambassador notes for your assigned sub-group.</p>';
    html += '<div class="type-grid">';
    ['public', 'sec'].forEach(function (typeId) {
      var t = STRUCTURE[typeId];
      html += '<a class="type-card" href="#/' + typeId + '">';
      html += '<span class="icon icon-tint-' + (t.tint || 1) + '">' + t.icon + '</span>';
      html += '<h2>' + esc(t.label) + '</h2>';
      html += '<p>' + esc(t.intro) + '</p>';
      html += '</a>';
    });
    html += '</div>';
    appEl.innerHTML = html;
  }

  function renderGroupPicker(typeId) {
    var t = STRUCTURE[typeId];
    if (!t) { renderNotFound(); return; }
    var html = '';
    html += crumbs([{ label: t.label }]);
    html += '<h1>' + esc(t.icon) + ' ' + esc(t.label) + '</h1>';
    html += '<p class="lede">' + esc(t.intro) + '</p>';
    html += '<div class="card-grid">';
    t.groups.forEach(function (g) {
      html += '<a class="pick-card tint-' + g.tint + '" href="#/' + typeId + '/' + g.id + '">';
      html += '<h3>' + esc(g.name) + '</h3>';
      html += '<p>' + esc(g.summary) + '</p>';
      html += '</a>';
    });
    html += '</div>';
    appEl.innerHTML = html;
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
    html += '<p class="lede">' + esc(g.summary) + '</p>';
    html += '<div class="card-grid">';
    g.subgroups.forEach(function (sg) {
      html += '<a class="pick-card tint-' + g.tint + '" href="#/' + typeId + '/' + groupId + '/' + sg.id + '">';
      html += '<h3>' + esc(sg.name) + '</h3>';
      html += '<p class="stop">' + esc(sg.stop) + '</p>';
      html += '</a>';
    });
    html += '</div>';
    appEl.innerHTML = html;
  }

  function factsStrip(meta) {
    var order = ['Dates', 'Tour Size', 'Frequency', 'Duration', 'Route', 'Handover'];
    var html = '<div class="facts-strip">';
    order.forEach(function (key) {
      if (meta[key]) {
        html += '<div class="fact"><strong>' + esc(key) + '</strong>' + esc(meta[key]) + '</div>';
      }
    });
    html += '</div>';
    return html;
  }

  function renderStep(step, i) {
    var html = '<div class="step">';
    html += '<div class="step-head">';
    html += '<span class="step-num">' + (i + 1) + '</span>';
    html += '<span class="step-venue">' + esc(step.venue) + '</span>';
    if (step.time) html += '<span class="step-time">' + esc(step.time) + '</span>';
    html += '</div>';
    html += '<div class="step-body">';
    (step.blocks || []).forEach(function (b) {
      if (b.cat === 'bullets') {
        html += '<div class="block block-bullets"><ul>';
        (b.items || []).forEach(function (it) { html += '<li>' + it + '</li>'; });
        html += '</ul></div>';
      } else {
        html += '<div class="block block-' + b.cat + '">' + b.html + '</div>';
      }
    });
    html += '</div></div>';
    return html;
  }

  function renderQr() {
    var url = window.location.href;
    var uid = 'qr-' + Math.random().toString(36).slice(2);
    var html = '<div class="qr-panel">';
    html += '<div id="' + uid + '"></div>';
    html += '<div class="qr-text"><h3>📱 Scan to view this tour</h3>';
    html += '<p>Show this to a visitor so they can pull up this exact script/tour info on their own phone.</p></div>';
    html += '</div>';
    setTimeout(function () {
      var holder = document.getElementById(uid);
      if (holder && window.qrcode) {
        try {
          var qr = window.qrcode(0, 'M');
          qr.addData(url);
          qr.make();
          holder.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 2 });
        } catch (err) {
          holder.textContent = url;
        }
      } else if (holder) {
        holder.textContent = url;
      }
    }, 0);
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

    var html = '';
    html += crumbs([
      { label: t.label, href: '#/' + typeId },
      { label: g.name, href: '#/' + typeId + '/' + groupId },
      { label: sg.name },
    ]);
    html += '<div class="script-header">';
    html += '<h1>' + esc(script.title) + '</h1>';
    html += factsStrip(script.meta);
    html += '</div>';

    if (script.quickNotes && script.quickNotes.length) {
      html += '<div class="quick-notes"><h2>Ambassador Quick Notes</h2><ul>';
      script.quickNotes.forEach(function (qn) { html += '<li>' + qn + '</li>'; });
      html += '</ul></div>';
    }

    (script.steps || []).forEach(function (step, i) {
      html += renderStep(step, i);
    });

    if (script.faq && script.faq.length) {
      html += '<div class="faq"><h2>Additional Info for Ambassadors <span style="font-weight:400;color:var(--text-muted);font-size:0.85rem;">(for answering questions)</span></h2>';
      script.faq.forEach(function (f, idx) {
        html += '<div class="faq-section' + (idx === 0 ? ' is-open' : '') + '">';
        html += '<button type="button" class="faq-toggle" data-faq-toggle>' + esc(f.heading) + '<span class="chev">›</span></button>';
        html += '<div class="faq-content"><ul>';
        f.items.forEach(function (it) { html += '<li>' + it + '</li>'; });
        html += '</ul></div></div>';
      });
      html += '</div>';
    }

    html += renderQr();

    appEl.innerHTML = html;

    appEl.querySelectorAll('[data-faq-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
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
    } else if (parts.length === 1) {
      renderGroupPicker(parts[0]);
    } else if (parts.length === 2) {
      renderSubgroupPicker(parts[0], parts[1]);
    } else if (parts.length === 3) {
      renderScript(parts[0], parts[1], parts[2]);
    } else {
      renderNotFound();
    }
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', route);
  window.addEventListener('DOMContentLoaded', route);
})();
