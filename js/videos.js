/* ─── Clips de las tarjetas de video (hito 3) ───
   Reproduce el clip mudo de 4-5 s de cada tarjeta de video SOLO cuando se ve y con límites:
   - Un <video muted loop playsinline preload="none" poster=...> con <source> mp4 y webm (mp4 primero: pesa menos) se crea y
     se carga la primera vez que la tarjeta se ve (≥ 50 %). Antes y fuera de pantalla solo existe el
     póster (la <img> de la tarjeta), que queda visible hasta que el clip esté reproduciendo: sin saltos
     ni CLS (la caja de la tarjeta ya tiene su proporción reservada en css/grid.css).
   - MÁXIMO 6 clips reproduciéndose a la vez (MAX_CLIPS): las 6 tarjetas de video pueden moverse a la
     vez (todas se mueven, sin esperar al cursor). Es un tope de seguridad: si hubiera más tarjetas
     de video visibles, las demás quedan en póster y, al salir una de pantalla, entra la siguiente de la cola.
   - Se pausa al salir de pantalla, con la pestaña oculta y mientras el detalle está abierto.
   - Al filtrar (js/grid.js emite 'trabajos-filtrados') los clips de tarjetas ocultas se pausan y se
     descargan (se quitan los <source> y se llama a load()).
   - Sin autoplay con prefers-reduced-motion, con "ahorro de datos" (saveData) ni con conexión lenta
     (effectiveType 2g / slow-2g): solo póster; en ese caso ni siquiera se crea el observador.
   Los datos salen de window.TRABAJOS (video.listo, video.clip.mp4 / webm, video.poster).
   Expone window.VideosTarjetas (útil para pruebas). */
