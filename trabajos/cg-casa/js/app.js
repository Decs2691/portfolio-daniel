/* C&G Casa · demo estática. Estado en memoria (sin red, sin almacenamiento). */
(function () {
  "use strict";

  var SEED = window.DEMO_SEED;
  var S; // estado
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function reset() { S = clone(SEED); S.store = false; S.nextId = 1000; }
  reset();

  // ---------- utilidades ----------
  var fmt0 = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  var fmt2 = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
  function usd(c) { return fmt2.format(c / 100); }
  function usd0(c) { return fmt0.format(Math.round(c / 100)); }
  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }
  function parseMoney(v) {
    var n = parseFloat(String(v).replace(/[^0-9.]/g, ""));
    return isFinite(n) && n > 0 ? Math.round(n * 100) : 0;
  }
  function person(k) { return S.people[k]; }
  function cat(id) { return S.categories.filter(function (c) { return c.id === id; })[0]; }
  function sum(arr, f) { return arr.reduce(function (a, x) { return a + f(x); }, 0); }
  function spentBy(id) { return sum(S.tx.filter(function (t) { return t.cat === id; }), function (t) { return t.amt; }); }
  function totalSpent() { return sum(S.tx, function (t) { return t.amt; }); }
  function pendingBills() { return S.bills.filter(function (b) { return !b.paid; }); }
  function dayLabel(d) { return d + " dic"; }
  function ic(name) { return '<svg class="ic" aria-hidden="true"><use href="#i-' + name + '"/></svg>'; }

  function log(who, text) { S.activity.unshift({ who: who, text: text, when: "ahora" }); S.activity = S.activity.slice(0, 6); }

  var toastTimer;
  function toast(msg) {
    var t = $("#toast");
    t.textContent = msg; t.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("on"); }, 2600);
  }

  // ---------- gráficos ----------
  function donut() {
    var total = totalSpent(), acc = 0, parts = "";
    S.categories.forEach(function (c) {
      var v = spentBy(c.id);
      if (!v) return;
      var pct = v / total * 100;
      parts += '<circle r="15.915" cx="21" cy="21" fill="none" stroke="' + c.color + '" stroke-width="6" stroke-dasharray="' +
        Math.max(pct - 0.6, 0.1).toFixed(2) + ' ' + (100 - Math.max(pct - 0.6, 0.1)).toFixed(2) + '" stroke-dashoffset="' + (25 - acc).toFixed(2) + '"/>';
      acc += pct;
    });
    return '<svg class="donut" viewBox="0 0 42 42" role="img" aria-label="Gasto del mes por categoría, total ' + usd0(total) + '">' +
      '<circle r="15.915" cx="21" cy="21" fill="none" stroke="var(--surface-2)" stroke-width="6"/>' + parts +
      '<text x="21" y="22" text-anchor="middle" font-size="5.4">' + usd0(total) + '</text>' +
      '<text x="21" y="27" text-anchor="middle" font-size="2.4" style="fill:var(--muted);font-weight:700">GASTADO</text></svg>';
  }
  function legend() {
    return '<ul class="legend">' + S.categories.map(function (c) {
      return '<li><span class="dot" style="background:' + c.color + '"></span>' + esc(c.name) + '<span class="v">' + usd0(spentBy(c.id)) + '</span></li>';
    }).join("") + '</ul>';
  }
  function spark() {
    var vals = S.spark.slice();
    // el último día refleja los gastos de hoy anotados en la demo
    var todayAdded = sum(S.tx.filter(function (t) { return t.day === S.todayDay && t.id >= 1000; }), function (t) { return t.amt; });
    vals[vals.length - 1] += todayAdded;
    var max = Math.max.apply(null, vals), w = 14 * 20, bars = "";
    vals.forEach(function (v, i) {
      var h = Math.max(4, v / max * 76);
      bars += '<rect class="' + (i === vals.length - 1 ? "today" : "") + '" x="' + (i * 20 + 3) + '" y="' + (84 - h) + '" width="14" height="' + h + '" rx="4"/>';
    });
    return '<svg class="spark" viewBox="0 0 ' + w + ' 90" preserveAspectRatio="none" role="img" aria-label="Gasto diario de los últimos 14 días. Hoy: ' + usd(vals[13]) + '">' + bars + '</svg>';
  }
  function gauge(pct) {
    var p = Math.min(pct, 100), col = pct >= 70 ? "var(--destructive)" : pct >= 30 ? "var(--warning)" : "var(--success)";
    var len = 94.25; // semicírculo r=30
    return '<svg class="gauge" viewBox="0 0 80 46" role="img" aria-label="Utilización ' + Math.round(pct) + ' por ciento">' +
      '<path class="track" d="M10 40 A30 30 0 0 1 70 40" fill="none" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M10 40 A30 30 0 0 1 70 40" fill="none" stroke="' + col + '" stroke-width="8" stroke-linecap="round" stroke-dasharray="' + (len * p / 100).toFixed(1) + ' ' + len + '"/>' +
      '<text x="40" y="38" text-anchor="middle" font-size="12" font-weight="800" style="font-family:var(--font-display);fill:var(--text)">' + Math.round(pct) + '%</text></svg>';
  }

  // ---------- vistas ----------
  function alerts() {
    var out = [];
    var late = pendingBills().filter(function (b) { return b.day < S.todayDay; });
    if (late.length) out.push('<li class="alert destructive">' + ic("alert") + '<span>' + late.length + (late.length === 1 ? " pago atrasado" : " pagos atrasados") + ' por ' + usd(sum(late, function (b) { return b.amt; })) + '</span><a href="#/viernes">Ver</a></li>');
    S.categories.forEach(function (c) {
      var p = spentBy(c.id) / c.budget * 100;
      if (p >= 100) out.push('<li class="alert warning">' + ic("alert") + '<span>' + esc(c.name) + ' pasó el presupuesto (' + Math.round(p) + '%)</span><a href="#/finanzas">Ver</a></li>');
    });
    S.cards.forEach(function (k) {
      var p = k.bal / k.limit * 100;
      if (p >= 50) out.push('<li class="alert info">' + ic("alert") + '<span>' + esc(k.name) + ' al ' + Math.round(p) + '% de su límite</span><a href="#/tarjetas">Ver</a></li>');
    });
    return out.length ? '<ul class="alerts" aria-label="Avisos">' + out.join("") + '</ul>' : "";
  }

  function viewInicio() {
    var spent = totalSpent(), free = S.incomeCents - spent;
    var needed = S.items.filter(function (i) { return i.status === "needed"; }).length;
    var cart = S.items.filter(function (i) { return i.status === "in_cart"; }).length;
    var pend = pendingBills();
    var up = pend.slice().sort(function (a, b) { return a.day - b.day; }).slice(0, 4);
    return '' +
      '<div class="page-head"><div><h1 id="h1" tabindex="-1">Inicio</h1><p class="sub">viernes 11 de ' + S.month.toLowerCase() + '</p></div>' +
      '<button class="btn primary" type="button" data-open="expense">' + ic("plus") + 'Anotar gasto</button></div>' +
      '<div class="grid dash">' +
      '<section class="card hero span2" aria-label="Resumen del mes"><p class="eyebrow">Libre del mes</p>' +
      '<p class="money big">' + usd0(free) + '</p>' +
      '<div class="split"><div><p class="lbl">Ingresos</p><p class="money">' + usd0(S.incomeCents) + '</p></div><div><p class="lbl">Gastos</p><p class="money">' + usd0(spent) + '</p></div></div></section>' +
      '<section class="card" aria-label="Por pagar"><h2>Por pagar</h2><p class="money" style="font-size:30px">' + usd(sum(pend, function (b) { return b.amt; })) + '</p><p class="muted" style="margin-top:4px">' + pend.length + ' pagos pendientes este mes</p><a class="btn" style="margin-top:12px" href="#/viernes">Abrir Viernes de pagos</a></section>' +
      (alerts() ? '<div class="span3">' + alerts() + '</div>' : '') +
      '<section class="card span2"><h2>Gasto <small>últimos 14 días</small></h2>' + spark() + '</section>' +
      '<section class="card"><h2>Mercado</h2><p><span class="money" style="font-size:30px">' + needed + '</span> <span class="muted">por comprar</span></p><p class="muted" style="margin:4px 0 12px">' + cart + ' ya en el carrito</p><a class="btn" href="#/mercado">Ir a la lista</a></section>' +
      '<section class="card"><h2>Próximos pagos</h2>' + (up.length ? '<ul class="rows">' + up.map(function (b) {
        return '<li><div class="grow"><p class="t">' + esc(b.name) + '</p><p class="s">' + dayLabel(b.day) + '</p></div>' + (b.day < S.todayDay ? '<span class="pill late">Atrasado</span>' : '') + '<span class="money">' + usd(b.amt) + '</span></li>';
      }).join("") + '</ul>' : '<p class="muted">Todo pagado.</p>') + '</section>' +
      '<section class="card"><h2>Lo que hizo el otro</h2><ul class="feed">' + S.activity.slice(0, 4).map(function (a) {
        return '<li><span class="avatar ' + (a.who === "ana" ? "a1" : "a2") + '" aria-hidden="true">' + person(a.who).charAt(0) + '</span><span><strong>' + esc(person(a.who)) + '</strong> ' + esc(a.text) + '</span><span class="when">' + esc(a.when) + '</span></li>';
      }).join("") + '</ul></section>' +
      '<section class="card span3"><h2>Todo en un toque</h2><ul class="shortcuts">' +
      [["finanzas", "wallet", "Finanzas"], ["viernes", "cal", "Viernes de pagos"], ["tarjetas", "card", "Tarjetas"], ["mercado", "basket", "Mercado"]].map(function (r) {
        return '<li><a href="#/' + r[0] + '">' + ic(r[1]) + r[2] + '</a></li>';
      }).join("") + '</ul></section></div>';
  }

  function viewFinanzas() {
    var spent = totalSpent(), free = S.incomeCents - spent;
    return '' +
      '<div class="page-head"><div><h1 id="h1" tabindex="-1">Finanzas</h1><p class="sub">' + S.month + ' · resumen del mes</p></div>' +
      '<button class="btn primary" type="button" data-open="expense">' + ic("plus") + 'Anotar gasto</button></div>' +
      '<div class="grid" style="margin-bottom:14px"><section class="card hero" aria-label="Resumen"><p class="eyebrow">Libre del mes</p><p class="money big">' + usd0(free) + '</p>' +
      '<div class="split"><div><p class="lbl">Ingresos</p><p class="money">' + usd0(S.incomeCents) + '</p></div><div><p class="lbl">Gastos</p><p class="money">' + usd0(spent) + '</p></div></div></section></div>' +
      '<div class="grid two">' +
      '<div class="grid"><section class="card"><h2>Por categoría</h2><div class="donut-wrap">' + donut() + legend() + '</div></section>' +
      '<section class="card"><h2>Presupuesto <small>gastado frente a lo planeado</small></h2>' + S.categories.map(function (c) {
        var v = spentBy(c.id), p = v / c.budget * 100, cls = p >= 100 ? "over" : p >= 85 ? "warn" : "";
        return '<div class="cat-row"><div class="line"><span><span class="dot" style="background:' + c.color + ';display:inline-block;margin-right:8px"></span>' + esc(c.name) + '</span><span class="money" style="font-size:14px">' + usd0(v) + ' <span class="muted" style="font-weight:500">/ ' + usd0(c.budget) + '</span></span></div>' +
          '<div class="bar ' + cls + '" role="progressbar" aria-label="' + esc(c.name) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.min(Math.round(p), 100) + '"><i style="width:' + Math.min(p, 100) + '%"></i></div>' +
          (p >= 100 ? '<span class="sr">Presupuesto superado</span>' : '') + '</div>';
      }).join("") + '</section></div>' +
      '<section class="card"><h2>Movimientos <small>' + S.tx.length + '</small></h2><ul class="rows">' + S.tx.slice().sort(function (a, b) { return b.day - a.day || b.id - a.id; }).slice(0, 12).map(function (t) {
        var c = cat(t.cat);
        return '<li><span class="dot" style="background:' + c.color + '" aria-hidden="true"></span><div class="grow"><p class="t">' + esc(t.desc) + '</p><p class="s">' + dayLabel(t.day) + ' · ' + esc(c.name) + '</p></div><span class="pill ' + t.who + '">' + esc(person(t.who)) + '</span><span class="money">' + usd(t.amt) + '</span></li>';
      }).join("") + '</ul></section></div>';
  }

  function viewMercado() {
    var needed = S.items.filter(function (i) { return i.status === "needed"; });
    var cart = S.items.filter(function (i) { return i.status === "in_cart"; });
    var aisles = {};
    S.items.forEach(function (i) { (aisles[i.aisle] = aisles[i.aisle] || []).push(i); });
    var est = sum(cart, function (i) { return i.price; });
    return '' +
      '<div class="page-head"><div><h1 id="h1" tabindex="-1">Mercado</h1><p class="sub">la lista compartida de la casa</p></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" type="button" id="store-btn" aria-pressed="' + S.store + '">' + (S.store ? "Salir del modo tienda" : "Modo tienda") + '</button>' +
      '<button class="btn primary" type="button" data-open="close"' + (cart.length ? '' : ' disabled aria-disabled="true"') + '>Cerrar compra</button></div></div>' +
      '<section class="card" style="margin-bottom:14px"><div class="totals"><div><p class="eyebrow muted">Por comprar</p><p class="money" style="font-size:28px">' + needed.length + '</p></div><div><p class="eyebrow muted">En el carrito</p><p class="money" style="font-size:28px">' + cart.length + '</p></div><div><p class="eyebrow muted">Estimado del carrito</p><p class="money" style="font-size:28px">' + usd(est) + '</p></div></div></section>' +
      '<section class="card ' + (S.store ? "store" : "") + '"><form class="add-bar" id="add-item" novalidate><label class="sr" for="new-item">Añadir producto</label><input id="new-item" type="text" maxlength="40" placeholder="Añadir producto, p. ej. Pan" autocomplete="off"><button class="btn primary" type="submit">' + ic("plus") + 'Añadir</button></form>' +
      '<p class="muted" style="font-size:13px">Toca un producto para pasarlo al carrito.</p>' +
      Object.keys(aisles).map(function (a) {
        return '<div class="aisle"><h3>' + esc(a) + '</h3>' + aisles[a].map(function (i) {
          return '<button type="button" class="item" data-item="' + i.id + '" aria-pressed="' + (i.status === "in_cart") + '"><span class="box">' + ic("check") + '</span><span class="nm">' + esc(i.name) + ' <span class="q">' + esc(i.qty) + '</span></span><span class="pr">~' + usd(i.price) + '</span></button>';
        }).join("") + '</div>';
      }).join("") + '</section>';
  }

  function viewViernes() {
    var pend = pendingBills(), paid = S.bills.filter(function (b) { return b.paid; });
    function row(b) {
      var late = !b.paid && b.day < S.todayDay;
      return '<li><div class="grow"><p class="t">' + esc(b.name) + '</p><p class="s">Vence ' + dayLabel(b.day) + '</p></div>' +
        (late ? '<span class="pill late">Atrasado</span>' : b.paid ? '<span class="pill ok">Pagado</span>' : (b.day === S.todayDay ? '<span class="pill">Hoy</span>' : '')) +
        '<span class="money">' + usd(b.amt) + '</span>' +
        (b.paid ? '<button class="btn paid sm" type="button" disabled>' + ic("check") + 'Pagué</button>' : '<button class="btn sm" type="button" data-pay="' + b.id + '" aria-label="Marcar como pagado: ' + esc(b.name) + '">Pagué</button>') + '</li>';
    }
    return '' +
      '<div class="page-head"><div><h1 id="h1" tabindex="-1">Viernes de pagos</h1><p class="sub">lo que toca pagar esta semana</p></div></div>' +
      '<div class="grid two"><section class="card"><h2>Pendientes <small>' + pend.length + '</small></h2>' + (pend.length ? '<ul class="rows">' + pend.slice().sort(function (a, b) { return a.day - b.day; }).map(row).join("") + '</ul>' : '<p class="muted">Nada pendiente. Buen viernes.</p>') + '</section>' +
      '<div class="grid"><section class="card"><p class="eyebrow muted">Total por pagar</p><p class="money" style="font-size:36px;margin-top:4px">' + usd(sum(pend, function (b) { return b.amt; })) + '</p>' +
      '<p class="muted" style="margin-top:6px">Libre del mes tras pagarlo todo: <strong class="money" style="color:var(--text)">' + usd0(S.incomeCents - totalSpent() - sum(pend, function (b) { return b.amt; })) + '</strong></p></section>' +
      '<section class="card"><h2>Ya pagados <small>' + paid.length + '</small></h2>' + (paid.length ? '<ul class="rows">' + paid.map(row).join("") + '</ul>' : '<p class="muted">Aún ninguno.</p>') + '</section></div></div>';
  }

  function viewTarjetas() {
    var bal = sum(S.cards, function (k) { return k.bal; }), lim = sum(S.cards, function (k) { return k.limit; });
    return '' +
      '<div class="page-head"><div><h1 id="h1" tabindex="-1">Tarjetas</h1><p class="sub">saldos y utilización</p></div></div>' +
      '<section class="card" style="margin-bottom:14px"><div class="totals"><div><p class="eyebrow muted">Deuda total</p><p class="money" style="font-size:28px">' + usd(bal) + '</p></div><div><p class="eyebrow muted">Límite total</p><p class="money" style="font-size:28px">' + usd0(lim) + '</p></div><div><p class="eyebrow muted">Utilización</p><p class="money" style="font-size:28px">' + Math.round(bal / lim * 100) + '%</p></div></div></section>' +
      '<div class="grid cards">' + S.cards.map(function (k) {
        var p = k.bal / k.limit * 100;
        return '<section class="card credit" aria-label="' + esc(k.name) + '"><div class="head"><div><h2 style="margin:0">' + esc(k.name) + '</h2><p class="s muted" style="font-size:12.5px">' + esc(k.issuer) + ' · ' + esc(k.holder) + '</p></div><span class="chip" aria-hidden="true"></span></div>' +
          gauge(p) + '<div style="display:flex;justify-content:space-between"><div><p class="muted" style="font-size:12.5px">Saldo</p><p class="money">' + usd(k.bal) + '</p></div><div style="text-align:right"><p class="muted" style="font-size:12.5px">Límite</p><p class="money">' + usd0(k.limit) + '</p></div></div>' +
          '<p class="muted" style="font-size:13px">Pago antes del ' + dayLabel(k.dueDay) + '</p>' +
          '<button class="btn" type="button" data-card="' + k.id + '"' + (k.bal ? '' : ' disabled aria-disabled="true"') + '>Pagué</button></section>';
      }).join("") + '</div>';
  }

  var ROUTES = { inicio: viewInicio, finanzas: viewFinanzas, mercado: viewMercado, viernes: viewViernes, tarjetas: viewTarjetas };
  var TITLES = { inicio: "Inicio", finanzas: "Finanzas", mercado: "Mercado", viernes: "Viernes de pagos", tarjetas: "Tarjetas" };
  var current = "inicio";

  function render(focus) {
    $("#main").innerHTML = ROUTES[current]();
    document.title = TITLES[current] + " · C&G Casa · Demo";
    $$("[data-route]").forEach(function (a) {
      if (a.getAttribute("data-route") === current) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    if (focus) { var h = $("#h1"); if (h) h.focus({ preventScroll: true }); }
  }
  function route() {
    var r = (location.hash || "").replace(/^#\/?/, "").split("?")[0];
    var changed = ROUTES[r] && r !== current;
    current = ROUTES[r] ? r : (r ? "inicio" : current);
    render(changed || !!(r && !ROUTES[r]));
    if (changed) window.scrollTo(0, 0);
  }

  // ---------- hoja (diálogo) ----------
  var sheet = $("#sheet"), sheetSubmit = null, lastFocus = null;
  function openSheet(title, fieldsHtml, okLabel, onSubmit) {
    lastFocus = document.activeElement;
    $("#sheet-title").textContent = title;
    $("#sheet-fields").innerHTML = fieldsHtml;
    $("#sheet-ok").textContent = okLabel;
    $("#sheet-err").hidden = true;
    sheetSubmit = onSubmit;
    if (typeof sheet.showModal === "function") sheet.showModal(); else sheet.setAttribute("open", "");
    var first = $("#sheet-fields input, #sheet-fields select");
    if (first) first.focus();
  }
  function closeSheet() {
    if (sheet.open) { if (typeof sheet.close === "function") sheet.close(); else sheet.removeAttribute("open"); }
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }
  function sheetError(m) { var e = $("#sheet-err"); e.textContent = m; e.hidden = false; }
  $("#sheet-close").addEventListener("click", closeSheet);
  $("#sheet-cancel").addEventListener("click", closeSheet);
  $("#sheet-form").addEventListener("submit", function (e) { e.preventDefault(); if (sheetSubmit) sheetSubmit(); });
  sheet.addEventListener("click", function (e) { if (e.target === sheet) closeSheet(); });

  function moneyField(id, label, val) {
    return '<div class="field"><label for="' + id + '">' + label + '</label><input id="' + id + '" inputmode="decimal" autocomplete="off" placeholder="0.00" value="' + (val || "") + '"></div>';
  }
  function openExpense() {
    var html = moneyField("f-amt", "Monto (USD)") +
      '<div class="field"><label for="f-desc">Descripción</label><input id="f-desc" maxlength="60" autocomplete="off" placeholder="Ej.: Pan y café"></div>' +
      '<div class="field"><label for="f-cat">Categoría</label><select id="f-cat">' + S.categories.map(function (c) { return '<option value="' + c.id + '">' + esc(c.name) + '</option>'; }).join("") + '</select></div>' +
      '<div class="field"><label for="f-who">¿Quién pagó?</label><select id="f-who"><option value="ana">Ana</option><option value="leo">Leo</option></select></div>';
    openSheet("Anotar gasto", html, "Guardar", function () {
      var amt = parseMoney($("#f-amt").value), desc = $("#f-desc").value.trim();
      if (!amt) return sheetError("Escribe un monto mayor que cero.");
      if (!desc) return sheetError("Escribe una descripción corta.");
      var who = $("#f-who").value;
      S.tx.push({ id: S.nextId++, day: S.todayDay, desc: desc.slice(0, 60), cat: $("#f-cat").value, amt: amt, who: who });
      log(who, "anotó un gasto de " + usd(amt) + ", " + desc.slice(0, 40));
      closeSheet(); render(false); toast("Gasto guardado: " + usd(amt));
    });
  }
  function openCloseShop() {
    var cart = S.items.filter(function (i) { return i.status === "in_cart"; });
    if (!cart.length) return;
    var est = sum(cart, function (i) { return i.price; });
    var html = '<p class="muted" style="margin-bottom:12px">' + cart.length + ' productos en el carrito. Estimado: ' + usd(est) + '.</p>' + moneyField("f-total", "Total del tique (USD)", (est / 100).toFixed(2));
    openSheet("Cerrar compra", html, "Cerrar compra", function () {
      var amt = parseMoney($("#f-total").value);
      if (!amt) return sheetError("Escribe el total de la compra.");
      S.items = S.items.filter(function (i) { return i.status !== "in_cart"; });
      S.tx.push({ id: S.nextId++, day: S.todayDay, desc: "Compra del mercado (" + cart.length + " productos)", cat: "comida", amt: amt, who: "ana" });
      log("ana", "cerró la compra del mercado por " + usd(amt));
      closeSheet(); render(false); toast("Compra cerrada y sumada a Comida");
    });
  }
  function openCardPay(id) {
    var k = S.cards.filter(function (x) { return x.id === id; })[0];
    var html = '<p class="muted" style="margin-bottom:12px">Saldo actual de ' + esc(k.name) + ': ' + usd(k.bal) + '.</p>' + moneyField("f-pay", "Monto pagado (USD)", Math.min(k.bal, 15000) / 100 + "");
    openSheet("Registrar pago de tarjeta", html, "Guardar pago", function () {
      var amt = parseMoney($("#f-pay").value);
      if (!amt) return sheetError("Escribe un monto mayor que cero.");
      if (amt > k.bal) return sheetError("El pago no puede pasar del saldo (" + usd(k.bal) + ").");
      k.bal -= amt;
      log(k.holder === "Leo" ? "leo" : "ana", "pagó " + usd(amt) + " a " + k.name);
      closeSheet(); render(false); toast("Pago registrado: " + usd(amt));
    });
  }

  // ---------- eventos ----------
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-open],[data-item],[data-pay],[data-card],#store-btn");
    if (!t) return;
    if (t.disabled) return;
    if (t.hasAttribute("data-open")) { t.getAttribute("data-open") === "expense" ? openExpense() : openCloseShop(); return; }
    if (t.id === "store-btn") { S.store = !S.store; render(false); var b = $("#store-btn"); if (b) b.focus(); return; }
    if (t.hasAttribute("data-item")) {
      var id = +t.getAttribute("data-item");
      S.items.forEach(function (i) { if (i.id === id) i.status = i.status === "in_cart" ? "needed" : "in_cart"; });
      render(false);
      var again = $('[data-item="' + id + '"]'); if (again) again.focus();
      return;
    }
    if (t.hasAttribute("data-pay")) {
      var bid = +t.getAttribute("data-pay"), bill = S.bills.filter(function (x) { return x.id === bid; })[0];
      bill.paid = true;
      S.tx.push({ id: S.nextId++, day: S.todayDay, desc: bill.name, cat: /agua|elect|inter|stream/i.test(bill.name) ? "servicios" : /gimn/i.test(bill.name) ? "ocio" : /seguro/i.test(bill.name) ? "transporte" : "hogar", amt: bill.amt, who: "leo" });
      log("leo", "pagó " + bill.name + " (" + usd(bill.amt) + ")");
      render(false); toast(bill.name + ": pagado");
      return;
    }
    if (t.hasAttribute("data-card")) openCardPay(+t.getAttribute("data-card"));
  });
  document.addEventListener("submit", function (e) {
    if (e.target.id !== "add-item") return;
    e.preventDefault();
    var inp = $("#new-item"), name = inp.value.trim();
    if (!name) { toast("Escribe el nombre del producto"); inp.focus(); return; }
    var dup = S.items.filter(function (i) { return i.name.toLowerCase() === name.toLowerCase(); })[0];
    if (dup) { toast("Ya está en la lista: " + dup.name); inp.select(); return; }
    S.items.push({ id: S.nextId++, name: name.charAt(0).toUpperCase() + name.slice(1, 40), qty: "1", aisle: "Otros", price: 500, status: "needed" });
    log("ana", "añadió " + name.slice(0, 30) + " al mercado");
    render(false); toast("Añadido: " + name.slice(0, 30)); $("#new-item").focus();
  });

  function setTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    var dark = t === "dark";
    ["#theme-btn", "#theme-btn-m"].forEach(function (s) { var b = $(s); if (b) b.setAttribute("aria-pressed", String(dark)); });
    $("#theme-btn-m").setAttribute("aria-label", dark ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
    $("#theme-btn").lastChild.textContent = dark ? "Modo claro" : "Modo oscuro";
  }
  function toggleTheme() {
    var cur = document.documentElement.getAttribute("data-theme") ||
      (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    setTheme(cur === "dark" ? "light" : "dark");
  }
  $("#theme-btn").addEventListener("click", toggleTheme);
  $("#theme-btn-m").addEventListener("click", toggleTheme);
  $("#reset-btn").addEventListener("click", function () { reset(); render(false); toast("Demo reiniciada"); });

  window.addEventListener("hashchange", route);
  route();
})();
