/* FloRide demo — lógica en memoria, sin red, sin dependencias. */
(function (g) {
  'use strict';
  var DB = g.DB;

  /* ---------- estado (copias para poder mutar en memoria) ---------- */
  var S = {
    view: 'dashboard',
    rtab: 'routes',
    routeFilter: 'all',
    q: '',
    tierF: 'all',
    fleetF: 'all',
    sel: null,
    clock: 10 * 60 + 40,
    log: [
      { t: '10:14 AM', m: 'INC-204 opened: van FR-105 overheating on US-17.' },
      { t: '9:15 AM', m: 'Wave 4 dispatched — 6 routes rolling.' }
    ],
    coaching: {},
    standby: DB.STANDBY.slice(),
    routes: DB.ROUTES.map(function (r) { return Object.assign({}, r); }),
    incidents: DB.INCIDENTS.map(function (r) { return Object.assign({}, r); }),
    waves: [1, 2, 3, 4].map(function (w) {
      return DB.DRIVERS.filter(function (d) { return d.wave === w; }).map(function (d) { return d.id; });
    })
  };

  var byId = {};
  DB.DRIVERS.forEach(function (d) { byId[d.id] = d; });

  /* ---------- utilidades ---------- */
  function e(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function initials(n) {
    var p = String(n).split(' ').filter(Boolean);
    return ((p[0] || '')[0] || '') + ((p[1] || '')[0] || '');
  }
  function clock(m) {
    var h = Math.floor(m / 60), mm = m % 60, ap = h >= 12 ? 'PM' : 'AM';
    return (h % 12 === 0 ? 12 : h % 12) + ':' + (mm < 10 ? '0' : '') + mm + ' ' + ap;
  }
  function fmt(n) { return Number(n).toLocaleString('en-US'); }
  function avatar(n) { return '<span class="avatar" aria-hidden="true">' + e(initials(n)) + '</span>'; }
  function tierClass(t) { return t === 'Platinum' ? 'plat' : t === 'Gold' ? 'warn' : t === 'Silver' ? '' : 'bad'; }
  function tierPill(t) { return '<span class="pill ' + tierClass(t) + '">' + e(t) + '</span>'; }
  function scoreCol(s) { return s >= 90 ? '#6d28d9' : s >= 80 ? '#92400e' : s >= 70 ? '#475569' : '#b91c1c'; }
  function statusPill(s) {
    var m = { Active: 'ok', Delayed: 'bad', Completed: 'info', 'Not Started': '', Open: 'bad', 'In Review': 'warn', Closed: 'ok', Issue: 'bad', 'In Service': 'warn' };
    return '<span class="pill ' + (m[s] || '') + '">' + e(s) + '</span>';
  }
  function barCls(r) { return r.status === 'Delayed' ? 'bad' : r.pct === 100 ? 'ok' : ''; }
  function bar(p, cls) {
    return '<div class="bar ' + (cls || '') + '" role="img" aria-label="' + p + '%"><i style="width:' + p + '%"></i></div>';
  }
  function avgScore() {
    var t = 0;
    DB.DRIVERS.forEach(function (d) { t += d.score; });
    return t / DB.DRIVERS.length;
  }

  /* ---------- gráficos SVG propios ---------- */
  function lineChart(vals, labels, o) {
    var W = 480, H = 190, L = 40, R = 30, T = 16, B = 28;
    var min = o.min, max = o.max, n = vals.length;
    function X(i) { return L + (W - L - R) * i / (n - 1); }
    function Y(v) { return T + (H - T - B) * (1 - (v - min) / (max - min)); }
    var pts = vals.map(function (v, i) { return X(i).toFixed(1) + ',' + Y(v).toFixed(1); });
    var grid = '';
    for (var k = 0; k <= 4; k++) {
      var gv = min + (max - min) * k / 4, gy = Y(gv).toFixed(1);
      grid += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + gy + '" y2="' + gy + '" stroke="#e3e8f0"/>' +
        '<text x="' + (L - 6) + '" y="' + (Number(gy) + 4) + '" text-anchor="end">' + gv.toFixed(o.dec || 0) + '</text>';
    }
    var xl = labels.map(function (l, i) { return '<text x="' + X(i).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle">' + e(l) + '</text>'; }).join('');
    var dots = vals.map(function (v, i) {
      return '<circle cx="' + X(i).toFixed(1) + '" cy="' + Y(v).toFixed(1) + '" r="4" fill="#fff" stroke="#0f5fb8" stroke-width="2.5"/>';
    }).join('');
    var area = 'M' + pts[0] + ' L' + pts.slice(1).join(' L') + ' L' + X(n - 1).toFixed(1) + ',' + (H - B) + ' L' + L + ',' + (H - B) + ' Z';
    return '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + e(o.label) + '">' + grid +
      '<path d="' + area + '" fill="rgba(59,158,255,0.14)"/>' +
      '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#0f5fb8" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>' +
      dots + xl + '</svg>';
  }

  function barChart(vals, labels, o) {
    var W = 480, H = 190, L = 40, R = 14, T = 22, B = 28, n = vals.length;
    var max = o.max, min = o.min || 0, bw = (W - L - R) / n;
    var out = '';
    for (var k = 0; k <= 4; k++) {
      var gv = min + (max - min) * k / 4, gy = (T + (H - T - B) * (1 - k / 4)).toFixed(1);
      out += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + gy + '" y2="' + gy + '" stroke="#e3e8f0"/>' +
        '<text x="' + (L - 6) + '" y="' + (Number(gy) + 4) + '" text-anchor="end">' + Math.round(gv) + '</text>';
    }
    vals.forEach(function (v, i) {
      var h = (H - T - B) * (v - min) / (max - min), x = L + bw * i + bw * 0.18, w = bw * 0.64, y = H - B - h;
      var last = i === n - 1;
      out += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + Math.max(h, 1).toFixed(1) +
        '" rx="5" fill="' + (o.colors ? o.colors[i] : last ? '#0f5fb8' : '#9cc6f2') + '"/>' +
        '<text x="' + (x + w / 2).toFixed(1) + '" y="' + (y - 6).toFixed(1) + '" text-anchor="middle" style="font-weight:700">' + (o.suffix ? v + o.suffix : v) + '</text>' +
        '<text x="' + (x + w / 2).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle">' + e(labels[i]) + '</text>';
    });
    return '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + e(o.label) + '">' + out + '</svg>';
  }

  function donut(segs, label) {
    var tot = 0, C = 2 * Math.PI * 52, off = 0, out = '';
    segs.forEach(function (s) { tot += s.v; });
    segs.forEach(function (s) {
      var len = C * s.v / tot;
      out += '<circle cx="70" cy="70" r="52" fill="none" stroke="' + s.c + '" stroke-width="22" stroke-dasharray="' + len.toFixed(2) + ' ' + (C - len).toFixed(2) +
        '" stroke-dashoffset="' + (-off).toFixed(2) + '" transform="rotate(-90 70 70)"/>';
      off += len;
    });
    return '<svg viewBox="0 0 140 140" width="140" height="140" role="img" aria-label="' + e(label) + '">' + out +
      '<text x="70" y="68" text-anchor="middle" style="font-size:24px;font-weight:800;fill:#0a1f33">' + tot + '</text>' +
      '<text x="70" y="86" text-anchor="middle" style="font-size:11px">drivers</text></svg>';
  }

  function ring(score, size) {
    var r = 42, C = 2 * Math.PI * r, p = C * score / 100, col = scoreCol(score);
    return '<svg viewBox="0 0 100 100" width="' + size + '" height="' + size + '" role="img" aria-label="Score ' + score + ' of 100">' +
      '<circle cx="50" cy="50" r="' + r + '" fill="none" stroke="#e3e8f0" stroke-width="10"/>' +
      '<circle cx="50" cy="50" r="' + r + '" fill="none" stroke="' + col + '" stroke-width="10" stroke-linecap="round" stroke-dasharray="' + p.toFixed(1) + ' ' + C.toFixed(1) + '" transform="rotate(-90 50 50)"/>' +
      '<text x="50" y="57" text-anchor="middle" style="font-size:26px;font-weight:800;fill:#0a1f33">' + score + '</text></svg>';
  }

  /* ---------- iconos ---------- */
  var ICON = {
    dashboard: '<path d="M3 13h8V3H3zM13 21h8V11h-8zM3 21h8v-6H3zM13 9h8V3h-8z"/>',
    dispatch: '<path d="M3 17h2a3 3 0 0 0 6 0h2a3 3 0 0 0 6 0h2v-5l-3-5h-6v8H3z"/>',
    drivers: '<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6"/><path d="M17 4a4 4 0 0 1 0 8M22 21c0-3-2-5-4-5.6"/>',
    incidents: '<path d="M12 3 2 20h20z"/><path d="M12 10v5M12 18h.01"/>',
    reports: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'
  };
  function icon(k) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[k] + '</svg>';
  }
  var VIEWS = [
    ['dashboard', 'Dashboard'], ['dispatch', 'Dispatch'], ['drivers', 'Drivers'], ['incidents', 'Incidents'], ['reports', 'Reports']
  ];

  /* ---------- vistas ---------- */
  function counts() {
    var c = { Active: 0, Delayed: 0, Completed: 0, 'Not Started': 0 };
    S.routes.forEach(function (r) { c[r.status]++; });
    return c;
  }
  function stops() {
    var d = 0, t = 0;
    S.routes.forEach(function (r) { t += r.stops; d += Math.round(r.stops * r.pct / 100); });
    return { done: d, total: t };
  }
  function openInc() { return S.incidents.filter(function (i) { return i.status !== 'Closed'; }); }

  function head(title, sub, actions) {
    return '<div class="mobile-brand" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 32 32"><rect x="1" y="6" width="30" height="20" rx="5" fill="#3b9eff"/><rect x="20" y="10" width="8" height="12" rx="2" fill="#0a1f33"/></svg><span>FloRide<i> Delivery</i></span></div>' +
      '<div class="page-head"><div><h1 id="h1" tabindex="-1">' + e(title) + '</h1><p class="sub">' + e(sub) + '</p></div>' +
      (actions ? '<div class="chips">' + actions + '</div>' : '') + '</div>';
  }
  function simBtn() {
    return '<button class="btn" data-act="sim" data-k="sim">Simulate +10 min</button>';
  }

  function vDashboard() {
    var c = counts(), st = stops(), inc = openInc();
    var atRisk = DB.DRIVERS.filter(function (d) { return d.score < 75; });
    var wavePct = S.waves.map(function (ids, w) {
      var rs = S.routes.filter(function (r) { return r.wave === w + 1; });
      var t = 0; rs.forEach(function (r) { t += r.pct; });
      return Math.round(t / rs.length);
    });
    return head('Good morning, ' + DB.USER.name.split(' ')[0], 'Tuesday, May 26, 2026 · ' + clock(S.clock) + ' · ' + DB.STATION, simBtn()) +
      '<section class="grid kpis" aria-label="Key figures">' +
        '<div class="card kpi blue"><div class="l">Routes today</div><div class="v">' + S.routes.length + '</div><div class="s">' + c.Active + ' active · ' + c.Completed + ' completed</div></div>' +
        '<div class="card kpi green"><div class="l">Stops delivered</div><div class="v">' + fmt(st.done) + '</div><div class="s">of ' + fmt(st.total) + ' (' + Math.round(100 * st.done / st.total) + '%)</div></div>' +
        '<div class="card kpi red"><div class="l">Open incidents</div><div class="v">' + inc.length + '</div><div class="s">' + c.Delayed + ' delayed routes</div></div>' +
        '<div class="card kpi amber"><div class="l">Weekly score avg</div><div class="v">' + avgScore().toFixed(1) + '</div><div class="s">vs ' + DB.TRENDS.score[4].toFixed(1) + ' last week</div></div>' +
      '</section>' +
      '<div class="grid two" style="margin-bottom:16px">' +
        '<section class="card"><div class="card-h"><h2>Progress by wave</h2><span class="small muted">avg % of stops</span></div><div class="card-b">' +
          barChart(wavePct, DB.WAVE_TIMES.map(function (t, i) { return 'W' + (i + 1) + ' · ' + t; }), { max: 100, suffix: '%', label: 'Average route progress per wave: ' + wavePct.map(function (p, i) { return 'wave ' + (i + 1) + ' ' + p + '%'; }).join(', '), colors: ['#1d4ed8', '#b91c1c', '#15803d', '#92400e'] }) +
        '</div></section>' +
        '<section class="card"><div class="card-h"><h2>On-time delivery, last 6 weeks</h2><span class="pill ok">' + DB.TRENDS.otd[5] + '%</span></div><div class="card-b">' +
          lineChart(DB.TRENDS.otd, DB.WEEKS, { min: 86, max: 94, dec: 0, label: 'On-time delivery percentage by week, rising from ' + DB.TRENDS.otd[0] + ' to ' + DB.TRENDS.otd[5] }) +
        '</div></section>' +
      '</div>' +
      '<div class="grid two">' +
        '<section class="card"><div class="card-h"><h2>Open incidents</h2><button class="link" data-act="go" data-v="incidents">View all</button></div><ul class="list">' +
          (inc.length ? inc.map(function (i) {
            return '<li><div class="row sp"><div><b>' + e(i.driver) + ' — ' + e(i.type) + '</b><div class="small muted">' + e(i.id) + ' · ' + e(i.date) + '</div></div>' + statusPill(i.status) + '</div></li>';
          }).join('') : '<li class="muted">No open incidents.</li>') +
        '</ul></section>' +
        '<section class="card"><div class="card-h"><h2>Drivers at risk</h2><button class="link" data-act="go" data-v="drivers">View all</button></div><ul class="list">' +
          atRisk.map(function (d) {
            return '<li><button class="row sp" style="width:100%;text-align:left;min-height:44px" data-act="driver" data-id="' + d.id + '" data-k="risk-' + d.id + '"><span class="row">' + avatar(d.name) + '<span><b>' + e(d.name) + '</b><span class="small muted" style="display:block">' + e(d.tier) + ' · ' + e(d.id) + '</span></span></span><b style="font-size:20px;color:' + scoreCol(d.score) + '">' + d.score + '</b></button></li>';
          }).join('') +
        '</ul></section>' +
        '<section class="card"><div class="card-h"><h2>Live activity</h2><span class="small muted">in memory</span></div><ul class="list feed">' +
          S.log.map(function (l) { return '<li><span class="mono small muted">' + e(l.t) + '</span> &nbsp;' + e(l.m) + '</li>'; }).join('') +
        '</ul></section>' +
        '<section class="card"><div class="card-h"><h2>Announcements</h2></div><ul class="list">' +
          DB.ANNOUNCEMENTS.map(function (a) {
            return '<li><div class="row sp"><b>' + e(a.title) + '</b>' + (a.urgent ? '<span class="pill bad">Urgent</span>' : '') + '</div><p class="small muted" style="margin-top:4px">' + e(a.body) + ' — ' + e(a.from) + '</p></li>';
          }).join('') +
        '</ul></section>' +
      '</div>';
  }

  function routeRow(r) {
    var act = '';
    if (!r.driver) act = '<button class="btn sm" data-act="assign" data-id="' + r.id + '" data-k="as-' + r.id + '"' + (S.standby.length ? '' : ' disabled') + '>Assign standby</button>';
    else if (r.status === 'Active') act = '<button class="btn alt sm" data-act="delay" data-id="' + r.id + '" data-k="dl-' + r.id + '">Flag delay</button>';
    else if (r.status === 'Delayed') act = '<button class="btn alt sm" data-act="delay" data-id="' + r.id + '" data-k="dl-' + r.id + '">Clear delay</button>';
    else if (r.status === 'Not Started') act = '<button class="btn alt sm" data-act="start" data-id="' + r.id + '" data-k="st-' + r.id + '">Start route</button>';
    else act = '<span class="small muted">—</span>';
    return '<tr><td data-l="Route" class="mono">' + e(r.id) + '</td>' +
      '<td data-l="Driver">' + (r.driver ? '<b>' + e(r.driver) + '</b>' : '<span class="pill warn">Unassigned</span>') + '</td>' +
      '<td data-l="Zone">' + e(r.zone) + '</td><td data-l="Stops" class="num">' + r.stops + '</td>' +
      '<td data-l="Progress"><div class="row">' + bar(r.pct, barCls(r)) + '<span class="small muted num" style="width:34px">' + r.pct + '%</span></div></td>' +
      '<td data-l="Status">' + statusPill(r.status) + '</td><td data-l="Action">' + act + '</td></tr>';
  }

  function vDispatch() {
    var c = counts();
    var tabs = '<button class="chip" data-act="rtab" data-t="routes" data-k="tab-routes" aria-pressed="' + (S.rtab === 'routes') + '">Routes</button>' +
      '<button class="chip" data-act="rtab" data-t="waves" data-k="tab-waves" aria-pressed="' + (S.rtab === 'waves') + '">Wave board</button>';
    var body;
    if (S.rtab === 'routes') {
      var f = [['all', 'All'], ['Active', 'Active'], ['Delayed', 'Delayed'], ['Completed', 'Completed'], ['Not Started', 'Not started']];
      var list = S.routes.filter(function (r) { return S.routeFilter === 'all' || r.status === S.routeFilter; });
      body = '<div class="chips" role="group" aria-label="Filter routes" style="margin-bottom:14px">' +
        f.map(function (x) {
          var n = x[0] === 'all' ? S.routes.length : c[x[0]];
          return '<button class="chip" data-act="rf" data-f="' + x[0] + '" data-k="rf-' + x[0] + '" aria-pressed="' + (S.routeFilter === x[0]) + '">' + x[1] + ' (' + n + ')</button>';
        }).join('') + '</div>' +
        '<div class="card tbl-wrap"><table class="tbl"><thead><tr><th>Route</th><th>Driver</th><th>Zone</th><th>Stops</th><th>Progress</th><th>Status</th><th>Action</th></tr></thead><tbody>' +
        list.map(routeRow).join('') + '</tbody></table></div>';
    } else {
      body = '<p class="hint" style="margin-bottom:12px">Select a driver, then select another to swap their wave positions.' + (S.sel ? ' <b>Selected: ' + e(byId[S.sel].name) + '</b>' : '') + '</p>' +
        '<div class="grid waves">' + S.waves.map(function (ids, w) {
          return '<section class="card wave wave-' + (w + 1) + '"><div class="wave-h"><span>Wave ' + (w + 1) + '</span><span>' + e(DB.WAVE_TIMES[w]) + '</span></div><div class="wave-b">' +
            ids.map(function (id, p) {
              var d = byId[id];
              return '<button class="slot" data-act="slot" data-id="' + id + '" data-k="sl-' + id + '" aria-pressed="' + (S.sel === id) + '"><span class="pos">' + (p + 1) + '</span><span><span class="n">' + e(d.name) + '</span><span class="v">' + e(d.van) + '</span></span></button>';
            }).join('') + '</div></section>';
        }).join('') + '</div>';
    }
    return head('Dispatch', c.Active + ' active · ' + c.Delayed + ' delayed · ' + c.Completed + ' completed · ' + clock(S.clock), tabs + simBtn()) + body;
  }

  function driverCards() {
    var q = S.q.trim().toLowerCase();
    var list = DB.DRIVERS.filter(function (d) {
      return (S.tierF === 'all' || d.tier === S.tierF) && (!q || d.name.toLowerCase().indexOf(q) > -1 || d.id.toLowerCase().indexOf(q) > -1);
    });
    if (!list.length) return '<p class="muted">No drivers match.</p>';
    return '<div class="grid dgrid">' + list.map(function (d) {
      return '<button class="card dcard" data-act="driver" data-id="' + d.id + '" data-k="dc-' + d.id + '"><div class="row sp"><span class="row">' + avatar(d.name) + '<span><b>' + e(d.name) + '</b><span class="small muted mono" style="display:block">' + e(d.id) + '</span></span></span><span class="score" style="color:' + scoreCol(d.score) + '">' + d.score + '</span></div>' +
        '<div class="row sp" style="margin-top:10px">' + tierPill(d.tier) + '<span class="small muted">Wave ' + d.wave + ' · ' + e(d.van) + '</span></div></button>';
    }).join('') + '</div>';
  }

  function vDrivers() {
    var tiers = ['all', 'Platinum', 'Gold', 'Silver', 'Bronze'];
    return head('Drivers', DB.DRIVERS.length + ' drivers · average score ' + avgScore().toFixed(1), '') +
      '<div class="row" style="flex-wrap:wrap;margin-bottom:16px;gap:12px">' +
        '<div class="field" style="margin:0;flex:1 1 220px"><label for="q">Search by name or ID</label><input id="q" type="search" data-k="q" value="' + e(S.q) + '" placeholder="e.g. Nora" autocomplete="off"></div>' +
        '<div class="chips" role="group" aria-label="Filter by tier" style="align-self:flex-end">' + tiers.map(function (t) {
          return '<button class="chip" data-act="tier" data-t="' + t + '" data-k="tr-' + t + '" aria-pressed="' + (S.tierF === t) + '">' + (t === 'all' ? 'All tiers' : t) + '</button>';
        }).join('') + '</div></div>' +
      '<div id="dlist" aria-live="polite">' + driverCards() + '</div>';
  }

  function incCard(i) {
    var nxt = i.status === 'Open' ? 'Move to review' : i.status === 'In Review' ? 'Close incident' : '';
    return '<article class="card inc ' + i.priority + '"><div class="row sp" style="align-items:flex-start"><div>' +
      '<div class="chips" style="gap:6px"><span class="pill ' + (i.priority === 'high' ? 'bad' : i.priority === 'medium' ? 'warn' : 'ok') + '">' + e(i.priority.toUpperCase()) + '</span><span class="pill">' + e(i.type) + '</span></div>' +
      '<h3 style="font-size:15px;margin-top:10px">' + e(i.driver) + ' <span class="muted mono" style="font-weight:500;font-size:13px">· ' + e(i.van) + '</span></h3>' +
      '<p>' + e(i.desc) + '</p><div class="small muted mono">' + e(i.id) + ' · ' + e(i.date) + '</div></div>' +
      '<div style="text-align:right;display:flex;flex-direction:column;gap:8px;align-items:flex-end">' + statusPill(i.status) +
      (nxt ? '<button class="btn alt sm" data-act="inc" data-id="' + e(i.id) + '" data-k="in-' + e(i.id) + '">' + nxt + '</button>' : '') + '</div></div></article>';
  }

  function vIncidents() {
    return head('Incidents & van reports', openInc().length + ' open · ' + S.incidents.length + ' logged', '') +
      '<div class="grid" style="grid-template-columns:minmax(0,1fr) minmax(0,360px);align-items:start" id="incgrid">' +
        '<div style="display:flex;flex-direction:column;gap:12px" aria-label="Incident list">' + S.incidents.map(incCard).join('') + '</div>' +
        '<section class="card"><div class="card-h"><h2>Report a van incident</h2></div><form class="card-b" id="incform" novalidate>' +
          '<div class="field"><label for="f-van">Van ID *</label><input id="f-van" placeholder="FR-110" autocomplete="off"></div>' +
          '<div class="field"><label for="f-cat">Category</label><select id="f-cat"><option>Vehicle Issue</option><option>Customer Report</option><option>Accident</option><option>Other</option></select></div>' +
          '<div class="field"><label for="f-desc">Description *</label><textarea id="f-desc" placeholder="What happened, when, current status of the van…"></textarea></div>' +
          '<p class="hint" id="f-err" role="alert" style="color:#b91c1c;margin-bottom:10px"></p>' +
          '<button class="btn" type="submit">Submit report</button></form></section>' +
      '</div>';
  }

  function vReports() {
    var tiers = ['Platinum', 'Gold', 'Silver', 'Bronze'], cols = ['#6d28d9', '#d97706', '#64748b', '#b91c1c'];
    var segs = tiers.map(function (t, i) { return { v: DB.DRIVERS.filter(function (d) { return d.tier === t; }).length, c: cols[i], t: t }; });
    var avail = DB.FLEET.filter(function (v) { return v.status === 'Active'; }).length;
    var fl = DB.FLEET.filter(function (v) { return S.fleetF === 'all' || v.status !== 'Active'; });
    return head('Reports & fleet', 'Performance trends, fleet status and downloadable reports', '') +
      '<section class="grid kpis" aria-label="Key figures">' +
        '<div class="card kpi blue"><div class="l">Routes this week</div><div class="v">' + DB.TRENDS.routes[5] + '</div><div class="s">+' + (DB.TRENDS.routes[5] - DB.TRENDS.routes[4]) + ' vs last week</div></div>' +
        '<div class="card kpi green"><div class="l">On-time delivery</div><div class="v">' + DB.TRENDS.otd[5] + '%</div><div class="s">+' + (DB.TRENDS.otd[5] - DB.TRENDS.otd[4]).toFixed(1) + ' pts</div></div>' +
        '<div class="card kpi amber"><div class="l">Team score avg</div><div class="v">' + avgScore().toFixed(1) + '</div><div class="s">company-wide</div></div>' +
        '<div class="card kpi green"><div class="l">Fleet availability</div><div class="v">' + avail + '/' + DB.FLEET.length + '</div><div class="s">' + (DB.FLEET.length - avail) + ' out of rotation</div></div>' +
      '</section>' +
      '<div class="grid two" style="margin-bottom:16px">' +
        '<section class="card"><div class="card-h"><h2>Routes completed per week</h2></div><div class="card-b">' +
          barChart(DB.TRENDS.routes, DB.WEEKS, { min: 100, max: 132, label: 'Routes completed per week: ' + DB.TRENDS.routes.join(', ') }) + '</div></section>' +
        '<section class="card"><div class="card-h"><h2>Tier distribution</h2></div><div class="card-b row" style="gap:24px;flex-wrap:wrap">' +
          donut(segs, 'Drivers by tier: ' + segs.map(function (s) { return s.t + ' ' + s.v; }).join(', ')) +
          '<div class="legend" style="flex-direction:column;margin:0">' + segs.map(function (s) { return '<span><i style="background:' + s.c + '"></i>' + s.t + ' · ' + s.v + '</span>'; }).join('') + '</div></div></section>' +
      '</div>' +
      '<section class="card" style="margin-bottom:16px"><div class="card-h"><h2>Fleet status</h2><div class="chips" role="group" aria-label="Filter fleet">' +
        '<button class="chip" data-act="ff" data-f="all" data-k="ff-all" aria-pressed="' + (S.fleetF === 'all') + '">All</button>' +
        '<button class="chip" data-act="ff" data-f="attn" data-k="ff-attn" aria-pressed="' + (S.fleetF === 'attn') + '">Needs attention</button></div></div>' +
        '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Van</th><th class="hide-t">Plate</th><th>Driver</th><th>Status</th><th>Mileage</th><th class="hide-t">Last inspection</th><th>Fuel</th></tr></thead><tbody>' +
        fl.map(function (v) {
          return '<tr><td data-l="Van" class="mono"><b>' + e(v.id) + '</b></td><td data-l="Plate" class="mono hide-t">' + e(v.plate) + '</td><td data-l="Driver">' + e(v.driver) + '</td><td data-l="Status">' + statusPill(v.status) + '</td>' +
            '<td data-l="Mileage" class="num">' + fmt(v.mileage) + ' mi</td><td data-l="Last inspection" class="hide-t">' + e(v.lastInsp) + '</td>' +
            '<td data-l="Fuel"><div class="row">' + bar(v.fuel, v.fuel > 60 ? 'ok' : v.fuel > 30 ? 'warn' : 'bad') + '<span class="small muted num" style="width:34px">' + v.fuel + '%</span></div></td></tr>';
        }).join('') + '</tbody></table></div></section>' +
      '<div class="grid rcards">' + DB.REPORT_CARDS.map(function (r, i) {
        return '<article class="card kpi"><div class="row sp" style="align-items:flex-start"><h3 style="font-size:15px">' + e(r.title) + '</h3><span class="pill info">' + r.type + '</span></div>' +
          '<p class="small muted" style="margin:8px 0 12px">' + e(r.desc) + '</p><div class="row sp"><span class="small muted">' + e(r.date) + '</span><button class="link" data-act="dl" data-i="' + i + '" data-k="dl' + i + '">Download</button></div></article>';
      }).join('') + '</div>';
  }

  var RENDER = { dashboard: vDashboard, dispatch: vDispatch, drivers: vDrivers, incidents: vIncidents, reports: vReports };
  var TITLES = { dashboard: 'Dashboard', dispatch: 'Dispatch', drivers: 'Drivers', incidents: 'Incidents', reports: 'Reports' };

  /* ---------- render ---------- */
  function render(focusH1) {
    var main = document.getElementById('main');
    var ak = document.activeElement && document.activeElement.getAttribute && document.activeElement.getAttribute('data-k');
    var selStart = null;
    if (ak === 'q') selStart = document.activeElement.selectionStart;
    main.innerHTML = RENDER[S.view]();
    document.getElementById('nav').innerHTML = VIEWS.map(function (v) {
      return '<button data-act="go" data-v="' + v[0] + '"' + (v[0] === S.view ? ' aria-current="page"' : '') + '>' + icon(v[0]) + '<span>' + v[1] + '</span></button>';
    }).join('');
    document.title = TITLES[S.view] + ' — FloRide Delivery (fictional data demo)';
    if (focusH1) {
      var h = document.getElementById('h1');
      if (h) h.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    } else if (ak) {
      var el = main.querySelector('[data-k="' + ak + '"]');
      if (el) { el.focus({ preventScroll: true }); if (selStart != null && el.setSelectionRange) { try { el.setSelectionRange(selStart, selStart); } catch (x) { /* noop */ } } }
    }
    var ff = document.getElementById('incform');
    if (ff) ff.addEventListener('submit', submitIncident);
  }

  var toastT;
  function toast(m) {
    var t = document.getElementById('toast');
    t.textContent = m;
    t.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(function () { t.classList.remove('on'); }, 2600);
  }
  function log(m) { S.log.unshift({ t: clock(S.clock), m: m }); S.log = S.log.slice(0, 30); }
  function routeOf(id) { return S.routes.filter(function (r) { return r.id === id; })[0]; }

  /* ---------- diálogo de conductor ---------- */
  function openDriver(id) {
    var d = byId[id], dlg = document.getElementById('dlg');
    if (!d || !dlg) return;
    var done = !!S.coaching[id];
    dlg.innerHTML = '<div class="dlg-h"><div class="row">' + avatar(d.name) + '<div><h2 id="dlg-title" style="font-size:20px">' + e(d.name) + '</h2><div class="small muted mono">' + e(d.id) + ' · ' + e(d.van) + ' · Wave ' + d.wave + '</div></div></div>' +
      '<button class="x" data-act="close" aria-label="Close">×</button></div><div class="dlg-b">' +
      '<div class="ring-wrap">' + ring(d.score, 110) + '<div>' + tierPill(d.tier) + '<p class="small muted" style="margin:8px 0 4px">Last 6 weeks</p>' +
        lineChart(d.hist, DB.WEEKS.map(function (w) { return w.split(' ')[1]; }), { min: Math.min.apply(null, d.hist) - 3, max: Math.max.apply(null, d.hist) + 3, label: 'Score history: ' + d.hist.join(', ') }).replace('class="chart"', 'class="chart" style="width:260px;max-width:100%"') + '</div></div>' +
      d.metrics.map(function (m) {
        return '<div class="mrow"><span>' + e(m.name) + '</span>' + bar(m.score, m.score >= 85 ? 'ok' : m.score >= 75 ? '' : m.score >= 65 ? 'warn' : 'bad') + '<b>' + m.score + '</b></div>';
      }).join('') +
      '<p class="small" style="margin:14px 0 4px"><b>Phone</b> ' + e(d.phone) + '</p><p class="small" style="margin:0 0 16px"><b>Address</b> ' + e(d.addr) + '</p>' +
      '<div class="row" style="gap:10px;flex-wrap:wrap"><button class="btn" data-act="coach" data-id="' + id + '" id="coachbtn"' + (done ? ' disabled' : '') + '>' + (done ? 'Coaching scheduled' : 'Schedule coaching') + '</button>' +
      '<button class="btn alt" data-act="close">Close</button></div></div>';
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
  }
  var lastTrigger = null;
  function closeDlg() {
    var dlg = document.getElementById('dlg');
    if (dlg.close) dlg.close(); else dlg.removeAttribute('open');
  }

  /* ---------- incidentes ---------- */
  function submitIncident(ev) {
    ev.preventDefault();
    var van = document.getElementById('f-van').value.trim(), desc = document.getElementById('f-desc').value.trim();
    var err = document.getElementById('f-err');
    if (!van || !desc) { err.textContent = 'Van ID and description are required.'; (van ? document.getElementById('f-desc') : document.getElementById('f-van')).focus(); return; }
    var n = 200 + S.incidents.length + 1;
    var veh = DB.FLEET.filter(function (v) { return v.id.toLowerCase() === van.toLowerCase(); })[0];
    var inc = { id: 'INC-' + n, date: 'May 26 · ' + clock(S.clock), driver: veh ? veh.driver : 'Unknown driver', van: van.toUpperCase(), type: document.getElementById('f-cat').value, desc: desc, status: 'Open', priority: 'medium' };
    S.incidents.unshift(inc);
    log(inc.id + ' opened: ' + inc.type + ' on ' + inc.van + '.');
    render(false);
    toast('Report submitted. Dispatcher notified (demo).');
  }

  /* ---------- simulación ---------- */
  function simulate() {
    S.clock += 10;
    S.routes.forEach(function (r, i) {
      if (r.status === 'Active') {
        r.pct = Math.min(100, r.pct + 6 + (i % 4));
        if (r.pct === 100) { r.status = 'Completed'; log(r.id + ' completed — ' + r.zone + '.'); }
      } else if (r.status === 'Delayed') {
        r.pct = Math.min(100, r.pct + 2);
      } else if (r.status === 'Not Started' && r.driver) {
        r.status = 'Active'; r.pct = 3; log(r.id + ' started — ' + r.zone + '.');
      }
    });
    log('Simulated +10 min. Station time ' + clock(S.clock) + '.');
    render(false);
    toast('Clock advanced to ' + clock(S.clock));
  }

  /* ---------- eventos ---------- */
  function onClick(ev) {
    var t = ev.target.closest ? ev.target.closest('[data-act]') : null;
    if (!t) return;
    var a = t.getAttribute('data-act'), id = t.getAttribute('data-id'), r;
    switch (a) {
      case 'go': S.view = t.getAttribute('data-v'); if (g.location) g.location.hash = S.view; render(true); break;
      case 'sim': simulate(); break;
      case 'rtab': S.rtab = t.getAttribute('data-t'); S.sel = null; render(false); break;
      case 'rf': S.routeFilter = t.getAttribute('data-f'); render(false); break;
      case 'delay':
        r = routeOf(id); r.status = r.status === 'Active' ? 'Delayed' : 'Active';
        log(r.id + (r.status === 'Delayed' ? ' flagged as delayed.' : ' delay cleared.')); render(false);
        toast(r.id + (r.status === 'Delayed' ? ' flagged as delayed' : ' back on track')); break;
      case 'start':
        r = routeOf(id); r.status = 'Active'; r.pct = 3; log(r.id + ' started — ' + r.zone + '.'); render(false); toast(r.id + ' started'); break;
      case 'assign':
        r = routeOf(id); var sb = S.standby.shift();
        if (sb) { r.driver = sb.name; r.driverId = sb.id; r.status = 'Active'; r.pct = 3; log(sb.name + ' assigned to ' + r.id + '.'); render(false); toast(sb.name + ' assigned to ' + r.id); }
        break;
      case 'slot':
        if (!S.sel) { S.sel = id; }
        else if (S.sel === id) { S.sel = null; }
        else { swap(S.sel, id); S.sel = null; }
        render(false); break;
      case 'tier': S.tierF = t.getAttribute('data-t'); render(false); break;
      case 'driver': lastTrigger = t; openDriver(id); break;
      case 'close': closeDlg(); break;
      case 'coach':
        S.coaching[id] = true; log('Coaching scheduled for ' + byId[id].name + '.');
        t.disabled = true; t.textContent = 'Coaching scheduled'; toast('Coaching session scheduled (demo)'); break;
      case 'inc':
        var inc = S.incidents.filter(function (i) { return i.id === id; })[0];
        inc.status = inc.status === 'Open' ? 'In Review' : 'Closed'; log(inc.id + ' → ' + inc.status + '.'); render(false); break;
      case 'ff': S.fleetF = t.getAttribute('data-f'); render(false); break;
      case 'dl': toast('Demo only — no file is generated.'); break;
    }
  }

  function swap(a, b) {
    var wa = -1, pa = -1, wb = -1, pb = -1;
    S.waves.forEach(function (ids, w) {
      var i = ids.indexOf(a), j = ids.indexOf(b);
      if (i > -1) { wa = w; pa = i; }
      if (j > -1) { wb = w; pb = j; }
    });
    S.waves[wa][pa] = b; S.waves[wb][pb] = a;
    log('Swapped ' + byId[a].name + ' and ' + byId[b].name + ' on the wave board.');
    toast('Swapped ' + byId[a].name + ' ⇄ ' + byId[b].name);
  }

  function onInput(ev) {
    if (ev.target && ev.target.id === 'q') {
      S.q = ev.target.value;
      document.getElementById('dlist').innerHTML = driverCards();
    }
  }

  function fromHash() {
    var h = (g.location && g.location.hash || '').replace('#', '');
    if (RENDER[h]) S.view = h;
  }

  function boot() {
    document.getElementById('me').innerHTML = '<b>' + e(DB.USER.name) + '</b><span>' + e(DB.USER.title) + '</span><br><span class="small">' + e(DB.STATION) + '</span>';
    fromHash();
    document.addEventListener('click', onClick);
    document.addEventListener('input', onInput);
    g.addEventListener('hashchange', function () { fromHash(); render(true); });
    document.getElementById('dlg').addEventListener('close', function () {
      if (lastTrigger && document.body.contains(lastTrigger)) lastTrigger.focus();
      else if (lastTrigger) { var k = lastTrigger.getAttribute('data-k'), el = k && document.querySelector('[data-k="' + k + '"]'); if (el) el.focus(); }
    });
    document.getElementById('dlg').addEventListener('click', function (ev) { if (ev.target === this) closeDlg(); });
    render(false);
  }

  g.FR = { S: S, views: RENDER, openDriver: openDriver };
  if (typeof document !== 'undefined' && document.getElementById && document.getElementById('main')) boot();
})(typeof window !== 'undefined' ? window : globalThis);
