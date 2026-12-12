#!/usr/bin/env node
/* Hito 6: prueba de js/i18n.js con un DOM minimo (sin navegador ni servidor).
   Comprueba que setLang cambia <html lang>, <title>, la meta descripcion, Open Graph y Twitter,
   marca los botones ES/EN del pie y vuelve a EN con los mismos valores. Sale con 1 si algo falla. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const raiz = path.resolve(__dirname, '..');
const fallos = [];
const ok = (c, m) => { if (!c) fallos.push(m); };

function meta() { const a = {}; return { setAttribute: (k, v) => { a[k] = v; }, getAttribute: k => a[k], a }; }
const metas = {
  'meta[name="description"]': meta(), 'meta[property="og:title"]': meta(), 'meta[property="og:description"]': meta(),
  'meta[name="twitter:title"]': meta(), 'meta[name="twitter:description"]': meta(),
};
function boton(lang) {
  const attrs = { 'data-lang': lang }; const cls = new Set();
  return { getAttribute: k => attrs[k], setAttribute: (k, v) => { attrs[k] = v; }, attrs,
    classList: { toggle: (c, on) => { if (on) cls.add(c); else cls.delete(c); }, contains: c => cls.has(c) } };
}
const ftEs = boton('es'), ftEn = boton('en');
function cls() { const s = new Set(); return { toggle: (c, on) => { if (on) s.add(c); else s.delete(c); }, contains: c => s.has(c), s }; }
const btn = { en: { classList: cls() }, es: { classList: cls() } };
const eventos = [];
const document = {
  title: 'Daniel Cantor — Digital Marketing Strategist',
  documentElement: { lang: 'en' },
  querySelector: s => metas[s] || null,
  querySelectorAll: s => (s === '.ft-lang' ? [ftEs, ftEn] : []),
  getElementById: id => (id === 'btn-en' ? btn.en : id === 'btn-es' ? btn.es : null),
  dispatchEvent: e => { eventos.push(e.detail); },
};
const ctx = { document, CustomEvent: function (t, o) { this.type = t; this.detail = o && o.detail; }, console };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(raiz, 'js/i18n.js'), 'utf8') + '\nthis.__setLang = () => setLang; this.__i18n = i18n;', ctx);
const setLang = ctx.__setLang();
const dic = ctx.__i18n;

for (const lang of ['en', 'es']) {
  for (const k of ['meta-title', 'meta-desc', 'meta-og-desc', 'meta-tw-desc']) ok(dic[lang][k], `falta la clave ${k} en ${lang}`);
}
setLang('es');
ok(document.documentElement.lang === 'es', 'setLang("es") no cambia <html lang>');
ok(document.title === dic.es['meta-title'], 'setLang("es") no cambia <title>');
ok(metas['meta[name="description"]'].a.content === dic.es['meta-desc'], 'meta description no cambia a ES');
ok(metas['meta[property="og:title"]'].a.content === dic.es['meta-title'], 'og:title no cambia a ES');
ok(metas['meta[property="og:description"]'].a.content === dic.es['meta-og-desc'], 'og:description no cambia a ES');
ok(metas['meta[name="twitter:title"]'].a.content === dic.es['meta-title'], 'twitter:title no cambia a ES');
ok(metas['meta[name="twitter:description"]'].a.content === dic.es['meta-tw-desc'], 'twitter:description no cambia a ES');
ok(ftEs.classList.contains('active') && !ftEn.classList.contains('active'), 'el boton ES del pie no queda activo');
ok(ftEs.attrs['aria-pressed'] === 'true' && ftEn.attrs['aria-pressed'] === 'false', 'aria-pressed del pie incorrecto en ES');
ok(eventos[eventos.length - 1] === 'es', 'no se emite idioma-cambio con "es"');
setLang('en');
ok(document.documentElement.lang === 'en', 'setLang("en") no vuelve <html lang> a en');
ok(document.title === dic.en['meta-title'], 'setLang("en") no vuelve <title>');
ok(ftEn.classList.contains('active') && !ftEs.classList.contains('active'), 'el boton EN del pie no queda activo');

if (fallos.length) { fallos.forEach(f => console.log('FALLO: ' + f)); process.exit(1); }
console.log('OK: setLang cambia html lang, title, metas (description, og, twitter) y el pie ES/EN, y vuelve a EN');
