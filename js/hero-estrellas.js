/* Estrellas del Hero en móvil (< 768 px): versión ligera de la escena 3D de js/hero-3d.js, que en pantallas
   pequeñas no se carga. Mismo lienzo (#hero-3d), mismo look: puntos turquesa y durazno con un halo suave,
   a tres profundidades que derivan despacio y titilan.
   - Canvas 2D, ~45 estrellas, resolución limitada a 1.5x y un sprite con halo por color (drawImage): sin WebGL,
     sin Three.js, sin descargas.
   - Colores leídos de los tokens (--c-turquesa, --c-durazno) en css/tokens.css.
   - Sin listener de scroll: la profundidad usa window.scrollY leído una vez por cuadro. Se pausa fuera de pantalla
     (IntersectionObserver), con la pestaña oculta (visibilitychange) y cuando Trabajos ya cubre el Hero.
   - No arranca con prefers-reduced-motion ni con ahorro de datos; espera a que termine la intro.
   - La opacidad la lleva css/hero.css (#hero.hero--estrellas .hero-3d) y sigue a --hero-luz de js/tipografia.js. */
(function () {
  const hero = document.getElementById('hero');
  const canvas = document.getElementById('hero-3d');
  if (!hero || !canvas || !canvas.getContext) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pequeno = window.matchMedia('(max-width: 767px)').matches;
  const ahorro = !!(navigator.connection && navigator.connection.saveData);
  if (reduce || ahorro || !pequeno) return;

  function cuandoInactivo(fn) {
    if ('requestIdleCallback' in window) requestIdleCallback(fn, { timeout: 2500 });
    else setTimeout(fn, 800);
  }
  function trasIntro(fn) {
    if (!document.documentElement.classList.contains('intro-activo')) { fn(); return; }
    let hecho = false;
    const ir = function () { if (!hecho) { hecho = true; fn(); } };
    document.addEventListener('intro-fin', ir, { once: true });
    setTimeout(ir, 9000);
  }
  function preparar() { cuandoInactivo(function () { trasIntro(montar); }); }
  if (document.readyState === 'complete') preparar();
  else window.addEventListener('load', preparar, { once: true });

  /* '#3FD0C9' / 'rgb(...)' → [r, g, b] */
  function rgbDe(token, respaldo) {
    const v = getComputedStyle(document.documentElement).getPropertyValue(token).trim();
    const h = /^#([0-9a-f]{6})$/i.exec(v);
    if (h) return [parseInt(h[1].slice(0, 2), 16), parseInt(h[1].slice(2, 4), 16), parseInt(h[1].slice(4), 16)];
    const m = /(\d+)\D+(\d+)\D+(\d+)/.exec(v);
    return m ? [+m[1], +m[2], +m[3]] : respaldo;
  }
  /* Sprite de una estrella: núcleo brillante y halo radial */
  function sprite(rgb) {
    const t = 48;
    const c = document.createElement('canvas');
    c.width = c.height = t;
    const g = c.getContext('2d');
    const rad = g.createRadialGradient(t / 2, t / 2, 0, t / 2, t / 2, t / 2);
    const col = rgb.join(',');
    rad.addColorStop(0, 'rgba(' + col + ',1)');
    rad.addColorStop(0.18, 'rgba(' + col + ',0.85)');
    rad.addColorStop(0.45, 'rgba(' + col + ',0.22)');
    rad.addColorStop(1, 'rgba(' + col + ',0)');
    g.fillStyle = rad;
    g.fillRect(0, 0, t, t);
    return c;
  }

  function montar() {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const sprites = [sprite(rgbDe('--c-turquesa', [63, 208, 201])), sprite(rgbDe('--c-durazno', [255, 179, 138]))];
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0, h = 0, estrellas = [];

    function crear() {
      const n = Math.max(36, Math.min(64, Math.round((w * h) / 9000)));
      estrellas = [];
      for (let i = 0; i < n; i++) {
        const prof = Math.random();                       // 0 lejos … 1 cerca
        estrellas.push({
          x: Math.random() * w,
          y: Math.random() * h,
          prof: prof,
          r: 3 + prof * 9 + Math.random() * 3,            // radio del sprite en px CSS
          v: 2 + prof * 7,                                // px por segundo hacia arriba
          fase: Math.random() * Math.PI * 2,
          vel: 0.4 + Math.random() * 0.9,                 // rapidez del titileo
          s: Math.random() < 0.7 ? 0 : 1,                 // 70 % turquesa, 30 % durazno
          a: 0.35 + prof * 0.55
        });
      }
    }
    function ajustar() {
      const nw = hero.clientWidth, nh = hero.clientHeight;
      if (!nw || !nh || (nw === w && Math.abs(nh - h) < 2)) return;
      w = nw; h = nh;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      crear();
      dibujar(0);
    }

    let t0 = performance.now(), ultimo = t0;
    function dibujar(dt) {
      ctx.clearRect(0, 0, w, h);
      const sy = window.scrollY || 0;
      for (let i = 0; i < estrellas.length; i++) {
        const e = estrellas[i];
        e.y -= e.v * dt;
        const t = (ultimo - t0) / 1000;
        const x = e.x + Math.sin(t * 0.25 + e.fase) * (4 + e.prof * 8);
        // Las cercanas suben un poco más rápido con el scroll mientras el Hero está fijado (profundidad)
        let y = e.y - sy * (0.05 + e.prof * 0.22);
        y = ((y % (h + 2 * e.r)) + (h + 2 * e.r)) % (h + 2 * e.r) - e.r;
        ctx.globalAlpha = e.a * (0.55 + 0.45 * Math.sin(t * e.vel + e.fase));
        const d = e.r * 2;
        ctx.drawImage(sprites[e.s], x - e.r, y - e.r, d, d);
      }
      ctx.globalAlpha = 1;
    }

    let visible = true, corriendo = false;
    function cubierto() { return window.scrollY >= hero.offsetHeight + 8; }
    function cuadro(ahora) {
      if (!visible || document.hidden || cubierto()) { corriendo = false; return; }
      const dt = Math.min(0.05, (ahora - ultimo) / 1000);
      ultimo = ahora;
      dibujar(dt);
      requestAnimationFrame(cuadro);
    }
    function reanudar() {
      if (corriendo || !visible || document.hidden || cubierto()) return;
      corriendo = true;
      ultimo = performance.now();
      requestAnimationFrame(cuadro);
    }

    ajustar();
    if (!w) { return; }
    if ('ResizeObserver' in window) new ResizeObserver(ajustar).observe(hero);
    else window.addEventListener('resize', ajustar);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { visible = es[0].isIntersecting; reanudar(); }, { threshold: [0, 0.5, 1] }).observe(hero);
    }
    document.addEventListener('visibilitychange', reanudar);
    hero.classList.add('hero--estrellas');
    reanudar();
  }
})();
