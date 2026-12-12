/* Tipografía animada con el scroll (efecto Mat Voyce moderado): solo en el Hero y en los títulos
   de sección. El peso de Fraunces se anima con variables CSS (--hero-wght-1, --hero-wght-2,
   --titulo-wght) que css/hero.css y css/secciones.css leen en font-variation-settings.
   No corre con prefers-reduced-motion ni si GSAP no cargó. */
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  const hero = document.getElementById('hero');
  if (hero) {
    const fila1 = hero.querySelector('.row-1');
    const fila2 = hero.querySelector('.row-2');
    const interior = hero.querySelector('.hero-inner');
    const tlHero = gsap.timeline({
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.6 }
    });
    tlHero
      .fromTo(fila1, { '--hero-wght-1': 800 }, { '--hero-wght-1': 300, ease: 'none' }, 0)
      .fromTo(fila2, { '--hero-wght-2': 300 }, { '--hero-wght-2': 800, ease: 'none' }, 0)
      .fromTo(interior, { yPercent: 0, scale: 1, opacity: 1 },
                        { yPercent: -12, scale: 0.94, opacity: 0.35, ease: 'none' }, 0);
  }

  // La variable se anima en el h2 (no en el <em>) porque setLang() reemplaza el innerHTML del h2.
  gsap.utils.toArray('.sec h2').forEach(titulo => {
    if (!titulo.querySelector('em')) return;
    gsap.fromTo(titulo, { '--titulo-wght': 250 }, {
      '--titulo-wght': 650,
      ease: 'none',
      scrollTrigger: { trigger: titulo, start: 'top 90%', end: 'top 40%', scrub: 0.6 }
    });
  });
})();
