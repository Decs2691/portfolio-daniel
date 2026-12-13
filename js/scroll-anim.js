/* Contadores con GSAP/ScrollTrigger (los reveals viven en js/lineas.js). Se carga DESPUÉS de GSAP (al final de los defer) para que
   ningún script local espere al CDN. Si GSAP no llegó, queda visible todo (clase .sin-gsap). */
const menosMov = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
(function () {
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);

  /* Reveals de .g-up y de los titulares: js/lineas.js (IntersectionObserver, no dependen de GSAP). */

  /* ── Contadores (About): cada cifra sube desde una máscara y cuenta, escalonadas de izquierda a derecha.
     Los años de los hitos suben igual (sin contar). ── */
  const cifras = gsap.utils.toArray('[data-count]');
  cifras.forEach((el, i) => {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    if (menosMov) { el.textContent = target + suffix; return; }
    const retraso = (i % 4) * 0.12;
    gsap.set(el, { yPercent: 45, opacity: 0 });
    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      once: true,
      onEnter: () => {
        gsap.to(el, { yPercent: 0, opacity: 1, duration: 1.1, delay: retraso, ease: 'expo.out' });
        gsap.fromTo({v:0},{v:target},{
          duration: 1.9,
          delay: retraso,
          ease: 'expo.out',
          onUpdate: function() { el.textContent = Math.round(this.targets()[0].v) + suffix; }
        });
      }
    });
  });
  if (!menosMov) {
    gsap.utils.toArray('.milestone-year').forEach((el, i) => {
      gsap.fromTo(el, { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.1, delay: i * 0.1, ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    });
  }
} else {
  /* Sin GSAP: contenido visible (regla .sin-gsap en css/movimiento.css)
     y cifras con su valor final, como las deja la animación terminada */
  document.documentElement.classList.add('sin-gsap');
  document.querySelectorAll('[data-count]').forEach(el => {
    el.textContent = parseInt(el.dataset.count, 10) + (el.dataset.suffix || '');
  });
}
})();