(function () {
  const MAX_CLIPS = 6;
  const UMBRAL = 0.5;
  const G = window.GridTrabajos;
  if (!G || typeof window.IntersectionObserver !== 'function') return;

  const reducidoMQ = window.matchMedia('(prefers-reduced-motion: reduce)');

  function conexion() { return navigator.connection || navigator.mozConnection || navigator.webkitConnection || null; }
  function permitido() {
    if (reducidoMQ.matches) return false;
    const c = conexion();
    if (c && (c.saveData || c.effectiveType === 'slow-2g' || c.effectiveType === '2g')) return false;
    return true;
  }
  // Evaluado una vez al cargar: si no se permite, solo póster y nada más (cero observadores).
  if (!permitido()) {
    window.VideosTarjetas = { activo: false, max: MAX_CLIPS, reproduciendo: function () { return []; }, cargados: function () { return []; } };
    return;
  }

  const estados = new Map(); // tarjeta -> { item, video, cola: bool }
  let cola = [];             // tarjetas visibles (≥ 50 %), por orden de llegada
  let detalleAbierto = false;

  function crearVideo(item, medio) {
    const v = document.createElement('video');
    v.className = 'medio-clip';
    v.muted = true;
    v.setAttribute('muted', '');
    v.loop = true;
    v.setAttribute('loop', '');
    v.setAttribute('playsinline', '');
    v.setAttribute('preload', 'none');
    v.setAttribute('aria-hidden', 'true');
    v.setAttribute('tabindex', '-1');
    v.setAttribute('disablepictureinpicture', '');
    v.setAttribute('poster', item.video.poster || item.portada.src);
    v.addEventListener('playing', function () { v.classList.add('clip-listo'); });
    medio.insertBefore(v, medio.querySelector('.medio-play'));
    return v;
  }
  function ponerFuentes(v, clip) {
    if (v.querySelector('source')) return;
    [['video/mp4', clip.mp4], ['video/webm', clip.webm]].forEach(function (par) {
      if (!par[1]) return;
      const s = document.createElement('source');
      s.setAttribute('src', par[1]);
      s.setAttribute('type', par[0]);
      v.appendChild(s);
    });
    v.load();
  }
  function descargar(est) {
    const v = est.video;
    if (!v) return;
    v.pause();
    v.classList.remove('clip-listo');
    Array.prototype.slice.call(v.querySelectorAll('source')).forEach(function (s) { s.remove(); });
    v.removeAttribute('src');
    v.load();
  }
  function reproducir(est, tarjeta) {
    if (!est.video) est.video = crearVideo(est.item, tarjeta.querySelector('.medio-video'));
    ponerFuentes(est.video, est.item.video.clip);
    if (!est.video.paused) return;
    const p = est.video.play();
    if (p && typeof p.catch === 'function') p.catch(function () { /* el navegador lo bloqueó: se queda el póster */ });
  }
  function pausar(est) { if (est.video) est.video.pause(); }

  // Decide cuáles de las tarjetas visibles se mueven: las primeras MAX_CLIPS de la cola (hoy caben las 6).
  function reconciliar() {
    const puede = permitido() && !document.hidden && !detalleAbierto;
    const elegidas = puede ? cola.slice(0, MAX_CLIPS) : [];
    estados.forEach(function (est, tarjeta) {
      if (elegidas.indexOf(tarjeta) === -1) pausar(est);
    });
    elegidas.forEach(function (tarjeta) { reproducir(estados.get(tarjeta), tarjeta); });
  }

  const io = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e) {
      const tarjeta = e.target;
      if (!estados.has(tarjeta)) return;
      const visible = e.isIntersecting && e.intersectionRatio >= UMBRAL && !tarjeta.hidden;
      const idx = cola.indexOf(tarjeta);
      if (visible && idx === -1) cola.push(tarjeta);
      else if (!visible && idx !== -1) cola.splice(idx, 1);
    });
    reconciliar();
  }, { threshold: [0, UMBRAL, 1] });

  // Precalentado: unos 700 px antes de entrar en pantalla se crea el <video> y se baja el clip (sin reproducir),
  // para que al llegar solo haga play() y el scroll no se trabe al iniciar el decodificador.
  const cerca = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e) {
      const tarjeta = e.target, est = estados.get(tarjeta);
      if (!e.isIntersecting || !est || tarjeta.hidden || !permitido() || detalleAbierto) return;
      if (!est.video) est.video = crearVideo(est.item, tarjeta.querySelector('.medio-video'));
      est.video.setAttribute('preload', 'auto');
      ponerFuentes(est.video, est.item.video.clip);
      cerca.unobserve(tarjeta);
    });
  }, { rootMargin: '700px 0px' });

  G.tarjetas().forEach(function (tarjeta) {
    const item = G.item(tarjeta.getAttribute('data-id'));
    if (!item || item.tipo !== 'video' || !item.video || !item.video.listo || !item.video.clip) return;
    if (!item.video.clip.mp4 && !item.video.clip.webm) return;
    estados.set(tarjeta, { item: item, video: null });
    io.observe(tarjeta);
    cerca.observe(tarjeta);
  });

  // Filtros: las tarjetas ocultas dejan la cola y sus clips se descargan.
  document.addEventListener('trabajos-filtrados', function () {
    estados.forEach(function (est, tarjeta) {
      if (!tarjeta.hidden) return;
      const idx = cola.indexOf(tarjeta);
      if (idx !== -1) cola.splice(idx, 1);
      descargar(est);
    });
    reconciliar();
  });
  document.addEventListener('visibilitychange', reconciliar);
  document.addEventListener('detalle-abierto', function () { detalleAbierto = true; reconciliar(); });
  document.addEventListener('detalle-cerrado', function () { detalleAbierto = false; reconciliar(); });
  if (typeof reducidoMQ.addEventListener === 'function') reducidoMQ.addEventListener('change', reconciliar);
  const c = conexion();
  if (c && typeof c.addEventListener === 'function') c.addEventListener('change', reconciliar);

  window.VideosTarjetas = {
    activo: true,
    max: MAX_CLIPS,
    reproduciendo: function () {
      const r = [];
      estados.forEach(function (est, tarjeta) { if (est.video && !est.video.paused) r.push(tarjeta.getAttribute('data-id')); });
      return r;
    },
    cargados: function () {
      const r = [];
      estados.forEach(function (est, tarjeta) { if (est.video && est.video.querySelector('source')) r.push(tarjeta.getAttribute('data-id')); });
      return r;
    }
  };
})();
