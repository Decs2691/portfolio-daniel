#!/usr/bin/env node
/* Fondo vivo y movimiento al scroll (tras el feedback "faltan animaciones / muchos colores").
   Comprobaciones estáticas, sin servidores. Uso: node tools/check_fondo_vivo.js (sale con 1 si algo falla) */
'use strict';
const fs = require('fs');
const path = require('path');
const R = path.join(__dirname, '..');
const leer = (f) => fs.readFileSync(path.join(R, f), 'utf8');
const sinCom = (t) => t.replace(/\/\*[\s\S]*?\*\//g, '');
const html = leer('index.html');
const base = sinCom(leer('css/base.css'));
const mov = sinCom(leer('css/movimiento.css'));
const fallos = [];
const ok = (c, m) => { if (!c) fallos.push(m); };

// 1. Capa fija presente: una global detrás del mundo oscuro y la copia recortada de Trabajos; decorativas
ok(/<div class="fondo-vivo" id="fondo-vivo" aria-hidden="true">/.test(html), 'falta la capa fija global #fondo-vivo (aria-hidden)');
const trab = html.match(/<section[^>]*id="trabajos"[\s\S]*?<\/section>/);
ok(trab && /<div class="fondo-vivo fondo-vivo--trab" aria-hidden="true">/.test(trab[0]), 'falta la copia del fondo vivo dentro de Trabajos');
for (const capa of html.match(/<div class="fondo-vivo[^"]*"[^>]*>[\s\S]*?<\/div>/g) || []) {
  ok((capa.match(/class="fv-luz /g) || []).length <= 3, 'cada capa del fondo vivo admite como máximo 3 luces');
}
const regla = base.match(/\.fondo-vivo \{([^}]*)\}/);
ok(regla && /position: fixed/.test(regla[1]) && /inset: 0/.test(regla[1]) && /z-index: -1/.test(regla[1]) && /pointer-events: none/.test(regla[1]),
  '.fondo-vivo debe ser position: fixed; inset: 0; z-index: -1; pointer-events: none');
ok(/clip-path: inset\(/.test(sinCom(leer('css/grid.css'))), 'Trabajos debe recortar su copia del fondo con clip-path');

// 2. Rendimiento: solo transform/translate, sin filter ni blur; will-change solo despierta; grano estático
const fv = (base.match(/\.f(?:ondo-vivo|v-)[^{]*\{[^}]*\}/g) || []).join('\n');
ok(!/filter|backdrop/.test(fv.replace(/url\("data:[^"]*"\)/g, '')), 'el fondo vivo no debe usar filter/blur (el grano SVG es estático)');
ok(/\.fondo-vivo:not\(\.fv-dormido\) \.fv-luz \{ will-change: transform; \}/.test(base), 'will-change solo con la capa despierta');
ok(/\.fv-dormido \.fv-luz \{ animation-play-state: paused; \}/.test(base) && /\.fondo-vivo\.fv-dormido \{ visibility: hidden; \}/.test(base), 'la capa dormida debe ocultarse y pausar');
const kf = base.match(/@keyframes fvDeriva \{([^}]*\}[^}]*)\}/);
ok(kf && !/opacity|left|top|width|height|background/.test(kf[1]), 'la deriva solo puede mover (translate)');
const grano = base.match(/\.fondo-vivo::after \{([^}]*)\}/);
ok(grano && !/animation|transition/.test(grano[1]), 'el grano debe ser estático');

// 3. Reduced-motion lo congela; sin JS queda quieto (var(--sp, 0))
ok(/prefers-reduced-motion[\s\S]*\.fv-luz \{ animation: none !important;[^}]*transform: translate3d\(var\(--fv-x\), var\(--fv-y\), 0\) !important/.test(mov), 'reduced-motion no congela el fondo vivo');
ok(/var\(--sp, 0\)/.test(base) && /var\(--so, 0\)/.test(base), 'sin JS las luces deben quedar quietas (var(--sp, 0))');

// 4. JS: un único listener pasivo + rAF, pausa con pestaña oculta, IntersectionObserver para dormir capas
const js = leer('js/scroll-vivo.js');
ok((js.match(/addEventListener\('scroll'/g) || []).length === 1 && /\{ passive: true \}/.test(js), 'scroll-vivo.js: un único listener de scroll pasivo');
ok(/requestAnimationFrame/.test(js) && /document\.hidden/.test(js) && /IntersectionObserver/.test(js) && /prefers-reduced-motion/.test(js), 'scroll-vivo.js: rAF, pestaña oculta, IO y reduced-motion');
ok(!/style\.setProperty\('--sp'[^\n]*documentElement|raiz\.style/.test(js), '--sp se escribe en las capas, no en :root (sin recálculo de toda la página)');

// 5. Paleta: tokens.css conserva exactamente sus hex de marca (sin hex nuevos)
const hexTokens = [...new Set((sinCom(leer('css/tokens.css')).match(/#[0-9a-fA-F]{3,8}\b/g) || []).map((h) => h.toUpperCase()))].sort();
ok(hexTokens.join() === ['#0B6E69', '#141414', '#1F1F1F', '#3FD0C9', '#4A4641', '#5E5A55', '#BDB8B0', '#EDE9E3', '#F5F2ED', '#FFB38A', '#FFC9A8'].sort().join(),
  'tokens.css tiene hex distintos de los de marca: ' + hexTokens.join(' '));

if (fallos.length) { console.log('FALLO fondo vivo / movimiento:\n  - ' + fallos.join('\n  - ')); process.exit(1); }
console.log('OK: fondo vivo (capa fija + copia en Trabajos, <= 3 luces, solo transform, will-change al despertar, grano estático, reduced-motion congelado, 1 listener pasivo + rAF, sin hex nuevos)');
