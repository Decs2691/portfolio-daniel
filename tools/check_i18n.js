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


/* ── Formulario de contacto y toda la pagina: todo texto/atributo visible tiene clave en EN y ES, y al cambiar de idioma
   no queda texto del otro idioma (DOM simulado a partir del index.html real, incluidos mensajes de exito y error) ── */
(function () {
  const html = fs.readFileSync(path.join(raiz, 'index.html'), 'utf8').replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style|noscript)[\s\S]*?<\/\1>/g, '');
  const body = html.slice(html.indexOf('<body'));
  const els = [];
  const re = /<([a-zA-Z][a-zA-Z0-9]*)((?:\s+[^\s=>\/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*\/?>/g;
  let m;
  while ((m = re.exec(body))) {
    const attrs = {}; const ra = /([^\s=>\/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g; let a;
    while ((a = ra.exec(m[2]))) attrs[a[1]] = a[2] != null ? a[2] : a[3] != null ? a[3] : a[4] != null ? a[4] : '';
    els.push({ tag: m[1].toLowerCase(), attrs, pos: m.index });
  }
  const iForm = body.indexOf('<form'), iFormFin = body.indexOf('</form>');
  const dEn = dic.en, dEs = dic.es;
  // 1. Las claves usadas en el HTML existen en ambos idiomas y no estan vacias
  const claves = new Set();
  els.forEach(e => {
    if (e.attrs['data-i18n']) claves.add(e.attrs['data-i18n']);
    (e.attrs['data-i18n-attr'] || '').split(';').filter(Boolean).forEach(p => { const k = p.split(':')[1]; if (k) claves.add(k.trim()); });
  });
  claves.forEach(k => { for (const l of ['en', 'es']) ok(dic[l][k] != null && String(dic[l][k]).trim() !== '', `clave "${k}" falta o esta vacia en ${l}`); });
  // 2. Todo placeholder / aria-label / title del HTML tiene su data-i18n-attr, salvo nombres propios
  const propios = new Set(['Daniel Cantor', 'emprender2691@gmail.com', 'Espa&ntilde;ol', 'English']);
  els.forEach(e => {
    const cubiertos = (e.attrs['data-i18n-attr'] || '').split(';').map(p => p.split(':')[0].trim());
    ['placeholder', 'aria-label', 'title'].forEach(at => {
      if (e.attrs[at] == null || propios.has(e.attrs[at]) || cubiertos.includes(at)) return;
      ok(false, `<${e.tag}> con ${at}="${e.attrs[at]}" sin data-i18n-attr="${at}:..." (se quedaria en un idioma)`);
    });
  });
  // 3. Formulario: todo label, boton, input, textarea y mensaje tiene traduccion
  els.filter(e => e.pos > iForm && e.pos < iFormFin).forEach(e => {
    if (['label', 'button', 'p'].includes(e.tag)) ok(e.attrs['data-i18n'], `<${e.tag}> del formulario sin data-i18n`);
    if (['input', 'textarea'].includes(e.tag)) ok((e.attrs['data-i18n-attr'] || '').includes('placeholder:'), `<${e.tag} id="${e.attrs.id}"> sin placeholder traducible`);
  });
  ['cf-name', 'cf-msg', 'cf-send', 'cf-ok', 'cf-err', 'a-ph-name', 'a-ph-msg', 'a-form-aria', 'a-cerrar', 'a-vista'].forEach(k => ok(dEn[k] && dEs[k] && dEn[k] !== dEs[k], `${k} sin traduccion distinta en ES`));
  // 4. Los valores de atributo son texto plano (se asignan con setAttribute)
  Object.keys(dEn).filter(k => k.startsWith('a-')).forEach(k => ok(!/&[a-z#0-9]+;/i.test(dEn[k] + dEs[k]), `la clave de atributo ${k} lleva entidades HTML`));
  // 5. Espanol neutro: nada de voseo, Gonzalez con acento
  const voseo = /\b(ten[eé]s|quer[eé]s|pod[eé]s|sos|vos|abr[ií]|escrib[ií]|cont[aá]me|hac[eé]s|dec[ií]s)\b/i;
  Object.keys(dEs).forEach(k => ok(!voseo.test(String(dEs[k]).replace(/&[a-z]+;/g, '')), `voseo en es.${k}`));
  ok(!/Gonzalez/.test(JSON.stringify(dEs)), 'Gonzalez sin acento en el diccionario ES');
  // 6. DOM simulado: tras cada setLang todo (texto y atributos, incluidos exito y error) queda en ese idioma
  const nodos = els.filter(e => e.attrs['data-i18n'] || e.attrs['data-i18n-attr']).map(e => ({
    e, attrs: Object.assign({}, e.attrs), innerHTML: null,
    getAttribute(k) { return this.attrs[k] != null ? this.attrs[k] : null; }, setAttribute(k, v) { this.attrs[k] = String(v); },
  }));
  const doc = {
    title: '', documentElement: { lang: 'en' }, querySelector: () => null,
    querySelectorAll: s => s === '[data-i18n]' ? nodos.filter(n => n.attrs['data-i18n']) : s === '[data-i18n-attr]' ? nodos.filter(n => n.attrs['data-i18n-attr']) : [],
    getElementById: () => ({ classList: { toggle() {} } }), dispatchEvent() {},
  };
  const c2 = { document: doc, CustomEvent: function (t, o) { this.detail = o && o.detail; }, console };
  vm.createContext(c2);
  vm.runInContext(fs.readFileSync(path.join(raiz, 'js/i18n.js'), 'utf8') + '\nthis.__s = () => setLang;', c2);
  const sl = c2.__s();
  ['es', 'en', 'es', 'en'].forEach(lang => {
    sl(lang);
    const otro = lang === 'es' ? 'en' : 'es';
    nodos.forEach(n => {
      const k0 = n.attrs['data-i18n'];
      if (k0) {
        // el navegador normaliza innerHTML, aqui se guarda tal cual: debe ser igual al diccionario del idioma activo
        ok(n.innerHTML === dic[lang][k0], `tras setLang("${lang}") <${n.e.tag} data-i18n="${k0}"> no muestra el texto de ${lang}`);
      }
      (n.attrs['data-i18n-attr'] || '').split(';').filter(Boolean).forEach(p => {
        const [at, k] = p.split(':').map(x => x.trim());
        ok(n.attrs[at] === dic[lang][k], `tras setLang("${lang}") ${at} de <${n.e.tag}> (${k}) no esta en ${lang}`);
        if (dic[lang][k] !== dic[otro][k]) ok(n.attrs[at] !== dic[otro][k], `${at} (${k}) quedo en ${otro}`);
      });
    });
  });
})();

if (fallos.length) { fallos.forEach(f => console.log('FALLO: ' + f)); process.exit(1); }
console.log('OK: setLang cambia html lang, title, metas y pie; formulario y atributos (placeholder, aria-label) quedan 100% en cada idioma; sin voseo');
