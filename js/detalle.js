/* ─── Vista de detalle de los trabajos (hito 2) ───
   - Se abre al hacer clic (o Enter) en una tarjeta, o al entrar con el hash #trabajo-<id>
     (compartible). La tarjeta se expande con FLIP (solo transform/opacity, Web Animations API).
   - role="dialog" + aria-modal; el foco queda atrapado dentro, Esc cierra y el foco vuelve a la
     tarjeta. En celular es un modal de pantalla completa (css/detalle.css).
   - Websites/Apps: contenedor de iframe diferido. El iframe SOLO se crea al abrir el detalle y si
     la demo está lista (demo.listo en js/trabajos-datos.js); se borra al cerrar. Nunca hay más de
     uno. Interruptor Escritorio/Celular y botón "Abrir en pestaña nueva".
   - Videos: con video.listo se crea un <video controls preload="metadata" playsinline poster=...> con
     el video completo (sonido, SIN autoplay). El <video> se crea al abrir y se retira del DOM (pause +
     quitar src + load) al cerrar o al cambiar de trabajo. Sin video.listo solo se ve el póster.
   - prefers-reduced-motion: abre y cierra sin animación.
   Expone window.DetalleTrabajo = { abrir, cerrar, abierto }. */
(function () {
  const dlg = document.getElementById('detalle');
  const gridEl = document.getElementById('trab-grid');
  if (!dlg || !gridEl || !window.GridTrabajos) return;

  const G = window.GridTrabajos;
  const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EASE = 'cubic-bezier(.43,.195,.02,1)';
  const PREFIJO = '#trabajo-';
  const html = document.documentElement;
  const q = function (sel) { return dlg.querySelector(sel); };

  const panel = q('.detalle-panel');
  const fondo = q('.detalle-fondo');
  const contenido = q('.detalle-contenido');
  const btnCerrar = q('.detalle-cerrar');
  const zonaVideo = q('.detalle-video');
  const zonaDemo = q('.detalle-demo');
  const marco = q('.detalle-marco');
  const espera = q('.detalle-espera');
  const pestana = q('.detalle-pestana');
  const grupoVista = q('.detalle-vista');
  const botonesVista = Array.prototype.slice.call(dlg.querySelectorAll('.detalle-vista-btn'));
  const lnkEnlace = q('.detalle-enlace');
  const lnkCaso = q('.detalle-caso');

  let abierto = null;      // ítem abierto
  let origen = null;       // tarjeta desde la que se abrió
  let empujado = false;    // si abrir() añadió una entrada al historial
  let turno = 0;           // invalida cierres animados viejos

  function idioma() { return (typeof currentLang !== 'undefined' && currentLang === 'es') ? 'es' : 'en'; }
  function t(clave) {
    try {
      const dic = (typeof i18n !== 'undefined') ? i18n : {};
      return (dic[idioma()] && dic[idioma()][clave]) || (dic.en && dic.en[clave]) || '';
    } catch (e) { return ''; }
  }
  const decodificador = document.createElement('textarea');
  function plano(h) { decodificador.innerHTML = String(h).replace(/<[^>]*>/g, ''); return decodificador.value; }
  function texto(item) { return item.texto[idioma()] || item.texto.en; }

  function img(src, ancho, alto, clase, alt) {
    const el = document.createElement('img');
    el.className = clase;
    el.setAttribute('src', src);
    el.setAttribute('width', String(ancho));
    el.setAttribute('height', String(alto));
    el.setAttribute('alt', alt || '');
    el.setAttribute('decoding', 'async');
    return el;
  }
  function quitarHijos(el, sel) {
    Array.prototype.slice.call(el.querySelectorAll(sel)).forEach(function (n) { n.remove(); });
  }
  function enlace(a, href, etiquetaHtml) {
    if (href) {
      a.setAttribute('href', href);
      a.innerHTML = etiquetaHtml;
      a.hidden = false;
    } else {
      a.removeAttribute('href');
      a.hidden = true;
    }
  }

  /* ── Medios: se crean al abrir y se retiran al cerrar ── */
  function quitarVideo() {
    // Detiene la descarga y el audio y libera el decodificador antes de sacar el <video> del DOM.
    Array.prototype.slice.call(zonaVideo.querySelectorAll('video')).forEach(function (v) {
      v.pause();
      v.removeAttribute('src');
      Array.prototype.slice.call(v.querySelectorAll('source')).forEach(function (s) { s.remove(); });
      v.load();
      v.remove();
    });
  }
  function vaciarMedios() {
    quitarVideo();
    quitarHijos(marco, 'iframe');
    quitarHijos(zonaVideo, '.detalle-poster');
    quitarHijos(espera, '.detalle-espera-img');
  }
  function ponerVista(vista) {
    marco.setAttribute('data-vista', vista);
    botonesVista.forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-vista') === vista ? 'true' : 'false');
    });
  }
  function pintarMedio(item) {
    vaciarMedios();
    dlg.setAttribute('data-tipo', item.tipo);
    if (item.tipo === 'video') {
      zonaDemo.hidden = true;
      zonaVideo.hidden = false;
      zonaVideo.setAttribute('data-video-id', item.id);
      const v = item.video || {};
      const poster = v.poster || item.portada.src;
      const aviso = zonaVideo.querySelector('.detalle-aviso');
      if (v.listo && v.completo) {
        if (aviso) aviso.hidden = true;
        const rep = document.createElement('video');
        rep.className = 'detalle-reproductor';
        rep.setAttribute('controls', '');
        rep.setAttribute('playsinline', '');
        rep.setAttribute('preload', 'metadata');
        rep.setAttribute('poster', poster);
        rep.setAttribute('src', v.completo);
        rep.setAttribute('aria-label', texto(item).titulo);
        zonaVideo.insertBefore(rep, zonaVideo.firstChild);
        return;
      }
      if (aviso) aviso.hidden = false;
      zonaVideo.insertBefore(img(poster, item.portada.ancho, item.portada.alto, 'detalle-poster'), zonaVideo.firstChild);
      return;
    }
    zonaVideo.hidden = true;
    zonaVideo.removeAttribute('data-video-id');
    zonaDemo.hidden = false;
    ponerVista('escritorio');
    const demo = item.demo || {};
    if (demo.listo && demo.url) {
      espera.hidden = true;
      const fr = document.createElement('iframe');
      fr.className = 'detalle-iframe';
      fr.setAttribute('src', demo.url);
      fr.setAttribute('title', plano(t('det-iframe-titulo')).replace('{t}', texto(item).titulo));
      fr.setAttribute('loading', 'lazy');
      fr.setAttribute('referrerpolicy', 'no-referrer');
      fr.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms'); // demos propias, mismo origen
      marco.appendChild(fr);
      pestana.setAttribute('href', demo.url);
      pestana.removeAttribute('aria-disabled');
      pestana.removeAttribute('tabindex');
    } else {
      espera.hidden = false;
      espera.insertBefore(img(item.portada.src, item.portada.ancho, item.portada.alto, 'detalle-espera-img'), espera.firstChild);
      pestana.removeAttribute('href');
      pestana.setAttribute('aria-disabled', 'true');
      pestana.setAttribute('tabindex', '-1');
    }
  }

  function pintarTextos(item) {
    const tx = texto(item);
    q('.detalle-tipo').textContent = plano(t('tipo-' + item.tipo));
    const et = q('.detalle-etiqueta');
    et.textContent = tx.etiqueta || plano(t('etiqueta-' + item.etiqueta));
    et.className = 'detalle-etiqueta etiqueta--' + item.etiqueta;
    q('.detalle-titulo').textContent = tx.titulo;
    q('.detalle-que').textContent = tx.que;
    q('.detalle-hizo').textContent = tx.hizo;
    const ul = q('.detalle-herr');
    ul.innerHTML = '';
    (item.herramientas.ia || []).forEach(function (h) {
      const li = document.createElement('li');
      li.className = 'herr herr--ia';
      li.textContent = h;
      const marca = document.createElement('span');
      marca.className = 'herr-ia';
      marca.textContent = plano(t('det-ia'));
      li.appendChild(marca);
      ul.appendChild(li);
    });
    (item.herramientas.otras || []).forEach(function (h) {
      const li = document.createElement('li');
      li.className = 'herr';
      li.textContent = h;
      ul.appendChild(li);
    });
    const esInsta = item.enlace && item.enlace.indexOf('instagram.com/soydandandan') !== -1;
    enlace(lnkEnlace, item.enlace, t(esInsta ? 'det-mas-insta' : 'det-ver-enlace'));
    enlace(lnkCaso, item.caso, t('det-ver-caso'));
    btnCerrar.setAttribute('aria-label', plano(t('det-cerrar')));
    if (grupoVista) grupoVista.setAttribute('aria-label', plano(t('det-vista-aria')));
    const fr = marco.querySelector('iframe');
    if (fr) fr.setAttribute('title', plano(t('det-iframe-titulo')).replace('{t}', tx.titulo));
  }

  /* ── FLIP ── */
  function rectVisible(el) {
    if (!el || el.hidden) return null;
    const r = el.getBoundingClientRect();
    return (r.width > 0 && r.height > 0) ? r : null;
  }
  function cancelarAnimaciones() {
    [panel, fondo, contenido].forEach(function (el) {
      if (el && typeof el.getAnimations === 'function') el.getAnimations().forEach(function (a) { a.cancel(); });
    });
  }
  function transformDesde(a, b) {
    return 'translate(' + (a.left - b.left).toFixed(1) + 'px,' + (a.top - b.top).toFixed(1) + 'px) scale(' +
      (a.width / b.width).toFixed(4) + ',' + (a.height / b.height).toFixed(4) + ')';
  }
  function animarApertura() {
    if (reducido || typeof panel.animate !== 'function') return;
    const a = rectVisible(origen);
    fondo.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 360, easing: 'ease-out' });
    if (!a) {
      panel.animate([{ opacity: 0, transform: 'scale(0.97)' }, { opacity: 1, transform: 'none' }], { duration: 280, easing: 'ease-out' });
      return;
    }
    const b = panel.getBoundingClientRect();
    panel.animate([{ transform: transformDesde(a, b), opacity: 0.6 }, { transform: 'none', opacity: 1 }], { duration: 520, easing: EASE });
    contenido.animate([{ opacity: 0 }, { opacity: 0, offset: 0.45 }, { opacity: 1 }], { duration: 520, easing: 'linear' });
  }

  /* ── Teclado: Esc cierra, Tab queda dentro del diálogo ── */
  function enfocables() {
    return Array.prototype.slice.call(panel.querySelectorAll('a[href], button:not([disabled]), iframe, video[controls], [tabindex]:not([tabindex="-1"])'))
      .filter(function (el) { return !el.closest('[hidden]'); });
  }
  function teclas(e) {
    if (!abierto) return;
    if (e.key === 'Escape') { e.preventDefault(); cerrar(); return; }
    if (e.key !== 'Tab') return;
    const lista = enfocables();
    if (!lista.length) { e.preventDefault(); return; }
    const primero = lista[0], ultimo = lista[lista.length - 1];
    const activo = document.activeElement;
    if (e.shiftKey && (activo === primero || !panel.contains(activo))) { e.preventDefault(); ultimo.focus(); }
    else if (!e.shiftKey && (activo === ultimo || !panel.contains(activo))) { e.preventDefault(); primero.focus(); }
  }

  /* ── Abrir / cerrar ── */
  function abrir(id, opciones) {
    opciones = opciones || {};
    const item = G.item(id);
    if (!item) return false;
    if (abierto && abierto.id === id) return true;
    const cambio = !!abierto; // se pasa de un trabajo a otro sin cerrar
    if (abierto) cerrarUI({ instantaneo: true, sinFoco: true });
    turno++;
    cancelarAnimaciones();
    abierto = item;
    origen = opciones.origen || G.tarjeta(id);
    pintarTextos(item);
    pintarMedio(item);
    dlg.hidden = false;
    html.classList.add('detalle-abierto');
    document.addEventListener('keydown', teclas);
    document.dispatchEvent(new CustomEvent('detalle-abierto'));
    if (opciones.empujarHash && history.pushState) {
      // Al pasar de un trabajo a otro se reemplaza la entrada: cerrar vuelve a la página, no al anterior.
      if (cambio && empujado) history.replaceState({ trabajo: id }, '', PREFIJO + id);
      else history.pushState({ trabajo: id }, '', PREFIJO + id);
      empujado = true;
    }
    animarApertura();
    btnCerrar.focus({ preventScroll: true });
    return true;
  }

  function cerrarUI(opciones) {
    opciones = opciones || {};
    if (!abierto) return;
    const miTurno = ++turno;
    const tarjeta = origen;
    abierto = null;
    origen = null;
    html.classList.remove('detalle-abierto');
    document.removeEventListener('keydown', teclas);
    quitarVideo(); // el audio para al instante y el reproductor sale del DOM sin esperar la animación
    document.dispatchEvent(new CustomEvent('detalle-cerrado'));
    function terminar() {
      if (miTurno !== turno) return;
      dlg.hidden = true;
      vaciarMedios();
      cancelarAnimaciones();
    }
    if (!opciones.sinFoco) {
      const destino = rectVisible(tarjeta) ? tarjeta : document.querySelector('.trab-filtro.activo');
      if (destino) destino.focus();
    }
    if (reducido || opciones.instantaneo || typeof panel.animate !== 'function') { terminar(); return; }
    const a = rectVisible(tarjeta);
    const b = panel.getBoundingClientRect();
    const anim = a
      ? panel.animate([{ transform: 'none', opacity: 1 }, { transform: transformDesde(a, b), opacity: 0.4 }], { duration: 420, easing: EASE, fill: 'forwards' })
      : panel.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: 'forwards' });
    contenido.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, fill: 'forwards' });
    fondo.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, fill: 'forwards' });
    anim.onfinish = terminar;
  }

  function cerrar() {
    if (!abierto) return;
    cerrarUI();
    if (empujado) {
      empujado = false;
      history.back(); // quita #trabajo-<id>; el hashchange que llega no encuentra nada abierto
    } else if (location.hash.indexOf(PREFIJO) === 0 && history.replaceState) {
      history.replaceState(null, '', location.pathname + location.search);
    }
  }

  function leerHash() {
    const h = location.hash || '';
    if (h.indexOf(PREFIJO) === 0) {
      const id = decodeURIComponent(h.slice(PREFIJO.length));
      if (!abierto || abierto.id !== id) {
        // Si el filtro activo oculta la tarjeta, se vuelve a "Todo" para que el foco tenga a dónde volver.
        const tarjeta = G.tarjeta(id);
        if (tarjeta && tarjeta.hidden) G.filtrar('todo');
        empujado = false;
        abrir(id, { origen: tarjeta });
      }
    } else if (abierto) {
      empujado = false;
      cerrarUI();
    }
  }

  /* ── Eventos ── */
  gridEl.addEventListener('click', function (e) {
    const tarjeta = e.target.closest('.tarjeta');
    if (!tarjeta || e.defaultPrevented) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (e.button && e.button !== 0)) return; // pestaña nueva: comportamiento normal
    e.preventDefault();
    abrir(tarjeta.getAttribute('data-id'), { origen: tarjeta, empujarHash: true });
  });
  dlg.addEventListener('click', function (e) {
    if (e.target.closest('[data-cerrar]')) { e.preventDefault(); cerrar(); return; }
    const vistaBtn = e.target.closest('.detalle-vista-btn');
    if (vistaBtn) { ponerVista(vistaBtn.getAttribute('data-vista')); return; }
    const interno = e.target.closest('a[href^="#"]');
    if (interno) {
      // Caso de cliente o Contacto: se cierra al instante y se navega a la sección.
      e.preventDefault();
      const destino = interno.getAttribute('href');
      cerrarUI({ instantaneo: true, sinFoco: true });
      empujado = false;
      location.hash = destino;
    }
  });
  window.addEventListener('hashchange', leerHash);
  document.addEventListener('idioma-cambio', function () { if (abierto) pintarTextos(abierto); });
  leerHash();

  window.DetalleTrabajo = {
    abrir: function (id) { return abrir(id, { empujarHash: true }); },
    cerrar: cerrar,
    abierto: function () { return abierto ? abierto.id : null; }
  };
})();
