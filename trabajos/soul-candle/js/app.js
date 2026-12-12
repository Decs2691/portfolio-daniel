(function () {
  "use strict";

  /* Catálogo (mismo del proyecto: 4 productos; variantes de la artesanal = las 3 velas reales) */
  var PRODUCTS = [
    { id: "artesanal-clasica", cat: "artesanal", name: "Vela Artesanal Clásica", price: 2800,
      desc: "Vertida a mano en cera de soya, mecha de algodón, quemado limpio y parejo. Cada lote es pequeño: nunca en línea de producción.",
      varLabel: "Vela",
      variants: [
        { id: "sueno", name: "Sueño", img: "img/frasco-sueno.webp", alt: "Vela Sueño, frasco azul esmerilado" },
        { id: "raiz", name: "Raíz", img: "img/etiqueta-raiz.webp", alt: "Etiqueta de la vela Raíz" },
        { id: "calma", name: "Calma", img: "img/frasco-calma.webp", alt: "Vela Calma, frasco rosado con tapa negra" }
      ] },
    { id: "molde-oso", cat: "molde", name: "Vela Oso", price: 2200, art: "oso", variants: [],
      desc: "Figura de oso vertida en molde de silicona, diseño fijo. Perfecta como regalo: no personalizable." },
    { id: "molde-corazon", cat: "molde", name: "Vela Corazón", price: 2200, art: "corazon", variants: [],
      desc: "Figura de corazón vertida en molde de silicona, diseño fijo. Ideal para ocasiones especiales." },
    { id: "melt-floral", cat: "wax_melt", name: "Wax Melts: Surtido Floral", price: 1500, art: "melt", variants: [],
      desc: "Caja de 6 piezas de cera perfumada para quemadores. Derrite, aromatiza, sin llama expuesta." }
  ];
  var CATS = { artesanal: "Velas Artesanales", molde: "Velas de Molde", wax_melt: "Wax Melts" };

  /* Ilustraciones SVG propias */
  var ART = {
    oso: '<svg viewBox="0 0 200 250" role="img" aria-label="Ilustración de vela con forma de oso"><rect width="200" height="250" fill="#ecd9c4"/><circle cx="62" cy="88" r="20" fill="#c9a07a"/><circle cx="138" cy="88" r="20" fill="#c9a07a"/><circle cx="62" cy="88" r="9" fill="#e6c9a8"/><circle cx="138" cy="88" r="9" fill="#e6c9a8"/><circle cx="100" cy="125" r="52" fill="#d4ab85"/><ellipse cx="100" cy="142" rx="22" ry="17" fill="#ecd3b6"/><circle cx="84" cy="116" r="4.5" fill="#1a1512"/><circle cx="116" cy="116" r="4.5" fill="#1a1512"/><ellipse cx="100" cy="135" rx="6" ry="4.5" fill="#1a1512"/><path d="M100 140v7M92 150q8 6 16 0" stroke="#1a1512" stroke-width="2" fill="none" stroke-linecap="round"/><rect x="72" y="172" width="56" height="38" rx="6" fill="#d4ab85"/><path d="M100 60v-14" stroke="#1a1512" stroke-width="2"/><path d="M100 44c-6-8 0-14 0-18 4 4 8 10 0 18Z" fill="#f4c77a"/></svg>',
    corazon: '<svg viewBox="0 0 200 250" role="img" aria-label="Ilustración de vela con forma de corazón"><rect width="200" height="250" fill="#f6e1e8"/><path d="M100 196C46 156 38 118 56 98c16-18 38-10 44 6 6-16 28-24 44-6 18 20 10 58-44 98Z" fill="#f2a6c4"/><path d="M70 108c6-8 16-6 20 2" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/><path d="M100 88v-18" stroke="#1a1512" stroke-width="2"/><path d="M100 68c-6-8 0-14 0-18 4 4 8 10 0 18Z" fill="#f4c77a"/></svg>',
    melt: '<svg viewBox="0 0 200 250" role="img" aria-label="Ilustración de wax melts florales"><rect width="200" height="250" fill="#ece0f2"/><g fill="#c9a8e0"><circle cx="70" cy="95" r="14"/><circle cx="70" cy="75" r="11"/><circle cx="70" cy="115" r="11"/><circle cx="50" cy="95" r="11"/><circle cx="90" cy="95" r="11"/></g><circle cx="70" cy="95" r="7" fill="#f4c77a"/><g fill="#f2a6c4"><circle cx="135" cy="150" r="14"/><circle cx="135" cy="130" r="11"/><circle cx="135" cy="170" r="11"/><circle cx="115" cy="150" r="11"/><circle cx="155" cy="150" r="11"/></g><circle cx="135" cy="150" r="7" fill="#f4c77a"/><g fill="#9fd1e0"><circle cx="68" cy="190" r="12"/><circle cx="68" cy="173" r="9"/><circle cx="68" cy="207" r="9"/><circle cx="51" cy="190" r="9"/><circle cx="85" cy="190" r="9"/></g><circle cx="68" cy="190" r="6" fill="#f4c77a"/></svg>'
  };

  function fmt(c) { return "$" + (c / 100).toFixed(2); }
  function $(s, r) { return (r || document).querySelector(s); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function byId(id) { for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i]; return null; }
  function media(p, vid) {
    if (p.variants.length) {
      var v = p.variants.filter(function (x) { return x.id === vid; })[0] || p.variants[0];
      return '<img src="' + v.img + '" width="480" height="576" alt="' + esc(v.alt) + '" loading="lazy">';
    }
    return ART[p.art];
  }

  /* Estado del carrito: localStorage con respaldo en memoria */
  var KEY = "sc-demo-cart-v1", mem = [];
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return mem; } }
  function save(items) { mem = items; try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) { /* sin almacenamiento */ } }
  var cart = load();
  if (!Array.isArray(cart)) cart = [];

  /* Catálogo */
  var grid = $("#grid"), curCat = "all";
  function renderGrid() {
    grid.innerHTML = PRODUCTS.filter(function (p) { return curCat === "all" || p.cat === curCat; }).map(function (p) {
      return '<article class="card"><div class="ph">' + media(p) + '</div><p class="tag">' + CATS[p.cat] + '</p><h3>' + esc(p.name) + '</h3><p class="desc">' + esc(p.desc) + '</p><p class="price">' + fmt(p.price) + '</p><button class="btn btn-outline" type="button" data-view="' + p.id + '">Ver detalle</button></article>';
    }).join("");
  }
  function setCat(c) {
    curCat = c;
    Array.prototype.forEach.call(document.querySelectorAll(".tab"), function (t) { t.setAttribute("aria-pressed", t.getAttribute("data-cat") === c ? "true" : "false"); });
    renderGrid();
  }

  /* Detalle */
  var cur = PRODUCTS[0], curVar = PRODUCTS[0].variants[0].id, qty = 1;
  function renderDetail() {
    var p = cur;
    $("#crumbs").textContent = "Tienda / " + CATS[p.cat] + " / " + p.name;
    $("#dImg").innerHTML = media(p, curVar).replace(' loading="lazy"', "");
    $("#dKicker").textContent = CATS[p.cat].toLowerCase();
    $("#d-name").textContent = p.name;
    $("#dDesc").textContent = p.desc;
    $("#dPrice").textContent = fmt(p.price);
    $("#dQty").textContent = qty;
    var w = $("#dVarWrap");
    if (p.variants.length) {
      w.hidden = false;
      $("#dVars").innerHTML = p.variants.map(function (v) {
        return '<button class="opt" type="button" data-var="' + v.id + '" aria-pressed="' + (v.id === curVar) + '">' + esc(v.name) + "</button>";
      }).join("");
    } else { w.hidden = true; }
  }
  function openProduct(id, scroll) {
    cur = byId(id) || PRODUCTS[0];
    curVar = cur.variants.length ? cur.variants[0].id : null;
    qty = 1;
    renderDetail();
    if (scroll) $("#producto").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }

  /* Carrito */
  function addCurrent() {
    var v = cur.variants.filter(function (x) { return x.id === curVar; })[0] || null;
    var key = cur.id + "|" + (v ? v.id : "");
    var hit = cart.filter(function (i) { return i.key === key; })[0];
    if (hit) hit.qty += qty; else cart.push({ key: key, pid: cur.id, vid: v ? v.id : null, qty: qty });
    save(cart); renderCart();
    var b = $("#dAdd"); b.textContent = "Agregado ✓"; setTimeout(function () { b.textContent = "Agregar al carrito"; }, 1800);
  }
  function renderCart() {
    var n = cart.reduce(function (s, i) { return s + i.qty; }, 0);
    $("#cartCount").textContent = n;
    var box = $("#cart");
    if (!cart.length) {
      box.innerHTML = '<div class="cart-empty"><p>Tu carrito está vacío</p><a class="btn btn-primary" href="#tienda">Explorar velas</a></div>';
      return;
    }
    var total = 0;
    var rows = cart.map(function (i, idx) {
      var p = byId(i.pid); if (!p) return "";
      var v = i.vid ? p.variants.filter(function (x) { return x.id === i.vid; })[0] : null;
      total += p.price * i.qty;
      return '<div class="line"><div class="th">' + media(p, i.vid) + '</div><div><p class="nm">' + esc(p.name) + "</p>" + (v ? '<p class="vr">' + esc(v.name) + "</p>" : "") +
        '<button class="rm" type="button" data-rm="' + idx + '">Eliminar</button></div><p class="amt">' + fmt(p.price * i.qty) + '</p>' +
        '<div class="ctl"><div class="qty" role="group" aria-label="Cantidad de ' + esc(p.name) + '"><button type="button" data-dec="' + idx + '" aria-label="Restar cantidad">−</button><output>' + i.qty + '</output><button type="button" data-inc="' + idx + '" aria-label="Sumar cantidad">+</button></div></div></div>';
    }).join("");
    box.innerHTML = '<div class="lines">' + rows + '</div><div class="total"><small>Subtotal (impuestos calculados en el pago)</small><strong>' + fmt(total) + '</strong></div>' +
      '<div class="cart-act"><a href="#tienda">Seguir comprando</a><button class="btn btn-primary" type="button" id="pay">Continuar al pago</button></div>' +
      '<p class="demo-msg" id="demoMsg" role="status" hidden>Demo: el pago está desactivado. Esta tienda aún no se lanzó y no se envía ningún dato.</p>';
  }

  /* Eventos */
  document.addEventListener("click", function (e) {
    var t = e.target.closest("button,a"); if (!t) return;
    var d = t.dataset;
    if (d.view) { openProduct(d.view, true); return; }
    if (t.classList.contains("tab")) { setCat(d.cat); return; }
    if (t.tagName === "A" && d.cat) { setCat(d.cat); $("#mnav").classList.remove("open"); $("#menuBtn").setAttribute("aria-expanded", "false"); return; }
    if (d["var"]) { curVar = d["var"]; renderDetail(); return; }
    if (d.rm !== undefined) { cart.splice(+d.rm, 1); save(cart); renderCart(); return; }
    if (d.inc !== undefined) { cart[+d.inc].qty++; save(cart); renderCart(); return; }
    if (d.dec !== undefined) { var c = cart[+d.dec]; c.qty--; if (c.qty < 1) cart.splice(+d.dec, 1); save(cart); renderCart(); return; }
    if (t.id === "pay") { var m = $("#demoMsg"); m.hidden = false; return; }
    if (t.tagName === "A" && t.getAttribute("href") && t.getAttribute("href").charAt(0) === "#") $("#mnav").classList.remove("open");
  });
  $("#dMinus").addEventListener("click", function () { qty = Math.max(1, qty - 1); $("#dQty").textContent = qty; });
  $("#dPlus").addEventListener("click", function () { qty++; $("#dQty").textContent = qty; });
  $("#dAdd").addEventListener("click", addCurrent);
  $("#dBuy").addEventListener("click", function () { addCurrent(); $("#carrito").scrollIntoView(); });
  $("#menuBtn").addEventListener("click", function () {
    var o = $("#mnav").classList.toggle("open"); this.setAttribute("aria-expanded", o ? "true" : "false");
  });

  renderGrid(); openProduct(PRODUCTS[0].id, false); renderCart();
})();
