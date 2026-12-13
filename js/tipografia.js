/* Tipografía animada con el scroll (efecto Mat Voyce moderado): solo en el Hero y en los títulos
   de sección. El peso de Fraunces se anima con variables CSS (--hero-wght-1, --hero-wght-2,
   --titulo-wght) que css/hero.css y css/base.css leen en font-variation-settings.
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
    /* Con el Hero fijado (css/base.css) el tramo dura lo que tarda Trabajos en cubrirlo: se mide desde .hero-marco
       (no sticky) para que el inicio sea siempre 0 aunque ScrollTrigger se refresque a media página.
       Mientras Trabajos sube: el peso cambia, las dos líneas del nombre se separan (--hero-sep), el bloque se
       hunde y atenúa, y la escena 3D se apaga a un 25 % (--hero-luz). */
    const marco = hero.closest('.hero-marco') || hero;
    /* iOS Safari cambia la altura de la ventana al subir o bajar la barra de URL: ScrollTrigger no debe
       recalcular por eso (el Hero y el tramo usan svh, que no cambia). */
    ScrollTrigger.config({ ignoreMobileResize: true });
    const armarHero = function () {
      const tlHero = gsap.timeline({
        scrollTrigger: { trigger: marco, start: 'top top', end: () => '+=' + hero.offsetHeight, scrub: 0.6, invalidateOnRefresh: true }
      });
      tlHero
        .fromTo(fila1, { '--hero-wght-1': 800 }, { '--hero-wght-1': 300, ease: 'none' }, 0)
        .fromTo(fila2, { '--hero-wght-2': 300 }, { '--hero-wght-2': 800, ease: 'none' }, 0)
        .fromTo(interior, { '--hero-sep': 0 }, { '--hero-sep': 1, ease: 'power1.in' }, 0)
        .fromTo(hero, { '--hero-luz': 1 }, { '--hero-luz': 0.25, ease: 'none' }, 0)
        .fromTo(interior, { yPercent: 0, scale: 1, opacity: 1 },
                          { yPercent: -8, scale: 0.9, opacity: 0.2, ease: 'none' }, 0);
    };
    /* Escritorio: siempre. Móvil y tableta (< 961 px): solo cuando el Hero queda fijado (css/base.css, alto >= 600 px);
       sin fijado el Hero no se atenúa, porque nada lo cubriría. gsap.matchMedia lo arma y desarma al girar la pantalla. */
    if (typeof gsap.matchMedia === 'function') {
      gsap.matchMedia().add('(min-width: 961px), (min-height: 600px)', armarHero);
    } else {
      armarHero();
    }
  }

  // La variable se anima en el h2 (no en el <em>) porque setLang() reemplaza el innerHTML del h2.
  gsap.utils.toArray('.sec h2').forEach(titulo => {
    if (!titulo.querySelector('em')) return;
    gsap.fromTo(titulo, { '--titulo-wght': 300 }, {
      '--titulo-wght': 500,
      ease: 'none',
      scrollTrigger: { trigger: titulo, start: 'top 90%', end: 'top 40%', scrub: 0.6 }
    });
  });
})();
