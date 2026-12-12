#!/usr/bin/env node
/* Comprueba por código los bucles autónomos de las tarjetas (ajuste del grid). NO levanta servidores.
   Uso: node tools/check_movimiento.js
   - Websites: la captura larga tiene animation infinite alternate de 2–3 s (ida; la vuelta dura lo mismo).
   - Apps: las 4 capas (.marco-celular, .capa--grafica, .capa--tarjeta, .capa--boton) tienen cada una
     su animación infinite de 2–3 s.
   - Todas arrancan en animation-play-state: paused y solo corren con .en-vista (IntersectionObserver);
     will-change solo dentro de .en-vista (nunca permanente).
   - Los keyframes de bucle solo tocan transform / translate / opacity (nada de layout).
   - Reduced-motion (css/movimiento.css) quita animation, translate y will-change de capturas y capas.
   - js/grid.js reparte --retardo escalonado (0 / 300 / 600 ms); js/videos.js permite 6 clips. */
'use strict';
const fs = require('fs');
const path = require('path');
const R = path.join(__dirname, '..');
const leer = (f) => fs.readFileSync(path.join(R, f), 'utf8');
const errores = [];
const err = (m) => errores.push(m);

const css = leer('css/grid.css');
const mov = leer('css/movimiento.css');
const segundos = (txt) => { const m = /(\d+(?:\.\d+)?)s\b/.exec(txt); return m ? parseFloat(m[1]) : NaN; };
const bloque = (sel) => { const m = new RegExp('(?:^|\\n)' + sel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*\\{([^}]*)\\}').exec(css); return m ? m[1] : null; };
const enRango = (s) => s >= 2 && s <= 3;

// Websites
const web = bloque('.tarjeta--web .captura-larga');
if (!web) err('falta .tarjeta--web .captura-larga con animación de bucle');
else {
  if (!/animation:[^;]*infinite[^;]*alternate/.test(web)) err('la captura larga debe tener animation infinite alternate');
  const d = segundos(/animation:\s*capturaBucle\s+([\d.]+s)/.exec(web) ? RegExp.$1 : '');
  if (!enRango(d)) err('duración del bucle web fuera de 2–3 s (' + d + ')');
  if (!/animation-play-state:\s*paused/.test(web)) err('la captura larga debe arrancar en pausa');
}
if (!/\.tarjeta--web\.en-vista \.captura-larga\s*\{[^}]*animation-play-state:\s*running/.test(css)) err('falta .tarjeta--web.en-vista que reanuda la animación');

// Apps
const capas = { '.marco-celular': 'appCelular', '.capa--grafica': 'appGrafica', '.capa--tarjeta': 'appTarjeta', '.capa--boton': 'appBoton' };
const base = bloque('.tarjeta--app .capa-app');
if (!base || !/animation-iteration-count:\s*infinite/.test(base) || !/animation-play-state:\s*paused/.test(base)) err('.tarjeta--app .capa-app debe ser infinite y arrancar en pausa');
for (const [sel, nombre] of Object.entries(capas)) {
  const b = bloque('.tarjeta--app ' + sel);
  if (!b) { err('falta animación para ' + sel); continue; }
  if (!new RegExp('animation-name:\\s*' + nombre).test(b)) err(sel + ' debe usar @keyframes ' + nombre);
  const d = segundos((/animation-duration:\s*([\d.]+s)/.exec(b) || [])[1] || '');
  if (!enRango(d)) err(sel + ': duración fuera de 2–3 s (' + d + ')');
  if (!new RegExp('@keyframes ' + nombre + '\\b').test(css)) err('falta @keyframes ' + nombre);
}
if (!/\.tarjeta--app\.en-vista \.capa-app\s*\{[^}]*animation-play-state:\s*running/.test(css)) err('falta .tarjeta--app.en-vista que reanuda la animación');

// Solo composición en los keyframes de bucle
for (const k of ['capturaBucle', 'appCelular', 'appGrafica', 'appTarjeta', 'appBoton']) {
  const m = new RegExp('@keyframes ' + k + '\\s*\\{([\\s\\S]*?\\}\\s*)\\}').exec(css);
  if (!m) { err('falta @keyframes ' + k); continue; }
  const props = [...m[1].matchAll(/([a-z-]+)\s*:/g)].map((x) => x[1]);
  const mal = props.filter((p) => !['transform', 'translate', 'opacity'].includes(p));
  if (mal.length) err('@keyframes ' + k + ' anima propiedades de layout/paint: ' + mal.join(', '));
}

// will-change nunca permanente: solo aparece dentro de reglas con .en-vista
for (const m of css.matchAll(/([^{}]+)\{([^}]*will-change[^}]*)\}/g)) {
  if (!/\.en-vista/.test(m[1])) err('will-change permanente en: ' + m[1].trim().replace(/\s+/g, ' '));
}
// detalle abierto pausa los bucles
if (!/\.detalle-abierto \.tarjeta \.captura-larga[\s\S]*?animation-play-state:\s*paused/.test(css)) err('el detalle abierto debe pausar los bucles');

// Reduced-motion
const rm = /@media \(prefers-reduced-motion: reduce\) \{\s*\.tarjeta-vidrio, \.captura-larga, \.capa-app[^{]*\{([^}]*)\}/.exec(mov);
if (!rm || !/animation:\s*none\s*!important/.test(rm[1]) || !/translate:\s*none\s*!important/.test(rm[1])) err('css/movimiento.css debe quitar animation y translate de capturas y capas con reduced-motion');

// JS
const grid = leer('js/grid.js');
if (!/--retardo/.test(grid) || !/\* 300/.test(grid)) err('js/grid.js debe repartir --retardo escalonado (0/300/600 ms)');
const tm = leer('js/tarjetas-movimiento.js');
if (!/classList\.toggle\('en-vista'/.test(tm) || !/IntersectionObserver/.test(tm)) err('js/tarjetas-movimiento.js debe alternar .en-vista con IntersectionObserver');
if (!/const MAX_CLIPS = 6;/.test(leer('js/videos.js'))) err('js/videos.js: MAX_CLIPS debe ser 6');

if (errores.length) { console.log('FALLO: ' + errores.length + ' problema(s) en los bucles de las tarjetas:'); errores.forEach((e) => console.log('  - ' + e)); process.exit(1); }
console.log('OK: bucles de 2–3 s en 3 webs y 3 apps (4 capas), en pausa fuera de .en-vista, solo transform/translate, will-change solo con .en-vista, reduced-motion sin animación, 6 clips de video');
