#!/usr/bin/env node
/* Comprueba por código el mosaico dinámico del grid de trabajos. NO levanta servidores.
   Uso: node tools/check_mosaico.js
   - Datos: cada ítem tiene una forma válida para su tipo; a lo sumo una web destacada.
   - Layout (js/mosaico.js, función pura): para las 12 tarjetas y para los filtros Video (6), Web (3) y Apps (3),
     en anchos de 480 a 1400 px: sin solapes ni huecos (cada celda del grid cubierta exactamente una vez),
     todas las columnas terminan en la misma fila (diferencia 0 <= 1) y ninguna tarjeta se estira/encoge más del 35 %.
   - CSS: el mosaico (filas pequeñas + grid-row/column puestos por JS), el escalón y el parallax por `translate`,
     la entrada escalonada, el hover (elevación, spotlight, vecinas) y reduced-motion que lo desactiva todo.
   - JS: un solo requestAnimationFrame, listener de scroll pasivo solo mientras la sección está a la vista,
     nada se registra con prefers-reduced-motion, sin backdrop-filter en las tarjetas.
   Sale con código 1 si algo falla. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const R = path.join(__dirname, '..');
const leer = (f) => fs.readFileSync(path.join(R, f), 'utf8');
const errores = [];
const err = (m) => errores.push(m);

const M = require(path.join(R, 'js/mosaico.js'));
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(leer('js/trabajos-datos.js'), ctx);
const datos = ctx.window.TRABAJOS;

// 1. Datos
const formasPorTipo = { video: ['alto', 'medio'], web: ['ancho'], app: ['cuadrada'] };
datos.forEach((d) => {
  if (!(formasPorTipo[d.tipo] || []).includes(d.forma)) err(`${d.id}: forma "${d.forma}" inválida para ${d.tipo}`);
});
if (datos.filter((d) => d.destacada).length !== 1) err('debe haber exactamente una web destacada (2 columnas en el mosaico completo)');

// 2. Layout sin huecos ni solapes y columnas equilibradas
const f = (d) => ({ forma: d.forma, destacada: !!d.destacada });
const conjuntos = {
  'todas (12)': datos.map(f),
  'video (6)': datos.filter((d) => d.tipo === 'video').map(f),
  'web (3)': datos.filter((d) => d.tipo === 'web').map(f),
  'apps (3)': datos.filter((d) => d.tipo === 'app').map(f)
};
let comprobados = 0, peorEstirar = 0, hayAncha = false;
for (let ancho = 480; ancho <= 1400; ancho += 20) {
  for (const [nombre, items] of Object.entries(conjuntos)) {
    const cols = M.columnasPara(ancho, items.length);
    if (cols < 2) continue;
    const r = M.calcular(items, { cols, ancho, hueco: ancho < 700 ? 16 : 24 });
    const nombreCaso = `${nombre} a ${ancho}px (${cols} col)`;
    if (r.pos.length !== items.length) { err(`${nombreCaso}: se colocaron ${r.pos.length} de ${items.length}`); continue; }
    const ocupacion = [];
    for (let c = 0; c < cols; c++) ocupacion.push(new Array(r.filas).fill(0));
    r.pos.forEach((p) => {
      if (p.w === 2 && items.length >= 9) hayAncha = true;
      for (let c = p.col; c < p.col + p.w; c++) for (let y = p.fila; y < p.fila + p.filas; y++) {
        if (y >= r.filas || c >= cols) { err(`${nombreCaso}: tarjeta fuera del grid`); return; }
        ocupacion[c][y]++;
      }
      peorEstirar = Math.max(peorEstirar, Math.abs(p.filas / p.base - 1));
      if (Math.abs(p.filas / p.base - 1) > 0.35) err(`${nombreCaso}: una tarjeta se estira/encoge ${(Math.abs(p.filas / p.base - 1) * 100).toFixed(0)} % (máx. 35 %)`);
    });
    const solapes = ocupacion.reduce((a, col) => a + col.filter((v) => v > 1).length, 0);
    const huecos = ocupacion.reduce((a, col) => a + col.filter((v) => v === 0).length, 0);
    if (solapes) err(`${nombreCaso}: ${solapes} celdas solapadas`);
    if (huecos) err(`${nombreCaso}: ${huecos} celdas vacías (huecos)`);
    if (Math.max(...r.altos) - Math.min(...r.altos) > 1) err(`${nombreCaso}: columnas desequilibradas (${r.altos.join(', ')})`);
    comprobados++;
  }
}
if (!hayAncha) err('en el mosaico completo de 4 columnas la web destacada debe ocupar 2 columnas');

// 3. CSS
const grid = leer('css/grid.css').replace(/\/\*[\s\S]*?\*\//g, ''); // sin comentarios
const mov = leer('css/movimiento.css');
const html = leer('index.html');
const regla = (css, sel) => { const m = new RegExp('(?:^|\\n)' + sel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*\\{([^}]*)\\}').exec(css); return m ? m[1] : null; };
const mosaico = regla(grid, '.trab-grid.trab-grid--mosaico');
if (!mosaico || !/grid-auto-rows:\s*var\(--fila/.test(mosaico) || !/repeat\(var\(--cols/.test(mosaico)) err('css/grid.css: falta .trab-grid.trab-grid--mosaico con grid-auto-rows: var(--fila) y --cols');
if (/grid-auto-flow:\s*dense/.test(grid)) err('css/grid.css: no debe usar grid-auto-flow: dense (rompería el orden de lectura = DOM)');
if (!/\.trab-grid\.entrada-activa \.tarjeta\[data-entrada\]\s*\{[^}]*opacity:\s*0/.test(grid)) err('css/grid.css: falta la regla de entrada escalonada (data-entrada oculta hasta entrar)');
if (!/\.tarjeta--hover \.tarjeta-vidrio[^{]*\{[^}]*scale\(1\.03\)/.test(grid)) err('css/grid.css: la tarjeta en hover debe elevarse (scale 1.03)');
if (!/\.tarjeta--vecina \.tarjeta-vidrio\s*\{[^}]*opacity/.test(grid) || !/\.tarjeta--vecina\s*\{[^}]*translate\(var\(--vx/.test(grid)) err('css/grid.css: faltan las reglas de vecinas (atenuar y apartar)');
const brillo = regla(grid, '.tarjeta-brillo');
if (!brillo || !/radial-gradient/.test(brillo) || !/translate:\s*var\(--mx/.test(brillo)) err('css/grid.css: .tarjeta-brillo debe ser un gradiente radial movido con translate: var(--mx) var(--my)');
if (/backdrop-filter/.test(grid)) err('css/grid.css: las tarjetas no deben usar backdrop-filter (decisión de rendimiento: mosaico + parallax + hover)');
for (const m of grid.matchAll(/transition:([^;}]*)/g)) if (/box-shadow|\ball\b|\bwidth\b|\bheight\b|\btop\b|\bleft\b/.test(m[1])) err('css/grid.css: transición de una propiedad que no es transform/opacity/translate: ' + m[1].trim());
const rm = /@media \(prefers-reduced-motion: reduce\) \{\s*\.tarjeta \{([^}]*)\}\s*\.tarjeta::after, \.tarjeta-brillo \{([^}]*)\}/.exec(mov);
if (!rm || !/translate:\s*none\s*!important/.test(rm[1]) || !/display:\s*none\s*!important/.test(rm[2])) err('css/movimiento.css: con reduced-motion debe quitar translate de .tarjeta y ocultar el spotlight/halo');
if (!/data-entrada\]\s*\{\s*opacity:\s*1\s*!important/.test(mov)) err('css/movimiento.css: con reduced-motion las tarjetas no deben quedar ocultas esperando la entrada');
const hojas = [...html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map((x) => x[1]);
if (hojas[hojas.length - 1] !== 'css/movimiento.css') err('css/movimiento.css debe seguir siendo el último stylesheet');

// 4. JS
const fx = leer('js/mosaico-movimiento.js');
if ((fx.match(/requestAnimationFrame\(/g) || []).length !== 1) err('js/mosaico-movimiento.js: debe haber un único requestAnimationFrame (pedirMarco)');
if (!/addEventListener\('scroll', alScroll, \{ passive: true \}\)/.test(fx) || !/removeEventListener\('scroll', alScroll\)/.test(fx)) err('js/mosaico-movimiento.js: listener de scroll pasivo que se quita al salir de pantalla');
if (!/IntersectionObserver/.test(fx) || !/rootMargin/.test(fx)) err('js/mosaico-movimiento.js: el parallax se activa/desactiva con un IntersectionObserver');
const iniReducido = fx.indexOf("prefers-reduced-motion: reduce");
if (iniReducido < 0 || iniReducido > fx.indexOf('function entrada')) err('js/mosaico-movimiento.js: la comprobación de reduced-motion debe ir antes de registrar nada');
if (/offsetHeight|offsetWidth|clientHeight|scrollTop/.test(fx)) err('js/mosaico-movimiento.js: nada de lecturas de layout fuera de getBoundingClientRect');
if (!/style\.translate/.test(fx) || /style\.transform/.test(fx)) err('js/mosaico-movimiento.js: el parallax usa la propiedad translate, no transform');
if (!/will-change|willChange/.test(fx)) err('js/mosaico-movimiento.js: will-change temporal esperado');
const mj = leer('js/mosaico.js');
if (/will-change|willChange/.test(mj)) err('js/mosaico.js no debe tocar will-change');
const gj = leer('js/grid.js');
if (!/window\.Mosaico/.test(gj) || !/mosaico-listo/.test(gj)) err('js/grid.js debe usar window.Mosaico y emitir mosaico-listo');
const orden = [...html.matchAll(/<script defer src="(js\/[^"]+)"/g)].map((x) => x[1]);
if (!(orden.indexOf('js/mosaico.js') >= 0 && orden.indexOf('js/mosaico.js') < orden.indexOf('js/grid.js') && orden.indexOf('js/grid.js') < orden.indexOf('js/mosaico-movimiento.js'))) err('index.html: el orden debe ser mosaico.js, grid.js, mosaico-movimiento.js');
if (fs.existsSync(path.join(R, 'js/tilt.js')) || /tilt\.js/.test(html)) err('js/tilt.js debía eliminarse (el spotlight y la elevación lo reemplazan)');

if (errores.length) { console.log('FALLO: ' + errores.length + ' problema(s) en el mosaico:'); errores.forEach((e) => console.log('  - ' + e)); process.exit(1); }
console.log(`OK: mosaico sin huecos ni solapes y con columnas equilibradas (${comprobados} casos: 12 / 6 / 3 / 3 tarjetas en 480–1400 px; estiramiento máximo ${(peorEstirar * 100).toFixed(0)} %), web destacada de 2 columnas, ` +
  'CSS de escalón/entrada/hover y reduced-motion, un solo rAF, scroll pasivo solo a la vista, sin backdrop-filter');
