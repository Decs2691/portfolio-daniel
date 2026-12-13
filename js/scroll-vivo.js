/* Movimiento ligado al scroll, sin librerías. Un único listener pasivo + requestAnimationFrame; en cada cuadro
   primero se LEE (getBoundingClientRect de lo visible) y luego se ESCRIBE (transform / clip-path / variables).
   Un IntersectionObserver decide qué está en pantalla: lo que no se ve no cuesta nada.
   - Fondo vivo (css/base.css): --sp (avance 0→1 de la página) y --so (vaivén) SOLO en las capas .fondo-vivo
     despiertas. Cada capa se duerme (.fv-dormido) cuando su zona no está en pantalla.
   - Cinta (escritorio y móvil): tramo fijado con sticky (100vh en escritorio, 100svh en móvil por la barra de URL de iOS);
     la frase cruza la pantalla de derecha a izquierda (translate3d).
   - Foto de About: se abre desde un círculo pequeño (clip-path) con zoom lento de la imagen y parallax ±24 px.
   - Logos de Casos: parallax ±14 px.
   - Bio de About: las palabras pasan de tenues a plenas según avanza la lectura (una variable --lp en el bloque).
   - Botones magnéticos (puntero fino) y correo de Contacto que entra letra a letra.
   Respaldo: sin JS todo queda quieto y visible; con prefers-reduced-motion solo se duermen/despiertan las capas
   (luces quietas) y no se divide ni se mueve nada. En móvil (< 961 px) todo es igual salvo los botones magnéticos
   (solo puntero fino); el efecto de cada elemento usa solo transform / translate / clip-path. */
