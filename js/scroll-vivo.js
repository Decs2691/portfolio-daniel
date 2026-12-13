/* Movimiento ligado al scroll, sin librerías. Un único listener pasivo + requestAnimationFrame.
   - Fondo vivo (css/base.css): escribe --sp (avance 0→1 de la página) y --so (vaivén) SOLO en las capas
     .fondo-vivo despiertas; las luces se mueven con transform. Un IntersectionObserver duerme cada capa
     (.fv-dormido: visibility hidden, deriva en pausa, sin will-change) cuando su zona no está en pantalla:
     la global sirve a Experience, Skills, Contact, redes y pie; la copia de Trabajos, solo a Trabajos.
   - Pestaña oculta: no se pide cuadro. Con prefers-reduced-motion solo se duerme/despierta (luces quietas). */
(function () {
  const raiz = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const global = document.getElementById('fondo-vivo');
  const trabajos = document.getElementById('trabajos');
  const capaTrab = trabajos && trabajos.querySelector('.fondo-vivo');
  const capas = [global, capaTrab].filter(Boolean);
  let pendiente = false;

  function pintar() {
    pendiente = false;
    const total = raiz.scrollHeight - innerHeight;
    const p = total > 0 ? Math.min(1, Math.max(0, scrollY / total)) : 0;
    const sp = p.toFixed(4);
    const so = Math.sin(p * Math.PI * 6).toFixed(4);
    for (const c of capas) {
      if (c.classList.contains('fv-dormido')) continue;
      c.style.setProperty('--sp', sp);
      c.style.setProperty('--so', so);
    }
  }
  function pedir() {
    if (reduce || pendiente || document.hidden) return;
    pendiente = true;
    requestAnimationFrame(pintar);
  }

  if ('IntersectionObserver' in window && capas.length) {
    const vistos = new Set();
    const io = new IntersectionObserver(entradas => {
      entradas.forEach(e => { if (e.isIntersecting) vistos.add(e.target); else vistos.delete(e.target); });
      if (capaTrab) capaTrab.classList.toggle('fv-dormido', !vistos.has(trabajos));
      if (global) global.classList.toggle('fv-dormido', ![...vistos].some(el => el !== trabajos));
      pedir();
    }, { threshold: 0 });
    document.querySelectorAll('#trabajos, .sec--oscura, .social-bar, footer').forEach(el => io.observe(el));
  }
  addEventListener('scroll', pedir, { passive: true });
  addEventListener('resize', pedir, { passive: true });
  document.addEventListener('visibilitychange', pedir);
  pedir();
})();
