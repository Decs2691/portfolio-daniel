/* ─── Movimiento del mosaico de trabajos ───
   Tres efectos sobre las tarjetas de js/grid.js, todos con transform / translate / opacity (sin layout):
   1. ENTRADA ESCALONADA: al entrar en pantalla cada tarjeta aparece una sola vez con retardo según su orden
      de llegada (arriba-abajo, izquierda-derecha); las columnas 1 y 3 llegan desde abajo-izquierda y las 2 y 4 desde abajo-derecha
      (Web Animations API: opacity + transform; 0.62 s). En móvil (1 columna) solo sube.
   2. PARALLAX POR COLUMNA: cada columna se desplaza a una velocidad distinta mientras la sección se ve.
      Usa la propiedad CSS `translate` (el FLIP de los filtros, la entrada y el empuje del hover usan `transform`,
      así que se suman sin pisarse). Un IntersectionObserver sobre el grid enciende/apaga el listener de
      scroll (pasivo); un único requestAnimationFrame por cuadro lee UNA vez el rectángulo del grid y después
      escribe todo en lote. will-change: translate solo mientras la sección está a la vista.
   3. HOVER (solo puntero fino): la tarjeta se eleva (CSS), un brillo sigue al cursor (--mx / --my en
      .tarjeta-brillo, se mueve con `translate`, sin repintar) y las tarjetas vecinas se atenúan y se apartan
      unos px (opacity + transform). En táctil no se registra ningún listener de hover.
   Con prefers-reduced-motion no se registra NADA (mosaico estático: sin entrada, sin parallax, sin brillo).
   Expone window.MosaicoMovimiento = { entrada, parallax(), hover, ... } para las pruebas. */
