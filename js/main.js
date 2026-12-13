// Fuerza scroll al top siempre que carga la página
if (history.scrollRestoration) history.scrollRestoration = 'manual';
window.scrollTo(0, 0);

const prefiereMenosMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const punteroFino = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ── Clock ── */
function updateClock() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2,'0');
  const m = String(now.getMinutes()).padStart(2,'0');
  document.getElementById('navTime').textContent = `KISSIMMEE, ${h}:${m} EST`;
}
updateClock();
setInterval(updateClock, 60000);

/* Paquete A: sin rastro del ratón (ruido y trabajo extra por mousemove); se conserva el punto/aro. */

/* ── Custom cursor (solo puntero fino; se mueve con transform, no con left/top) ── */
const dot  = document.getElementById('cur-dot');
const ring = document.getElementById('cur-ring');
let mx = 0, my = 0, rx = 0, ry = 0, ringScale = 1, ringScaleObj = 1;
if (punteroFino) {
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
  /* El punto y el aro no se ven hasta el primer movimiento (antes quedaban en la esquina 0,0) */
  document.addEventListener('mousemove', () => document.body.classList.add('cur-activo'), { passive: true, once: true });
  (function animCur() {
    rx += (mx - rx) * 0.1;
    ry += (my - ry) * 0.1;
    ringScale += (ringScaleObj - ringScale) * 0.15;
    dot.style.transform  = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) scale(${ringScale.toFixed(3)})`;
    requestAnimationFrame(animCur);
  })();
  document.querySelectorAll('a,button,.proj-circle,.milestone-circle,.sk-pill').forEach(el => {
    el.addEventListener('mouseenter', () => { ringScaleObj = 1.6; document.body.classList.add('on-link'); });
    el.addEventListener('mouseleave', () => { ringScaleObj = 1; document.body.classList.remove('on-link'); });
  });
}

/* ── Nav sin IntersectionObserver: siempre sólida ── */
if (!('IntersectionObserver' in window)) { const n = document.querySelector('nav'); if (n) n.classList.add('nav--solida'); }

/* Sección "de arriba" en una banda: con el Hero fijado (sticky) varias secciones se solapan en pantalla, y la que
   se ve es la ÚLTIMA en el orden del documento (pinta encima). Se guarda el conjunto de las que cruzan la banda. */
function seccionArriba(conjunto) {
  let ultima = null;
  conjunto.forEach(el => { if (!ultima || (ultima.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING)) ultima = el; });
  return ultima;
}

/* ── Tono de la nav (Paquete A): toma el color de la sección que pasa por debajo (franja superior);
   sobre el Hero, transparente ── */
(function () {
  const nav = document.querySelector('nav');
  if (!nav || !('IntersectionObserver' in window)) return;
  const enBanda = new Set();
  const io = new IntersectionObserver(entradas => {
    entradas.forEach(e => { if (e.isIntersecting) enBanda.add(e.target); else enBanda.delete(e.target); });
    const s = seccionArriba(enBanda);
    if (!s) return;
    const oscura = !s.classList.contains('sec') || s.classList.contains('sec--oscura');
    nav.classList.toggle('nav--oscura', oscura);
    nav.classList.toggle('nav--solida', s.id !== 'hero');
  }, { rootMargin: '0px 0px -94% 0px', threshold: 0 });
  document.querySelectorAll('#hero, .sec, .social-bar, footer').forEach(s => io.observe(s));
})();

/* ── Rendimiento (hito 6): sin trabajo gráfico de más fuera de pantalla ──
   - Los blobs de #gradient-bg y el grano (body::after) solo se ven tras las secciones claras: el Hero y
     Trabajos son negros y opacos. Mientras ninguna sección clara esté en pantalla, <html> lleva
     .fondo-pausado y css/base.css pausa esas animaciones (animation-play-state, sin repintado).
   - Los resplandores del Hero se pausan cuando el Hero sale de pantalla (#hero.hero-fuera) y, vía CSS,
     mientras corre la escena 3D (#hero.hero--3d). Todo esto solo conmuta clases: ni layout ni JS por cuadro. */
(function () {
  if (!('IntersectionObserver' in window)) return;
  const raiz = document.documentElement;
  const hero = document.getElementById('hero');
  if (hero) {
    new IntersectionObserver(([e]) => hero.classList.toggle('hero-fuera', !e.isIntersecting), { threshold: 0 }).observe(hero);
  }
  const claras = document.querySelectorAll('.sec:not(.sec--oscura), .social-bar, footer');
  if (!claras.length) return;
  const visibles = new Set();
  const io = new IntersectionObserver(entradas => {
    entradas.forEach(e => { if (e.isIntersecting) visibles.add(e.target); else visibles.delete(e.target); });
    raiz.classList.toggle('fondo-pausado', visibles.size === 0);
  }, { threshold: 0 });
  claras.forEach(el => io.observe(el));
})();

/* ── Riel lateral (Paquete A): número de la sección bajo el centro de la pantalla y línea de avance ──
   Solo escritorio (>= 1024 px, el CSS lo oculta en móvil). Un IntersectionObserver por sección conmuta clases;
   la línea se escala con transform en un rAF por evento de scroll (pasivo). Sin layout por cuadro. */
(function () {
  const riel = document.getElementById('riel');
  if (!riel || !('IntersectionObserver' in window) || !window.matchMedia('(min-width: 1024px)').matches) return;
  const num = riel.querySelector('.riel-num');
  const avance = riel.querySelector('.riel-avance');
  const enCentro = new Set();
  let actual = num.textContent;
  const rodar = n => {
    if (n === actual) return;
    actual = n;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { num.textContent = n; return; }
    num.querySelectorAll('.rn-sale').forEach(v => v.remove());
    const viejo = num.firstElementChild || Object.assign(document.createElement('span'), { textContent: num.textContent });
    if (!viejo.parentNode) { num.textContent = ''; num.appendChild(viejo); }
    const nuevo = document.createElement('span');
    nuevo.textContent = n;
    nuevo.className = 'rn-entra';
    num.appendChild(nuevo);
    requestAnimationFrame(() => requestAnimationFrame(() => { viejo.className = 'rn-sale'; nuevo.className = ''; }));
    setTimeout(() => { if (viejo.parentNode && viejo.className === 'rn-sale') viejo.remove(); }, 900);
  };
  const io = new IntersectionObserver(entradas => {
    entradas.forEach(e => { if (e.isIntersecting) enCentro.add(e.target); else enCentro.delete(e.target); });
    const s = seccionArriba(enCentro);
    if (!s) return;
    riel.classList.toggle('riel--activo', s.id !== 'hero');
    riel.classList.toggle('riel--oscuro', !s.classList.contains('sec') || s.classList.contains('sec--oscura'));
    if (s.dataset && s.dataset.num) rodar(s.dataset.num);
  }, { rootMargin: '-50% 0px -50% 0px', threshold: 0 });
  document.querySelectorAll('#hero, .sec[data-num], .social-bar, footer').forEach(s => io.observe(s));
  let pendiente = false;
  const pintar = () => {
    pendiente = false;
    const total = document.documentElement.scrollHeight - innerHeight;
    avance.style.transform = 'scaleY(' + (total > 0 ? Math.min(1, scrollY / total) : 0).toFixed(4) + ')';
  };
  addEventListener('scroll', () => { if (!pendiente) { pendiente = true; requestAnimationFrame(pintar); } }, { passive: true });
  pintar();
})();

/* ── Casos de cliente (hito 5): nombre y viñetas visibles en cada tarjeta, desde los data-proj-* del logo ── */
function pintarCasos() {
  document.querySelectorAll('.caso').forEach(caso => {
    const fuente = caso.querySelector('[data-proj-name]');
    const lista = caso.querySelector('.caso-pts');
    if (!fuente || !lista) return;
    const attr = currentLang === 'es'
      ? (fuente.getAttribute('data-proj-pts-es') || fuente.getAttribute('data-proj-pts'))
      : fuente.getAttribute('data-proj-pts');
    let pts = [];
    try { pts = JSON.parse(attr); } catch (e) { pts = []; }
    lista.innerHTML = pts.map(p => `<li>${p}</li>`).join('');
  });
}
pintarCasos();
document.addEventListener('idioma-cambio', pintarCasos);

/* ── Project tooltip (hover sobre el logo de cada caso; solo puntero fino, en táctil ya se ven las viñetas) ── */
const projTooltip = document.getElementById('proj-tooltip');
const ptName = projTooltip && projTooltip.querySelector('.pt-name');
const ptList = projTooltip && projTooltip.querySelector('.pt-list');
let tooltipRAF;

if (projTooltip && punteroFino) document.querySelectorAll('.proj-circle[data-proj-name]').forEach(circle => {
  circle.addEventListener('mouseenter', () => {
    const name = circle.getAttribute('data-proj-name');
    const ptsAttr = currentLang === 'es'
      ? (circle.getAttribute('data-proj-pts-es') || circle.getAttribute('data-proj-pts'))
      : circle.getAttribute('data-proj-pts');
    const pts = JSON.parse(ptsAttr);
    ptName.innerHTML = name;
    ptList.innerHTML = pts.map(p => `<li>${p}</li>`).join('');
    projTooltip.classList.add('visible');
  });

  circle.addEventListener('mousemove', e => {
    cancelAnimationFrame(tooltipRAF);
    tooltipRAF = requestAnimationFrame(() => {
      const tw = projTooltip.offsetWidth;
      const th = projTooltip.offsetHeight;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const offset = 20;
      let x = e.clientX + offset;
      let y = e.clientY - th / 2;
      // Flip left if too close to right edge
      if (x + tw > vw - 16) x = e.clientX - tw - offset;
      // Clamp vertically
      if (y < 16) y = 16;
      if (y + th > vh - 16) y = vh - th - 16;
      projTooltip.style.left = x + 'px';
      projTooltip.style.top  = y + 'px';
    });
  });

  circle.addEventListener('mouseleave', () => {
    projTooltip.classList.remove('visible');
  });
});

/* ── Contact form handler ── */
function handleForm(e) {
  e.preventDefault();
  const form = e.target;
  const data = new FormData(form);
  const aviso = document.getElementById('cf-error');
  if (aviso) aviso.style.display = 'none';
  fetch('https://formspree.io/f/mbdwegvg', {
    method: 'POST',
    body: data,
    headers: { 'Accept': 'application/json' }
  }).then(function(res) {
    if (res.ok) {
      document.getElementById('cf-success').style.display = 'block';
      form.reset();
    } else if (aviso) {
      aviso.style.display = 'block';
    }
  }).catch(function() {
    if (aviso) aviso.style.display = 'block';
  });
}

/* ── Hero entrance: ahora es CSS puro en css/hero.css (no espera a GSAP) ── */

/* Reveals y contadores con GSAP: js/scroll-anim.js (carga después de GSAP; lo local nunca espera al CDN) */
