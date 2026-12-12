/* Reveals y contadores con GSAP/ScrollTrigger. Se carga DESPUÉS de GSAP (al final de los defer) para que
   ningún script local espere al CDN. Si GSAP no llegó, queda visible todo (clase .sin-gsap). */
const menosMov = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
(function () {
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);

  /* ── Scroll reveals ── */
  if (menosMov) {
    gsap.set('.g-up, .g-fade', { opacity: 1, y: 0 });
  } else {
    gsap.utils.toArray('.g-up').forEach(el => {
      gsap.to(el, {
        opacity: 1, y: 0,
        duration: 0.55,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 98%', once: true }
      });
    });
  }

  /* ── Counter animation ── */
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    if (menosMov) { el.textContent = target + suffix; return; }
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.fromTo({v:0},{v:target},{
          duration: 1.8,
          ease: 'power2.out',
          onUpdate: function() { el.textContent = Math.round(this.targets()[0].v) + suffix; }
        });
      }
    });
  });
} else {
  /* Sin GSAP: contenido visible (regla .sin-gsap en css/movimiento.css)
     y cifras con su valor final, como las deja la animación terminada */
  document.documentElement.classList.add('sin-gsap');
  document.querySelectorAll('[data-count]').forEach(el => {
    el.textContent = parseInt(el.dataset.count, 10) + (el.dataset.suffix || '');
  });
}
})();
