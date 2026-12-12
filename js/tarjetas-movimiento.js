/* ─── Dinámica por tipo de tarjeta (hito 2, spec 7.3; bucles autónomos en el ajuste del grid) ───
   - Websites y Apps se mueven SOLAS en bucle (2–3 s de ida y otros tantos de vuelta), sin esperar al
     cursor: son CSS animations en css/grid.css que arrancan en pausa. Aquí solo se decide CUÁNDO
     corren: un IntersectionObserver pone la clase .en-vista cuando la tarjeta está a la vista y la
     quita al salir (pausa; también se quita el will-change, que solo existe con .en-vista).
     Las tarjetas ocultas por un filtro (display: none) salen de la vista y se pausan solas; al
     mostrarlas vuelven a correr. El detalle abierto las pausa por CSS (html.detalle-abierto).
   - Apps con puntero fino: además, parallax por capas que siguen al cursor (requestAnimationFrame y
     solo transform; el bucle usa la propiedad `translate`, así que ambos se suman).
   - prefers-reduced-motion: no se registra nada (tarjetas quietas; css/movimiento.css quita las animaciones).
   Expone window.MovimientoTarjetas = { parallax, bucle } (cuántas tarjetas tienen parallax / observador de bucle). */
(function () {
  const estado = { parallax: 0, bucle: 0 };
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

  function bucle(tarjetas) {
    if (!tarjetas.length) return;
    if (!('IntersectionObserver' in window)) {
      tarjetas.forEach(function (t) { t.classList.add('en-vista'); estado.bucle++; });
      return;
    }
    const io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) { en.target.classList.toggle('en-vista', en.isIntersecting); });
    }, { threshold: 0.15 });
    tarjetas.forEach(function (t) { io.observe(t); estado.bucle++; });
    // Filtros: las tarjetas que se ocultan se pausan ya (sin esperar al observador); al volver a
    // mostrarse y verse, el observador les devuelve .en-vista y la animación se reanuda.
    document.addEventListener('trabajos-filtrados', function () {
      tarjetas.forEach(function (t) { if (t.hidden) t.classList.remove('en-vista'); });
    });
  }

  function iniciar() {
    if (fino) document.querySelectorAll('.tarjeta--app').forEach(parallax);
    bucle(Array.prototype.slice.call(document.querySelectorAll('.tarjeta--web, .tarjeta--app')));
  }
  if (document.querySelector('.tarjeta')) iniciar();
  else document.addEventListener('trabajos-listos', iniciar, { once: true });
})();
