/* Reveals editoriales (Paquete A). No depende de GSAP: un solo IntersectionObserver + transiciones CSS.
   - Titulares de sección (.sec h2): cada línea (separada por <br>) se envuelve en
     <span class="linea"><span>…</span></span> y sube desde una máscara (translateY → 0, css/base.css).
   - Párrafos clave sin marcado interno (.trab-intro, .contact-desc): se miden las líneas reales tras cargar
     las fuentes y se envuelven igual; se vuelven a medir si cambia el ancho.
   - .g-up: fundido quieto (opacity), sin desplazamiento.
   setLang() reemplaza el innerHTML: al recibir 'idioma-cambio' se vuelve a envolver sin animar lo ya visto.
   Con prefers-reduced-motion no se envuelve ni se oculta nada (todo visible); sin JS, todo visible. */
(function () {
  const raiz = document.documentElement;
  const gUp = document.querySelectorAll('.g-up, .g-fade');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    gUp.forEach(el => el.classList.add('visto'));
    return;
  }
  const titulos = Array.from(document.querySelectorAll('.sec h2'));
  const parrafos = Array.from(document.querySelectorAll('.trab-intro, .contact-desc'));
  const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const linea = (html, i) => '<span class="linea" style="--i:' + i + '"><span>' + html + '</span></span>';

  function envolverTitulo(h) {
    h.innerHTML = h.innerHTML.split(/<br\s*\/?>/i).map((p, i) => linea(p.trim(), i)).join('');
    h.classList.add('lineas-hechas', 'lineas-animables');
  }
  function envolverParrafo(p) {
    if (!p.dataset.texto) p.dataset.texto = p.textContent.trim();
    const palabras = p.dataset.texto.split(/\s+/);
    p.classList.remove('lineas-hechas'); /* sin flex mientras se mide: las palabras fluyen en líneas reales */
    p.innerHTML = palabras.map(w => '<span class="lp">' + esc(w) + '</span>').join(' ');
    const grupos = [];
    let arriba = null;
    p.querySelectorAll('.lp').forEach(s => {
      const y = s.offsetTop;
      if (y !== arriba) { grupos.push([]); arriba = y; }
      grupos[grupos.length - 1].push(s.textContent);
    });
    p.innerHTML = grupos.map((g, i) => linea(esc(g.join(' ')), i)).join('');
    p.classList.add('lineas-hechas', 'lineas-animables');
    p.dataset.ancho = p.clientWidth;
  }

  const io = new IntersectionObserver(entradas => {
    entradas.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('visto');
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0 });

  titulos.forEach(h => { envolverTitulo(h); io.observe(h); });
  gUp.forEach(el => io.observe(el));

  const enPantalla = el => { const r = el.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; };
  function prepararParrafos() {
    parrafos.forEach(p => {
      /* Ya visible al medir: se marca visto sin animar (nada desaparece y reaparece). */
      if (!p.classList.contains('visto') && enPantalla(p)) p.classList.add('visto', 'sin-transicion');
      envolverParrafo(p);
      if (!p.classList.contains('visto')) io.observe(p);
    });
  }
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(prepararParrafos);

  document.addEventListener('idioma-cambio', () => {
    titulos.forEach(envolverTitulo);
    parrafos.forEach(p => { delete p.dataset.texto; envolverParrafo(p); });
  });

  let espera;
  addEventListener('resize', () => {
    clearTimeout(espera);
    espera = setTimeout(() => {
      parrafos.forEach(p => { if (p.classList.contains('lineas-hechas') && String(p.clientWidth) !== p.dataset.ancho) envolverParrafo(p); });
    }, 250);
  }, { passive: true });
})();
