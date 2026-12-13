#!/usr/bin/env node
/* Paquete A (estilo editorial): comprobaciones estáticas, sin servidores.
   Uso: node tools/check_paquete_a.js  (sale con 1 si algo falla) */
'use strict';
const fs = require('fs');
const path = require('path');
const R = path.join(__dirname, '..');
const leer = (f) => fs.readFileSync(path.join(R, f), 'utf8');
const html = leer('index.html');
const fallos = [];
const ok = (c, m) => { if (!c) fallos.push(m); };

// 1. Numeración 01–06 consecutiva: data-num de las secciones y .sec-num de las etiquetas, en el mismo orden
const nums = [...html.matchAll(/<section[^>]*\sdata-num="(\d\d)"/g)].map((m) => m[1]);
ok(nums.join() === '01,02,03,04,05,06', 'data-num de secciones no es 01..06: ' + nums.join());
const etiquetas = [...html.matchAll(/<span class="sec-num">(\d\d)<\/span>/g)].map((m) => m[1]);
ok(etiquetas.join() === '01,02,03,04,05,06', '.sec-num no es 01..06 consecutivo: ' + etiquetas.join());
const ids = [...html.matchAll(/<section[^>]*\sid="([^"]+)"[^>]*data-num/g)].map((m) => m[1]);
ok(ids.join() === 'trabajos,projects,about,experience,skills,contact', 'orden de secciones numeradas: ' + ids.join());

// 2. Un titular h2 por sección numerada y todos en Fraunces (regla común .sec h2)
const h2 = (html.match(/<h2 class="[^"]*(trab|projects|about|exp|skills|contact)-title/g) || []).length;
ok(h2 === 6, 'se esperaban 6 titulares h2 de sección, hay ' + h2);
const base = leer('css/base.css');
ok(/\.sec h2 \{[^}]*font-family: var\(--f-display\)/.test(base), '.sec h2 no usa var(--f-display)');

// 3. Secciones claras sin sombras ni backdrop-filter
for (const f of ['css/casos.css', 'css/about.css', 'css/experiencia.css', 'css/skills.css', 'css/contacto.css']) {
  const css = leer(f).replace(/\/\*[\s\S]*?\*\//g, '');
  ok(!/box-shadow|backdrop-filter/.test(css), f + ' usa box-shadow o backdrop-filter');
}
ok(!/vidrio-claro/.test(html), 'quedan clases vidrio-claro en el HTML');

// 4. Reduced-motion: reveals por línea desactivados y lineas.js no envuelve nada
const mov = leer('css/movimiento.css');
ok(/prefers-reduced-motion[\s\S]*\.linea > span \{ transform: none !important/.test(mov), 'movimiento.css no anula .linea > span con reduced-motion');
const lineas = leer('js/lineas.js');
ok(/prefers-reduced-motion: reduce\)'\)\.matches[^\n]*\n\s*gUp\.forEach\(el => el\.classList\.add\('visto'\)\);\n\s*return;/.test(lineas), 'lineas.js no sale antes de envolver con reduced-motion');
ok(/idioma-cambio/.test(lineas), 'lineas.js no vuelve a envolver tras setLang (idioma-cambio)');

// 5. movimiento.css sigue siendo el último stylesheet
const hojas = [...html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map((m) => m[1]);
ok(hojas[hojas.length - 1] === 'css/movimiento.css', 'movimiento.css no es el último stylesheet');

// 6. Cursor sin rastro; riel presente; 28 habilidades
ok(!/m-trail/.test(leer('js/main.js')), 'main.js aún crea el rastro del ratón');
ok(/id="riel"/.test(html) && /riel--activo/.test(leer('js/main.js')), 'falta el riel lateral');
ok((html.match(/class="sk-pill"/g) || []).length === 28, 'no están las 28 habilidades');

// 7. Paleta: ningún hex fuera de tokens.css
for (const f of fs.readdirSync(path.join(R, 'css'))) {
  if (f === 'tokens.css') continue;
  const css = leer('css/' + f).replace(/\/\*[\s\S]*?\*\//g, '');
  const m = css.match(/#[0-9a-fA-F]{3,8}\b/g);
  ok(!m, 'css/' + f + ' tiene colores hex sueltos: ' + (m || []).join(' '));
}

// 8. Fundidos entre secciones: el color alterna sin corte duro (franjas estáticas en css/base.css)
const sinCom = base.replace(/\/\*[\s\S]*?\*\//g, '');
const fund = sinCom.match(/--fundido: clamp\((\d+)px, [^,]+, (\d+)px\)/);
ok(fund && +fund[1] >= 320 && +fund[2] <= 520, '--fundido no es un clamp entre 320 y 520 px');
const previos = { projects: 'c-negro', about: 'c-crema', experience: 'c-crema-calida', skills: 'c-negro', contact: 'c-crema' };
for (const [id, col] of Object.entries(previos)) {
  ok(new RegExp('#' + id + ' \\{ --sec-previo: var\\(--' + col + '\\); \\}').test(sinCom), '#' + id + ' sin --sec-previo: var(--' + col + ')');
}
const franja = sinCom.match(/#projects::before, #about::before, #experience::before, #skills::before, #contact::before \{([^}]*)\}/);
ok(franja, 'faltan las franjas ::before de las 5 fronteras');
if (franja) {
  const f = franja[1];
  ok(/pointer-events: none/.test(f) && /position: absolute/.test(f), 'las franjas deben ser absolute y sin eventos');
  ok((f.match(/color-mix\(in oklab/g) || []).length >= 9, 'la franja necesita >= 9 paradas color-mix (sin banding)');
  ok(/top: calc\(var\(--fundido\) \/ -2\)/.test(f) && /height: var\(--fundido\)/.test(f), 'la franja debe ir centrada en la frontera');
  ok(!/transition|animation|will-change/.test(f), 'las franjas deben ser estáticas');
}
ok(/#trabajos, #projects, #about, #experience, #skills \{\s*padding-bottom: max\(var\(--sec-pad\), calc\(var\(--fundido\) \/ 2 \+ 2\.5rem\)\)/.test(sinCom), 'el relleno inferior no deja la franja libre de texto');
ok(/#projects, #about, #experience, #skills, #contact \{\s*padding-top: max\(var\(--sec-pad\), calc\(var\(--fundido\) \/ 2 \+ 2\.5rem\)\)/.test(sinCom), 'el relleno superior no deja la franja libre de texto');
ok(/nav::before \{[^}]*transition:[^;]*background-color var\(--dur-m\)/.test(sinCom), 'el fondo de la nav debe cambiar con transición (>= 400 ms)');
ok(/\.riel \{[^}]*transition:[^;]*color var\(--dur-m\)/.test(sinCom), 'el riel debe cambiar de color con transición');

if (fallos.length) { console.log('FALLO Paquete A:\n  - ' + fallos.join('\n  - ')); process.exit(1); }
console.log('OK: Paquete A (numeración 01–06, 6 titulares Fraunces, secciones claras sin sombra/blur, reduced-motion sin reveals, movimiento.css último, sin rastro, riel, 28 habilidades, sin hex fuera de tokens, fundidos entre secciones)');
