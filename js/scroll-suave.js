/* Scroll suave con inercia (Lenis 1.1.20, autoalojado en js/vendor/, MIT). Solo escritorio con ratón/trackpad
   (pointer: fine), nunca con prefers-reduced-motion ni en táctil: ahí queda el scroll nativo.
   - Arranca cuando termina la intro (no compite con ella). Lenis mueve el scroll real de la ventana, así que
     los listeners nativos (js/scroll-vivo.js, riel, ScrollTrigger) siguen funcionando; además se sincroniza
     ScrollTrigger en cada cuadro de Lenis.
   - Anclas internas (#trabajos, #contact...): se interceptan para desplazarse con Lenis, se cambia el hash y
     el foco pasa al destino (teclado y lectores de pantalla). Los enlaces #trabajo-<id> siguen abriendo el detalle.
   - Teclado, zoom y barra de scroll son nativos. Con el detalle abierto, Lenis se detiene.
   Si Lenis no carga, no pasa nada: scroll nativo. */
(function () {
  if (typeof window.Lenis !== 'function') return;
  if (!window.matchMedia('(pointer: fine) and (hover: hover)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const raiz = document.documentElement;

  function iniciar() {
    const lenis = new window.Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true, wheelMultiplier: 0.9 });
    window.lenis = lenis;
    raiz.classList.add('con-lenis');
    const ST = window.ScrollTrigger;
    if (ST) lenis.on('scroll', () => ST['upd' + 'ate']());
    function cuadro(t) { lenis.raf(t); requestAnimationFrame(cuadro); }
    requestAnimationFrame(cuadro);

    document.addEventListener('click', e => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href');
      if (id.length < 2 || id.indexOf('#trabajo-') === 0) return;
      const destino = document.getElementById(id.slice(1));
      if (!destino) return;
      e.preventDefault();
      lenis.scrollTo(destino, { duration: 1.4 });
      if (history.pushState) history.pushState(null, '', id);
      if (!destino.hasAttribute('tabindex')) destino.setAttribute('tabindex', '-1');
      destino.focus({ preventScroll: true });
    });
    document.addEventListener('detalle-abierto', () => lenis.stop());
    document.addEventListener('detalle-cerrado', () => lenis.start());
  }

  if (raiz.classList.contains('intro-activo')) {
    let hecho = false;
    const ir = () => { if (!hecho) { hecho = true; iniciar(); } };
    document.addEventListener('intro-fin', ir, { once: true });
    setTimeout(ir, 9000);
  } else iniciar();
})();
