#!/usr/bin/env node
/* Comprueba los datos del grid de trabajos (hito 2) y las claves i18n. NO levanta servidores.
   Uso (desde cualquier carpeta): node tools/check_trabajos.js
   - js/trabajos-datos.js: exactamente 13 ítems, ids únicos y válidos para el hash #trabajo-<id>,
     6 videos / 4 web / 3 apps en el orden alternado del mosaico, forma de cada tarjeta (alto|medio|ancho|cuadrada), etiquetas válidas, textos ES y EN completos, herramientas,
     portada existente (WebP < 20 KB, con ancho/alto) y sin ítems excluidos (rifa, clínicas).
   - js/i18n.js: toda clave data-i18n de index.html y toda clave t('...') de grid.js/detalle.js
     existe en EN y en ES.
   Sale con código 1 si algo falla. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.join(__dirname, '..');
const leer = (r) => fs.readFileSync(path.join(RAIZ, r), 'utf8');
const errores = [];
const err = (m) => errores.push(m);

// 1. Datos
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(leer('js/trabajos-datos.js'), ctx);
const datos = ctx.window.TRABAJOS;
if (!Array.isArray(datos)) err('window.TRABAJOS no es una lista');
else {
  if (datos.length !== 13) err(`hay ${datos.length} ítems (deben ser 13)`);
  const ids = new Set();
  const conteo = { video: 0, web: 0, app: 0 };
  datos.forEach((d) => { if (d && d.tipo in conteo) conteo[d.tipo]++; });
  if (conteo.video !== 6 || conteo.web !== 4 || conteo.app !== 3) err(`se esperaban 6 videos, 4 web y 3 apps (hay ${conteo.video}/${conteo.web}/${conteo.app})`);
  if (datos.filter((d) => d && d.destacada).length > 1) err('solo una tarjeta puede ser destacada (2 columnas)');
  // Orden del mosaico (js/mosaico.js): tipos alternados para equilibrar columnas sin huecos.
  const esperado = ['video', 'web', 'video', 'app', 'video', 'web', 'video', 'app', 'video', 'web', 'video', 'web', 'app'];
  const formasPorTipo = { video: ['alto', 'medio'], web: ['ancho'], app: ['cuadrada'] };
  datos.forEach((d, i) => {
    const n = `ítem ${i + 1} (${d && d.id})`;
    if (!d || typeof d.id !== 'string' || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(d.id)) err(`${n}: id inválido`);
    if (ids.has(d.id)) err(`${n}: id repetido`);
    ids.add(d.id);
    if (d.tipo !== esperado[i]) err(`${n}: tipo "${d.tipo}", se esperaba "${esperado[i]}" (orden alternado del mosaico: ${esperado.join(', ')})`);
    if (!(formasPorTipo[d.tipo] || []).includes(d.forma)) err(`${n}: forma "${d.forma}" no válida para tipo ${d.tipo} (${(formasPorTipo[d.tipo] || []).join(' | ')})`);
    if (d.destacada !== undefined && (d.destacada !== true || d.tipo !== 'web')) err(`${n}: destacada solo puede ser true y solo en webs`);
    if (!['real', 'demo', 'concepto'].includes(d.etiqueta)) err(`${n}: etiqueta inválida "${d.etiqueta}"`);
    for (const lang of ['es', 'en']) {
      const tx = d.texto && d.texto[lang];
      if (!tx) { err(`${n}: falta texto.${lang}`); continue; }
      for (const campo of ['titulo', 'resumen', 'que', 'hizo']) {
        if (typeof tx[campo] !== 'string' || !tx[campo].trim()) err(`${n}: falta texto.${lang}.${campo}`);
      }
    }
    const tieneEtqEs = !!(d.texto && d.texto.es && d.texto.es.etiqueta);
    const tieneEtqEn = !!(d.texto && d.texto.en && d.texto.en.etiqueta);
    if (tieneEtqEs !== tieneEtqEn) err(`${n}: la etiqueta personalizada debe estar en ES y en EN`);
    const h = d.herramientas || {};
    if (!Array.isArray(h.ia) || !Array.isArray(h.otras) || !(h.ia.length + h.otras.length)) err(`${n}: herramientas incompletas`);
    const p = d.portada || {};
    if (!p.src || !(p.ancho > 0) || !(p.alto > 0)) err(`${n}: portada sin src/ancho/alto`);
    else {
      const ruta = path.join(RAIZ, p.src);
      if (!fs.existsSync(ruta)) err(`${n}: no existe ${p.src}`);
      else if (/^media\/ejemplo\//.test(p.src) && fs.statSync(ruta).size > 20 * 1024) err(`${n}: ${p.src} pesa más de 20 KB`);
    }
    if (d.tipo === 'video' && !d.video) err(`${n}: falta el bloque video`);
    if (d.tipo === 'video' && d.video) {
      // Hito 3: con listo:true deben existir clip mp4+webm (<= 600 KB), completo (<= 8 MB) y póster (<= 30 KB)
      const v = d.video;
      if (v.listo !== true) err(`${n}: video.listo debe ser true (hito 3)`);
      const rutas = [['clip.mp4', v.clip && v.clip.mp4, 600], ['clip.webm', v.clip && v.clip.webm, 600], ['completo', v.completo, 8192], ['poster', v.poster, 30]];
      for (const [nombre, ruta, maxKb] of rutas) {
        if (typeof ruta !== 'string' || !ruta) { err(`${n}: falta video.${nombre}`); continue; }
        const abs = path.join(RAIZ, ruta);
        if (!fs.existsSync(abs)) { err(`${n}: no existe ${ruta}`); continue; }
        if (fs.statSync(abs).size > maxKb * 1024) err(`${n}: ${ruta} pesa más de ${maxKb} KB`);
      }
      if (v.poster && p.src !== v.poster) err(`${n}: la portada de la tarjeta debe ser el mismo póster (${v.poster})`);
    }
    if (d.tipo !== 'video' && !d.demo) err(`${n}: falta el bloque demo`);
    if (d.demo && d.demo.listo && !d.demo.url) err(`${n}: demo lista sin url`);
    if (d.demo && d.demo.listo) {
      if (typeof d.demo.url !== 'string' || !fs.existsSync(path.join(RAIZ, d.demo.url, 'index.html'))) err(`${n}: la demo no existe (${d.demo.url}index.html)`);
    } else if (d.tipo !== 'video') err(`${n}: demo.listo debe ser true (hito 4)`);
    for (const c of (d.capas || [])) {
      const abs = path.join(RAIZ, c.src);
      if (!fs.existsSync(abs)) err(`${n}: no existe ${c.src}`);
      else if (fs.statSync(abs).size > 60 * 1024) err(`${n}: ${c.src} pesa más de 60 KB`);
    }
    if (d.tipo === 'web' && fs.existsSync(path.join(RAIZ, p.src || '')) && fs.statSync(path.join(RAIZ, p.src)).size > 150 * 1024) err(`${n}: la captura larga pesa más de 150 KB`);
    if (d.caso && !/^#[a-z]/.test(d.caso)) err(`${n}: caso debe ser un ancla (#...)`);
    const todo = JSON.stringify(d).toLowerCase();
    if (/\brifa\b|cl[ií]nica|clinic|supabase/.test(todo)) err(`${n}: contiene contenido excluido (rifa, clínicas o Supabase)`);
  });
}

// 2. Claves i18n en EN y ES
const ctx2 = { document: { dispatchEvent() {}, getElementById() { return { classList: { toggle() {} } }; }, querySelectorAll() { return []; } }, CustomEvent: function () {} };
vm.createContext(ctx2);
vm.runInContext(leer('js/i18n.js') + '\n;this.__i18n = i18n;', ctx2);
const dic = ctx2.__i18n;
const claves = new Set();
for (const m of leer('index.html').matchAll(/data-i18n="([^"]+)"/g)) claves.add(m[1]);
for (const f of ['js/grid.js', 'js/detalle.js']) {
  const src = leer(f);
  for (const m of src.matchAll(/\bt\('([a-z0-9-]+)'\)/g)) claves.add(m[1]);
  for (const m of src.matchAll(/\bt\('([a-z0-9-]+)' \+/g)) claves.add(m[1] + '*');
}
const tipos = ['video', 'web', 'app'];
const etiquetas = ['real', 'demo', 'concepto'];
for (const c of claves) {
  let lista = [c];
  if (c === 'tipo-*') lista = tipos.map((x) => 'tipo-' + x);
  else if (c === 'etiqueta-*') lista = etiquetas.map((x) => 'etiqueta-' + x);
  else if (c.endsWith('*')) continue;
  for (const k of lista) {
    for (const lang of ['en', 'es']) {
      if (!dic[lang] || typeof dic[lang][k] !== 'string' || !dic[lang][k]) err(`clave i18n "${k}" falta en ${lang.toUpperCase()}`);
    }
  }
}
// Las claves condicionales de detalle.js (det-mas-insta / det-ver-enlace) también deben existir
for (const k of ['det-mas-insta', 'det-ver-enlace']) for (const lang of ['en', 'es']) if (!dic[lang][k]) err(`clave i18n "${k}" falta en ${lang.toUpperCase()}`);

if (errores.length) {
  console.log(`FALLO: ${errores.length} problema(s) en el grid de trabajos:`);
  errores.forEach((e) => console.log('  - ' + e));
  process.exit(1);
}
console.log(`OK: ${datos.length} trabajos con ids únicos, textos ES/EN completos y portadas válidas; ` +
  `${claves.size} claves i18n presentes en EN y ES`);