(function () {
  const raiz = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finoMq = window.matchMedia('(pointer: fine) and (hover: hover)');
  const global = document.getElementById('fondo-vivo');
  const trabajos = document.getElementById('trabajos');
  const capaTrab = trabajos && trabajos.querySelector('.fondo-vivo');
  const capas = [global, capaTrab].filter(Boolean);
  const cinta = document.querySelector('.cinta');
  const cintaTxt = cinta && cinta.querySelector('.cinta-texto');
  const foto = document.querySelector('.profile-photo');
  const logos = Array.from(document.querySelectorAll('.caso-logo'));
  const bio = document.querySelector('.about-bio');
  const visibles = new Set();
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  let pendiente = false;
  let anchoCinta = 0;
  let recorrido = 1;   // alto de la cinta menos el de su tramo fijado: lo que dura el cruce (en px de scroll)

  /* ── Bio: cada palabra en <span class="pw" style="--i:n"> sin tocar <strong> ni el texto (vale tras setLang) ── */
  function partirBio() {
    if (!bio || reduce) return;
    let i = 0;
    bio.querySelectorAll('p').forEach(p => {
      const nodos = [];
      const w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
      while (w.nextNode()) nodos.push(w.currentNode);
      nodos.forEach(n => {
        if (n.parentNode.classList && n.parentNode.classList.contains('pw')) { n.parentNode.style.setProperty('--i', i++); return; }
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(t => {
          if (!t) return;
          if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(t)); return; }
          const s = document.createElement('span');
          s.className = 'pw';
          s.style.setProperty('--i', i++);
          s.textContent = t;
          frag.appendChild(s);
        });
        n.parentNode.replaceChild(frag, n);
      });
    });
    bio.style.setProperty('--n', i);
    bio.classList.add('palabras-vivas');
  }

  /* ── Correo de Contacto: letras que suben una a una al entrar ── */
  function partirCorreo() {
    const t = document.querySelector('.contact-correo-txt');
    if (!t || reduce || t.dataset.partido) return;
    t.dataset.partido = '1';
    t.innerHTML = Array.from(t.textContent).map((c, i) => '<span class="ch" style="--i:' + i + '">' + c + '</span>').join('');
    const a = t.closest('.contact-correo');
    a.classList.add('correo-letras');
    new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { a.classList.add('letras-vistas'); o.disconnect(); } }), { rootMargin: '0px 0px -12% 0px' }).observe(a);
  }

  /* ── Botones magnéticos: se acercan un poco al puntero (propiedad translate, no pisa los hovers con transform) ── */
  function magneticos() {
    if (reduce || !finoMq.matches) return;
    document.querySelectorAll('#hero .pill-btn, .nav-cv, .cf-btn, .contact-correo .c-arr').forEach(b => {
      b.classList.add('magnetico');
      b.addEventListener('pointermove', e => {
        const r = b.getBoundingClientRect();
        b.style.translate = ((e.clientX - r.left - r.width / 2) * 0.28).toFixed(1) + 'px ' + ((e.clientY - r.top - r.height / 2) * 0.36).toFixed(1) + 'px';
      });
      b.addEventListener('pointerleave', () => { b.style.translate = ''; });
    });
  }

  function medirCinta() {
    if (!cinta) return;
    const activa = !reduce;
    cinta.classList.toggle('cinta--activa', activa);
    anchoCinta = activa ? cintaTxt.scrollWidth : 0;
    const pin = cinta.firstElementChild;
    recorrido = activa && pin ? Math.max(1, cinta.offsetHeight - pin.offsetHeight) : 1;
    if (!activa) cintaTxt.style.transform = '';
  }

  function pintar() {
    pendiente = false;
    const H = innerHeight;
    const W = innerWidth;
    /* lectura */
    const total = raiz.scrollHeight - H;
    const p = total > 0 ? clamp(scrollY / total, 0, 1) : 0;
    const rc = anchoCinta && visibles.has(cinta) ? cinta.getBoundingClientRect() : null;
    const rf = foto && visibles.has(foto) ? foto.getBoundingClientRect() : null;
    const rl = logos.filter(l => visibles.has(l)).map(l => [l, l.getBoundingClientRect()]);
    const rb = bio && visibles.has(bio) && bio.classList.contains('palabras-vivas') ? bio.getBoundingClientRect() : null;
    /* escritura */
    const sp = p.toFixed(4);
    const so = Math.sin(p * Math.PI * 6).toFixed(4);
    for (const c of capas) {
      if (c.classList.contains('fv-dormido')) continue;
      c.style.setProperty('--sp', sp);
      c.style.setProperty('--so', so);
    }
    if (rc) {
      const q = clamp(-rc.top / recorrido, 0, 1);
      const x0 = W * 0.6;
      const x1 = W * 0.4 - anchoCinta;
      cintaTxt.style.transform = 'translate3d(' + (x0 + (x1 - x0) * q).toFixed(1) + 'px,0,0)';
    }
    if (rf) {
      const q = clamp((H - rf.top) / (H * 0.55), 0, 1);
      const e = 1 - Math.pow(1 - q, 3);
      foto.style.clipPath = 'circle(' + (14 + 36 * e).toFixed(2) + '% at 50% 50%)';
      foto.style.setProperty('--zoom', (1.28 - 0.28 * e).toFixed(4));
      const c = (rf.top + rf.height / 2 - H / 2) / (H / 2 + rf.height / 2);
      foto.style.translate = '0 ' + (clamp(c, -1, 1) * 24).toFixed(1) + 'px';
    }
    for (const [l, r] of rl) {
      const c = (r.top + r.height / 2 - H / 2) / (H / 2);
      l.style.translate = '0 ' + (clamp(c, -1.2, 1.2) * 14).toFixed(1) + 'px';
    }
    if (rb) {
      bio.style.setProperty('--lp', clamp((H * 0.82 - rb.top) / (rb.height + H * 0.3), 0, 1).toFixed(4));
    }
  }
  function pedir() {
    if (reduce || pendiente || document.hidden) return;
    pendiente = true;
    requestAnimationFrame(pintar);
  }

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entradas => {
      entradas.forEach(e => { if (e.isIntersecting) visibles.add(e.target); else visibles.delete(e.target); });
      if (capaTrab) capaTrab.classList.toggle('fv-dormido', !visibles.has(trabajos));
      if (global) global.classList.toggle('fv-dormido', ![...visibles].some(el => el.matches('.sec--oscura:not(#trabajos), .cinta, .social-bar, footer')));
      pedir();
    }, { threshold: 0 });
    document.querySelectorAll('#trabajos, .sec--oscura, .social-bar, footer').forEach(el => io.observe(el));
    [cinta, foto, bio].concat(logos).forEach(el => el && io.observe(el));
  }

  if (!reduce) {
    partirBio();
    partirCorreo();
    magneticos();
    medirCinta();
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => { medirCinta(); pedir(); });
    document.addEventListener('idioma-cambio', () => { partirBio(); medirCinta(); pedir(); });
    let espera;
    addEventListener('resize', () => { clearTimeout(espera); espera = setTimeout(() => { medirCinta(); partirCorreo(); pedir(); }, 150); }, { passive: true });
  }
  addEventListener('scroll', pedir, { passive: true });
  document.addEventListener('visibilitychange', pedir);
  pedir();
})();
