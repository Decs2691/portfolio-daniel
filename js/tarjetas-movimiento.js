/* ─── Dinámica por tipo de tarjeta (hito 2, spec 7.3 "Dinámica de las tarjetas de Websites y Apps") ───
   - Websites: la captura larga sube simulando scroll al pasar el cursor. Es CSS puro (:hover y
     :focus-visible en css/grid.css, solo con puntero fino); aquí no hace falta JavaScript.
   - Apps: parallax por capas que siguen al cursor (solo puntero fino), con requestAnimationFrame
     y solo transform.
   - Celular / táctil: una sola animación (scroll simulado o capas) cuando la tarjeta entra en
     pantalla, con IntersectionObserver; luego se deja de observar.
   - prefers-reduced-motion: no se registra nada (sin scroll simulado, sin parallax).
   Expone window.MovimientoTarjetas = { parallax, unaVez }. */
(function () {
  const estado = { parallax: 0, unaVez: 0 };
  window.MovimientoTarjetas = estado;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const fino = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const DESPLAZAMIENTO = 14; // px máximos de la capa más profunda

  function parallax(tarjeta) {
    const capas = Array.prototype.slice.call(tarjeta.querySelectorAll('.capa-app'));
    if (!capas.length) return;
    const prof = capas.map(function (c) { return parseFloat(c.getAttribute('data-prof')) || 0.5; });
    let rect = null, px = 0, py = 0, pendiente = false;

    function pintar() {
      pendiente = false;
      if (!rect) return;
      const nx = Math.max(-1, Math.min(1, ((px - rect.left) / rect.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((py - rect.top) / rect.height) * 2 - 1));
      capas.forEach(function (c, i) {
        const d = DESPLAZAMIENTO * prof[i];
        c.style.transform = 'translate3d(' + (nx * d).toFixed(1) + 'px,' + (ny * d).toFixed(1) + 'px,0)';
      });
    }
    tarjeta.addEventListener('pointerenter', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      rect = tarjeta.getBoundingClientRect();
      capas.forEach(function (c) { c.classList.remove('capa-volviendo'); c.style.willChange = 'transform'; });
    });
    tarjeta.addEventListener('pointermove', function (e) {
      if (!rect || (e.pointerType && e.pointerType !== 'mouse')) return;
      px = e.clientX; py = e.clientY;
      if (!pendiente) { pendiente = true; requestAnimationFrame(pintar); }
    }, { passive: true });
    tarjeta.addEventListener('pointerleave', function () {
      rect = null;
      capas.forEach(function (c) { c.classList.add('capa-volviendo'); c.style.transform = ''; });
      setTimeout(function () { if (!rect) capas.forEach(function (c) { c.style.willChange = ''; }); }, 600);
    });
    estado.parallax++;
  }

  function unaVez(tarjetas) {
    if (!tarjetas.length || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('anim-una-vez');
        io.unobserve(en.target);
      });
    }, { threshold: 0.55 });
    tarjetas.forEach(function (t) { io.observe(t); estado.unaVez++; });
  }

  function iniciar() {
    if (fino) {
      document.querySelectorAll('.tarjeta--app').forEach(parallax);
    } else {
      unaVez(Array.prototype.slice.call(document.querySelectorAll('.tarjeta--web, .tarjeta--app')));
    }
  }
  if (document.querySelector('.tarjeta')) iniciar();
  else document.addEventListener('trabajos-listos', iniciar, { once: true });
})();
