/* ─── Inclinación (tilt) de las tarjetas del grid (hito 2) ───
   Estilo Igloo: el bloque de vidrio se inclina siguiendo el cursor.
   - Solo con puntero fino (hover: hover y pointer: fine) y sin prefers-reduced-motion:
     en táctil o con movimiento reducido no se registra NINGÚN listener.
   - Un solo requestAnimationFrame por movimiento; solo transform; el rectángulo de la tarjeta
     se mide al entrar (no en cada movimiento) para no forzar layout.
   - will-change solo mientras el cursor está encima.
   Expone window.TiltTarjetas = { activo, enlazadas }. */
(function () {
  const estado = { activo: false, enlazadas: 0 };
  window.TiltTarjetas = estado;
  const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fino = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (reducido || !fino) return;

  const MAX_GRADOS = 7;

  function enlazar(tarjeta) {
    const vidrio = tarjeta.querySelector('.tarjeta-vidrio');
    if (!vidrio) return;
    let rect = null, px = 0, py = 0, pendiente = false;

    function pintar() {
      pendiente = false;
      if (!rect) return;
      const nx = Math.max(-1, Math.min(1, ((px - rect.left) / rect.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((py - rect.top) / rect.height) * 2 - 1));
      vidrio.style.transform = 'perspective(900px) rotateX(' + (-ny * MAX_GRADOS).toFixed(2) + 'deg) rotateY(' +
        (nx * MAX_GRADOS).toFixed(2) + 'deg) translateZ(0)';
    }
    tarjeta.addEventListener('pointerenter', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      rect = tarjeta.getBoundingClientRect();
      vidrio.classList.remove('tilt-volviendo');
      vidrio.style.willChange = 'transform';
    });
    tarjeta.addEventListener('pointermove', function (e) {
      if (!rect || (e.pointerType && e.pointerType !== 'mouse')) return;
      px = e.clientX; py = e.clientY;
      if (!pendiente) { pendiente = true; requestAnimationFrame(pintar); }
    }, { passive: true });
    tarjeta.addEventListener('pointerleave', function () {
      rect = null;
      vidrio.classList.add('tilt-volviendo');
      vidrio.style.transform = '';
      setTimeout(function () { if (!rect) vidrio.style.willChange = ''; }, 500);
    });
    estado.enlazadas++;
  }

  function iniciar() {
    document.querySelectorAll('.tarjeta').forEach(enlazar);
    estado.activo = estado.enlazadas > 0;
  }
  if (document.querySelector('.tarjeta')) iniciar();
  else document.addEventListener('trabajos-listos', iniciar, { once: true });
})();
