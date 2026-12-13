/* ─── Grid de trabajos (hito 2) ───
   Pinta las 13 tarjetas a partir de window.TRABAJOS (js/trabajos-datos.js) y maneja los filtros
   Todo / Video / Web / Apps con transición FLIP (solo transform y opacity, Web Animations API).
   - Cada tarjeta es un enlace real <a href="#trabajo-<id>">: funciona con mouse, táctil y teclado
     (Enter). js/detalle.js intercepta el clic y abre la vista de detalle.
   - Imágenes con width/height, loading="lazy" y decoding="async".
   - Mosaico de tamaños distintos: js/mosaico.js calcula columna y filas de cada tarjeta visible (sin huecos)
     al cargar, al cambiar el ancho del grid y al filtrar; aquí solo se aplica y se anima el cambio.
   - Con prefers-reduced-motion los filtros cambian al instante.
   - Al cambiar de idioma (evento 'idioma-cambio' de js/i18n.js) solo se cambian los textos.
   Expone window.GridTrabajos y emite 'trabajos-listos' cuando las tarjetas existen. */
(function () {
  const datos = Array.isArray(window.TRABAJOS) ? window.TRABAJOS : [];
  const grid = document.getElementById('trab-grid');
  if (!grid || !datos.length) return;

  const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const filtros = Array.prototype.slice.call(document.querySelectorAll('.trab-filtro'));
  const grupoFiltros = document.querySelector('.trab-filtros');
  const estado = document.getElementById('trab-estado');
  const FILTRO_TIPO = { todo: null, video: 'video', web: 'web', apps: 'app' };
  const PANTALLA_WEB = { 1: 0.75, 2: 0.625 }; // alto/ancho de la pantalla del marco de navegador: 4/3 (tarjeta de 1 columna) y 16/10 (destacada de 2)
  const itemPorId = {};
  datos.forEach(function (d) { itemPorId[d.id] = d; });
  let filtroActual = 'todo';
  let temporizador = null;

  function idioma() {
    return (typeof currentLang !== 'undefined' && currentLang === 'es') ? 'es' : 'en';
  }
  function t(clave) {
    try {
      const dic = (typeof i18n !== 'undefined') ? i18n : {};
      return (dic[idioma()] && dic[idioma()][clave]) || (dic.en && dic.en[clave]) || '';
    } catch (e) { return ''; }
  }
  // Las claves de i18n traen entidades HTML (&aacute;...): se pasan a texto plano para atributos.
  const decodificador = document.createElement('textarea');
  function plano(html) {
    decodificador.innerHTML = String(html).replace(/<[^>]*>/g, '');
    return decodificador.value;
  }
  function textoDe(item) { return item.texto[idioma()] || item.texto.en; }
  function etiquetaDe(item) { return textoDe(item).etiqueta || plano(t('etiqueta-' + item.etiqueta)); }
  function tipoDe(item) { return plano(t('tipo-' + item.tipo)); }

  function crear(tag, clase, texto) {
    const el = document.createElement(tag);
    if (clase) el.className = clase;
    if (texto != null) el.textContent = texto;
    return el;
  }
  function imagen(src, ancho, alto, clase) {
    const img = crear('img', clase);
    img.setAttribute('src', src);
    img.setAttribute('width', String(ancho));
    img.setAttribute('height', String(alto));
    img.setAttribute('alt', '');
    img.setAttribute('loading', 'lazy');
    img.setAttribute('decoding', 'async');
    return img;
  }

  /* ── Medio de la tarjeta según el tipo (dinámica del spec 7.3) ── */
  function medioVideo(item) {
    const m = crear('div', 'tarjeta-medio medio-video');
    m.appendChild(imagen(item.portada.src, item.portada.ancho, item.portada.alto, 'medio-portada'));
    m.appendChild(crear('span', 'medio-play'));
    return m;
  }
  // Cuánto subir la captura para llegar al final: 1 - (alto de la pantalla / alto de la captura).
  // Depende del ancho de la tarjeta en el mosaico (1 o 2 columnas: la pantalla cambia de 4/3 a 16/10).
  function ajustarCaptura(captura, item, w) {
    const pantalla = PANTALLA_WEB[w] || PANTALLA_WEB[1];
    const proporcion = item.portada.alto / item.portada.ancho;
    const desplazar = proporcion > pantalla ? (1 - pantalla / proporcion) * 100 : 0;
    captura.style.setProperty('--desplazar', '-' + desplazar.toFixed(2) + '%');
    const marco = captura.parentNode;
    if (marco && marco.style) marco.style.setProperty('--pantalla', w === 2 ? '16 / 10' : '4 / 3');
  }
  function medioWeb(item) {
    const m = crear('div', 'tarjeta-medio medio-web');
    const marco = crear('div', 'marco-navegador');
    const barra = crear('div', 'marco-barra');
    barra.appendChild(crear('i')); barra.appendChild(crear('i')); barra.appendChild(crear('i'));
    const pantalla = crear('div', 'marco-pantalla');
    const captura = imagen(item.portada.src, item.portada.ancho, item.portada.alto, 'captura-larga');
    ajustarCaptura(captura, item, 1);
    pantalla.appendChild(captura);
    marco.appendChild(barra);
    marco.appendChild(pantalla);
    m.appendChild(marco);
    return m;
  }
  function medioApp(item) {
    const m = crear('div', 'tarjeta-medio medio-app');
    const cel = crear('div', 'marco-celular capa-app');
    cel.setAttribute('data-prof', '0.35');
    cel.appendChild(imagen(item.portada.src, item.portada.ancho, item.portada.alto, 'app-pantalla'));
    m.appendChild(cel);
    // Capas decorativas a distintas profundidades (parallax en js/tarjetas-movimiento.js).
    // Si el ítem trae item.capas (lista de imágenes, hito 4) se usan esas; si no, capas de CSS.
    const capas = Array.isArray(item.capas) && item.capas.length ? item.capas : null;
    const nombres = ['grafica', 'tarjeta', 'boton'];
    const profundidades = ['0.7', '1', '0.55'];
    for (let i = 0; i < 3; i++) {
      const capa = crear('span', 'capa-app capa--' + nombres[i]);
      capa.setAttribute('data-prof', profundidades[i]);
      if (capas && capas[i]) {
        capa.classList.add('capa--con-img');
        capa.appendChild(imagen(capas[i].src, capas[i].ancho, capas[i].alto, 'capa-img'));
      }
      m.appendChild(capa);
    }
    return m;
  }

  function crearTarjeta(item) {
    const a = crear('a', 'tarjeta tarjeta--' + item.tipo);
    a.setAttribute('href', '#trabajo-' + item.id);
    a.setAttribute('data-id', item.id);
    a.setAttribute('data-tipo', item.tipo);
    a.setAttribute('aria-haspopup', 'dialog');

    const vidrio = crear('div', 'tarjeta-vidrio');
    const medio = item.tipo === 'web' ? medioWeb(item) : item.tipo === 'app' ? medioApp(item) : medioVideo(item);
    medio.setAttribute('aria-hidden', 'true');
    vidrio.appendChild(medio);

    const info = crear('div', 'tarjeta-info');
    const meta = crear('div', 'tarjeta-meta');
    meta.appendChild(crear('span', 'tarjeta-tipo'));
    meta.appendChild(crear('span', 'tarjeta-etiqueta etiqueta--' + item.etiqueta));
    info.appendChild(meta);
    info.appendChild(crear('h3', 'tarjeta-titulo'));
    info.appendChild(crear('p', 'tarjeta-resumen'));
    const herr = crear('ul', 'tarjeta-herr');
    herr.setAttribute('aria-hidden', 'true');
    (item.herramientas.ia || []).slice(0, 2).forEach(function (h) { herr.appendChild(crear('li', 'herr herr--ia', h)); });
    (item.herramientas.otras || []).slice(0, 1).forEach(function (h) { herr.appendChild(crear('li', 'herr', h)); });
    info.appendChild(herr);
    vidrio.appendChild(info);
    vidrio.appendChild(crear('span', 'tarjeta-brillo'));
    vidrio.appendChild(crear('span', 'tarjeta-neon'));
    a.appendChild(vidrio);
    return a;
  }

  function pintarTextos(a, item) {
    const tx = textoDe(item);
    a.querySelector('.tarjeta-tipo').textContent = tipoDe(item);
    a.querySelector('.tarjeta-etiqueta').textContent = etiquetaDe(item);
    a.querySelector('.tarjeta-titulo').textContent = tx.titulo;
    a.querySelector('.tarjeta-resumen').textContent = tx.resumen;
    a.setAttribute('aria-label', tx.titulo + ' (' + tipoDe(item) + ', ' + etiquetaDe(item) + '). ' + plano(t('tarjeta-ver')));
  }

  // Retardo escalonado (0 / 300 / 600 ms) del bucle de cada Website y cada App, para que no se muevan
  // todas en sincronía mecánica (css/grid.css usa var(--retardo) como animation-delay).
  const contadorTipo = { web: 0, app: 0 };
  const tarjetas = datos.map(function (item) {
    const a = crearTarjeta(item);
    if (item.tipo in contadorTipo) {
      a.style.setProperty('--retardo', ((contadorTipo[item.tipo]++ % 3) * 300) + 'ms');
    }
    pintarTextos(a, item);
    grid.appendChild(a);
    return a;
  });

  function visibles() { return tarjetas.filter(function (a) { return !a.hidden; }); }

  /* ── Mosaico (js/mosaico.js) ── */
  const mosaico = window.Mosaico || null;
  let ultimoMosaico = null;
  function formaDe(a) {
    const it = itemPorId[a.getAttribute('data-id')] || {};
    return { forma: it.forma || 'cuadrada', destacada: !!it.destacada };
  }
  function acomodar(ancho) {
    if (!mosaico) return null;
    ultimoMosaico = mosaico.aplicar(grid, tarjetas, formaDe, { reducido: reducido, ancho: ancho });
    // Las capturas largas recorren la pantalla del marco: se recalcula si la tarjeta pasó de 1 a 2 columnas.
    tarjetas.forEach(function (a) {
      if (a.getAttribute('data-tipo') !== 'web') return;
      const cap = a.querySelector('.captura-larga');
      if (cap) ajustarCaptura(cap, itemPorId[a.getAttribute('data-id')], a.getAttribute('data-ancho') === '2' ? 2 : 1);
    });
    document.dispatchEvent(new CustomEvent('mosaico-listo', { detail: { cols: ultimoMosaico.cols, simple: !!ultimoMosaico.simple } }));
    return ultimoMosaico;
  }
  // Reacomoda cuando cambia el ancho del grid (una lectura por cambio; el ResizeObserver avisa solo del ancho).
  (function vigilarAncho() {
    let anchoPrevio = 0, marco = 0;
    function reacomodar() {
      marco = 0;
      const w = grid.getBoundingClientRect().width;
      if (Math.abs(w - anchoPrevio) < 1) return;
      anchoPrevio = w;
      acomodar(w);
    }
    function pedir() { if (!marco) marco = requestAnimationFrame(reacomodar); }
    if (typeof window.ResizeObserver === 'function') new window.ResizeObserver(pedir).observe(grid);
    else window.addEventListener('resize', pedir);
    anchoPrevio = grid.getBoundingClientRect().width;
  })();
  acomodar();
  function pintarEstado() {
    if (!estado) return;
    estado.textContent = plano(t('trab-estado')).replace('{n}', String(visibles().length)).replace('{t}', String(tarjetas.length));
  }
  function pintarIdioma() {
    tarjetas.forEach(function (a, i) { pintarTextos(a, datos[i]); });
    if (grupoFiltros) grupoFiltros.setAttribute('aria-label', plano(t('trab-filtros-aria')));
    pintarEstado();
  }

  /* ── Filtros con FLIP ──
     Con el mosaico las tarjetas cambian de posición Y de tamaño. Las que solo se mueven: translate (FLIP).
     Las que cambian de tamaño no se escalan (el contenido se deformaría): translate + fundido corto
     (la tarjeta aparece ya con su tamaño final mientras viaja desde donde estaba). Las que entran:
     fundido + escala 0.96, salvo si aún no hicieron su entrada al hacer scroll (la hace js/mosaico-movimiento.js). */
  function aplicar(filtro) {
    const tipo = FILTRO_TIPO[filtro];
    const antes = new Map();
    visibles().forEach(function (a) {
      antes.set(a, a.getBoundingClientRect());
      // Una entrada a medias no debe pelearse con el FLIP: se termina antes de medir.
      if (typeof a.getAnimations === 'function') a.getAnimations().forEach(function (an) { if (an.finish) an.finish(); });
    });
    tarjetas.forEach(function (a) {
      a.classList.remove('tarjeta--saliendo');
      a.hidden = !!tipo && a.getAttribute('data-tipo') !== tipo;
    });
    acomodar();            // escribe grid-column / grid-row / escalón (y avisa al parallax con 'mosaico-listo')
    pintarEstado();
    document.dispatchEvent(new CustomEvent('trabajos-filtrados')); // js/videos.js pausa y descarga los clips de las ocultas
    if (reducido) return;
    visibles().forEach(function (a) {
      if (typeof a.animate !== 'function') return;
      if (a.hasAttribute('data-entrada')) return; // todavía no entró en pantalla (invisible): su entrada escalonada la anima
      const r0 = antes.get(a);
      if (!r0) {
        a.animate([{ opacity: 0, transform: 'scale(0.96)' }, { opacity: 1, transform: 'none' }],
          { duration: 320, easing: 'ease-out' });
        return;
      }
      const r1 = a.getBoundingClientRect();
      const dx = r0.left - r1.left, dy = r0.top - r1.top;
      const cambioTamano = Math.abs(r0.width - r1.width) > 2 || Math.abs(r0.height - r1.height) > 2;
      if (cambioTamano) {
        a.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px)', opacity: 0.2 }, { transform: 'none', opacity: 1 }],
          { duration: 460, easing: 'cubic-bezier(.43,.195,.02,1)' });
        return;
      }
      if (!dx && !dy) return;
      a.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }, { transform: 'none' }],
        { duration: 420, easing: 'cubic-bezier(.43,.195,.02,1)' });
    });
  }

  function filtrar(filtro) {
    if (!(filtro in FILTRO_TIPO)) filtro = 'todo';
    filtroActual = filtro;
    filtros.forEach(function (b) {
      const activo = b.getAttribute('data-filtro') === filtro;
      b.setAttribute('aria-pressed', activo ? 'true' : 'false');
      b.classList.toggle('activo', activo);
    });
    clearTimeout(temporizador);
    const tipo = FILTRO_TIPO[filtro];
    const salen = visibles().filter(function (a) { return !!tipo && a.getAttribute('data-tipo') !== tipo; });
    if (reducido || !salen.length) { aplicar(filtro); return; }
    // Fase 1: las que salen se desvanecen (opacity, CSS); fase 2: cambio de diseño + FLIP.
    salen.forEach(function (a) { a.classList.add('tarjeta--saliendo'); });
    temporizador = setTimeout(function () { aplicar(filtroActual); }, 180);
  }

  filtros.forEach(function (b) {
    b.addEventListener('click', function () { filtrar(b.getAttribute('data-filtro')); });
  });
  document.addEventListener('idioma-cambio', pintarIdioma);
  pintarIdioma();

  window.GridTrabajos = {
    filtrar: filtrar,
    filtroActual: function () { return filtroActual; },
    tarjeta: function (id) { return tarjetas.filter(function (a) { return a.getAttribute('data-id') === id; })[0] || null; },
    item: function (id) { return datos.filter(function (d) { return d.id === id; })[0] || null; },
    tarjetas: function () { return tarjetas.slice(); },
    mosaico: function () { return ultimoMosaico; }
  };
  document.dispatchEvent(new CustomEvent('trabajos-listos'));
})();