(function () {
  'use strict';
  const estado = { entrada: false, hover: false, parallaxListo: false, activo: false, cuadros: 0 };
  estado.parallax = function () { return estado.activo; };
  window.MosaicoMovimiento = estado;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const grid = document.getElementById('trab-grid');
  if (!grid) return;
  const fino = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const AMP = (window.Mosaico && window.Mosaico.PARALLAX) || [10, -18, 18, -10];
  const html = document.documentElement;

  let tarjetas = [];     // todas, en orden del DOM
  let simple = false;    // 1 columna: sin parallax ni escalón
  let marcoPendiente = 0;
  const pend = { parallax: false, brillo: false };
  const ultimoValor = new Map();

  function tarjetasVivas() { return tarjetas.filter(function (a) { return !a.hidden; }); }
  function col(a) { return parseInt(a.getAttribute('data-col'), 10) || 0; }
  function esc(a) { return parseFloat(a.getAttribute('data-esc')) || 0; }

  /* ───────── 1. Entrada escalonada ───────── */
  function entrada() {
    if (typeof IntersectionObserver !== 'function' || typeof tarjetas[0].animate !== 'function') return;
    grid.classList.add('entrada-activa');
    tarjetas.forEach(function (a) { a.setAttribute('data-entrada', 'pendiente'); });
    const io = new IntersectionObserver(function (entradas) {
      const entran = entradas.filter(function (e) {
        return e.isIntersecting && e.target.hasAttribute('data-entrada') && !e.target.hidden;
      });
      if (!entran.length) return;
      // Orden de llegada: de arriba abajo y de izquierda a derecha.
      entran.sort(function (x, y) {
        const rx = x.boundingClientRect || { top: 0, left: 0 }, ry = y.boundingClientRect || { top: 0, left: 0 };
        return (Math.round(rx.top / 40) - Math.round(ry.top / 40)) || (rx.left - ry.left);
      });
      entran.forEach(function (e, i) {
        const a = e.target;
        a.removeAttribute('data-entrada');
        io.unobserve(a);
        const c = col(a);
        const dx = simple ? 0 : (c % 2 === 0 ? -46 : 46); // columnas 1 y 3 (índice par) desde la izquierda; 2 y 4 desde la derecha
        const retardo = Math.min(i * 90, 540);
        a.animate(
          [{ opacity: 0, transform: 'translate(' + dx + 'px, 64px)' }, { opacity: 1, transform: 'translate(0, 0)' }],
          { duration: 620, delay: retardo, easing: 'cubic-bezier(.22,.8,.24,1)', fill: 'backwards' }
        );
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -4% 0px' });
    tarjetas.forEach(function (a) { io.observe(a); });
    estado.entrada = true;
  }

  /* ───────── 2. Parallax por columna ───────── */
  function pintarParallax(rg) {
    const vh = window.innerHeight || 800;
    // Progreso -1..1: 0 cuando el centro del grid coincide con el centro del viewport.
    const p = Math.max(-1, Math.min(1, (vh / 2 - (rg.top + rg.height / 2)) / (vh / 2 + rg.height / 2)));
    tarjetasVivas().forEach(function (a) {
      const y = esc(a) + (simple ? 0 : p * AMP[col(a) % AMP.length]);
      const valor = '0 ' + y.toFixed(1) + 'px';
      if (ultimoValor.get(a) === valor) return;
      ultimoValor.set(a, valor);
      a.style.translate = valor;
    });
  }

  let observandoScroll = false;
  function alScroll() { pedirMarco('parallax'); }
  function activarParallax(si) {
    if (si === estado.activo) return;
    estado.activo = si;
    if (si) {
      if (!observandoScroll) { window.addEventListener('scroll', alScroll, { passive: true }); observandoScroll = true; }
      tarjetas.forEach(function (a) { a.style.willChange = 'translate'; });
      pedirMarco('parallax');
    } else {
      if (observandoScroll) { window.removeEventListener('scroll', alScroll); observandoScroll = false; }
      tarjetas.forEach(function (a) { a.style.willChange = ''; });
    }
  }
  let enVista = false;
  function sincronizar() { activarParallax(enVista && !simple); }
  function parallax() {
    estado.parallaxListo = true;
    if (typeof IntersectionObserver !== 'function') return; // sin observador: solo el escalón estático
    const io = new IntersectionObserver(function (entradas) {
      enVista = !!entradas[entradas.length - 1].isIntersecting;
      sincronizar();
    }, { rootMargin: '120px 0px 120px 0px' });
    io.observe(grid);
  }

  /* ───────── 3. Hover: elevación (CSS), brillo que sigue al cursor y vecinas ───────── */
  let actual = null, vecinas = [], px = 0, py = 0, limpiar = 0;
  function entrar(a) {
    if (actual === a) return;
    salir();
    clearTimeout(limpiar);
    actual = a;
    const brillo = a.querySelector('.tarjeta-brillo');
    if (brillo) brillo.style.willChange = 'translate';
    // Lecturas primero (todos los rectángulos), escrituras después.
    const ra = a.getBoundingClientRect();
    const otras = tarjetasVivas().filter(function (b) { return b !== a; }).map(function (b) { return { b: b, r: b.getBoundingClientRect() }; });
    const cax = ra.left + ra.width / 2, cay = ra.top + ra.height / 2;
    const lista = [];
    otras.forEach(function (o) {
      const dx = Math.max(0, o.r.left - (ra.left + ra.width), ra.left - (o.r.left + o.r.width));
      const dy = Math.max(0, o.r.top - (ra.top + ra.height), ra.top - (o.r.top + o.r.height));
      const borde = Math.sqrt(dx * dx + dy * dy);
      if (borde > 70) return; // solo las que tocan o casi tocan a la tarjeta
      let vx = o.r.left + o.r.width / 2 - cax, vy = o.r.top + o.r.height / 2 - cay;
      const n = Math.sqrt(vx * vx + vy * vy) || 1;
      const fuerza = 6 + 4 * (1 - Math.min(1, borde / 70)); // 6–10 px
      vx = vx / n * fuerza; vy = vy / n * fuerza;
      lista.push({ b: o.b, vx: vx, vy: vy });
    });
    a.classList.add('tarjeta--hover');
    lista.forEach(function (v) {
      v.b.style.setProperty('--vx', v.vx.toFixed(1) + 'px');
      v.b.style.setProperty('--vy', v.vy.toFixed(1) + 'px');
      v.b.classList.add('tarjeta--vecina');
    });
    vecinas = lista.map(function (v) { return v.b; });
    pedirMarco('brillo');
  }
  function salir() {
    if (!actual) return;
    const a = actual;
    actual = null;
    a.classList.remove('tarjeta--hover');
    vecinas.forEach(function (b) {
      b.classList.remove('tarjeta--vecina');
      b.style.removeProperty('--vx');
      b.style.removeProperty('--vy');
    });
    vecinas = [];
    const brillo = a.querySelector('.tarjeta-brillo');
    clearTimeout(limpiar);
    limpiar = setTimeout(function () { if (brillo && !actual) brillo.style.willChange = ''; }, 450);
  }
  function hover() {
    estado.hover = true;
    grid.addEventListener('pointerover', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      const a = e.target && e.target.closest ? e.target.closest('.tarjeta') : null;
      if (!a) { salir(); return; } // el cursor pasa por el hueco entre tarjetas
      if (a.hidden || html.classList.contains('detalle-abierto')) return;
      px = e.clientX; py = e.clientY;
      entrar(a);
    });
    grid.addEventListener('pointermove', function (e) {
      if (!actual || (e.pointerType && e.pointerType !== 'mouse')) return;
      px = e.clientX; py = e.clientY;
      pedirMarco('brillo');
    }, { passive: true });
    grid.addEventListener('pointerleave', salir);
    document.addEventListener('detalle-abierto', salir);
  }

  /* ───────── Un solo requestAnimationFrame: lecturas y luego escrituras ───────── */
  function pedirMarco(que) {
    pend[que] = true;
    if (!marcoPendiente) marcoPendiente = requestAnimationFrame(marco);
  }
  function marco() {
    marcoPendiente = 0;
    estado.cuadros++;
    const hacerP = pend.parallax && estado.activo && !simple && !html.classList.contains('detalle-abierto');
    const hacerB = pend.brillo && actual;
    pend.parallax = pend.brillo = false;
    // Lecturas
    const rg = hacerP ? grid.getBoundingClientRect() : null;
    const ra = hacerB ? actual.getBoundingClientRect() : null;
    // Escrituras
    if (hacerP) pintarParallax(rg);
    if (hacerB) {
      const brillo = actual.querySelector('.tarjeta-brillo');
      if (brillo) {
        brillo.style.setProperty('--mx', (px - ra.left).toFixed(1) + 'px');
        brillo.style.setProperty('--my', (py - ra.top).toFixed(1) + 'px');
      }
    }
  }

  /* ───────── Arranque y reajustes ───────── */
  function reajustar(e) {
    simple = !!(e && e.detail && e.detail.simple);
    ultimoValor.clear();
    sincronizar();
    // Tras acomodar el mosaico (filtro o cambio de ancho) el escalón ya está escrito; el parallax lo recompone ya mismo.
    if (estado.activo && !simple) { pend.parallax = true; marco(); }
  }
  function iniciar() {
    tarjetas = Array.prototype.slice.call(document.querySelectorAll('#trab-grid .tarjeta'));
    if (!tarjetas.length) return;
    const g = window.GridTrabajos && window.GridTrabajos.mosaico && window.GridTrabajos.mosaico();
    simple = !!(g && g.simple);
    document.addEventListener('mosaico-listo', reajustar);
    entrada();
    parallax();
    if (fino) hover();
  }
  if (document.querySelector('#trab-grid .tarjeta')) iniciar();
  else document.addEventListener('trabajos-listos', iniciar, { once: true });
})();
