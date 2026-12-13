/* ─── Mosaico de tamaños distintos del grid de trabajos ───
   Cálculo PURO del layout (sin DOM; también se usa desde Node en las pruebas) y su aplicación al grid.
   - Cada tarjeta tiene una `forma` (js/trabajos-datos.js): 'alto' (video 9:16), 'medio' (video recortado),
     'ancho' (website: captura larga con marco de navegador) o 'cuadrada' (app). Una web con
     `destacada: true` puede ocupar 2 columnas cuando el mosaico lo equilibra mejor.
   - El grid usa filas muy pequeñas (--fila = ancho de columna / 8) y cada tarjeta recibe grid-column y
     grid-row explícitos: sin huecos (no hace falta `grid-auto-flow: dense`, así el orden del DOM y el de
     tabulación coinciden con el de lectura). El orden de colocación es el del DOM; solo se elige la columna.
   - Búsqueda en haz (beam search) sobre 13 tarjetas como máximo: elige columna (y 1 o 2 columnas de ancho
     en las destacadas) minimizando cuánto hay que estirar/encoger tarjetas para que TODAS las columnas
     terminen en la misma fila (diferencia 0). El medio de la tarjeta es flexible (object-fit: cover), así
     que estirar o encoger un 10–25 % no se nota.
   - Columnas pares escalonadas hacia abajo (data-esc) y reparto de velocidades de parallax (data-col):
     los usa js/mosaico-movimiento.js.
   Expone window.Mosaico = { calcular, columnasPara, aplicar, ... }; en Node, module.exports. */
(function (raiz) {
  'use strict';

  // Proporciones del medio (alto / ancho) por forma. 'ancho' tiene dos: una columna y dos columnas.
  const RATIO = { alto: 16 / 9, medio: 1.3, cuadrada: 1.0, ancho: 0.82, ancho2: 0.6 };
  const COLS_MAX = 4;
  const SUBDIV = 8;            // filas por ancho de columna: --fila = W / 8
  const ANCHO_BEAM = 160;      // estados que se conservan por paso de la búsqueda
  const HOLGURA = 7;           // filas: cuánto puede alejarse la columna elegida de la más baja (mantiene el orden de lectura)
  const ESTIRAR_MAX = 0.32;    // proporción de estiramiento tolerada (solo para el costo; el reparto final puede superarla en casos raros)
  const ESCALON = [0, 1, 0, 1]; // columnas pares (índices 1 y 3) bajan
  const PARALLAX = [10, -18, 18, -10]; // px de amplitud por columna (recorrido total ≤ 36 px)

  function columnasPara(ancho, n) {
    if (n <= 1) return 1;
    let c = ancho >= 1100 ? 4 : ancho >= 780 ? 3 : ancho >= 480 ? 2 : 1;
    // Con pocas tarjetas visibles (filtros) no se usan más columnas que las que equilibran el mosaico.
    if (c === 4 && n < 10) c = n === 4 ? 4 : 3;
    if (c === 3 && n === 4) c = 2; // 4 tarjetas no se reparten en 3 columnas sin estirar: 2 + 2
    if (c === 3 && n <= 3) c = n;
    if (c === 2 && n < 2) c = 1;
    return Math.min(c, COLS_MAX, n);
  }

  // Alto de texto/etiquetas debajo del medio, en px (el medio absorbe lo que falte). Con el grid < 720 px
  // (viewport <= 767 px) css/grid.css oculta el resumen de la tarjeta.
  function altoInfo(anchoGrid, anchoCol) {
    if (anchoGrid < 720) return 128;
    if (anchoCol < 250) return 205;
    return anchoCol < 330 ? 190 : 176;
  }

  function filasBase(forma, w, anchoCol, hueco, anchoGrid) {
    const U = anchoCol / SUBDIV;
    const anchoMedio = w * anchoCol + (w - 1) * hueco;
    const r = forma === 'ancho' ? (w === 2 ? RATIO.ancho2 : RATIO.ancho) : (RATIO[forma] || 1);
    return Math.max(4, Math.round((r * anchoMedio + altoInfo(anchoGrid, anchoCol) + hueco) / U));
  }

  function penal(extra, base) {
    const r = Math.abs(extra) / base;
    return r * 12 + (r > ESTIRAR_MAX ? 400 * (r - ESTIRAR_MAX) : 0) + r * r * 80;
  }

  /* items: [{ forma, destacada }]; opts: { cols, ancho (px del grid), hueco (px) }
     Devuelve { cols, filas, anchoCol, fila (px), hueco, pos: [{ col, w, fila, filas, base }], altos: [filas finales por columna] } */
  function calcular(items, opts) {
    const n = items.length;
    const cols = Math.max(1, Math.min(opts.cols, COLS_MAX));
    const hueco = opts.hueco;
    const anchoCol = (opts.ancho - (cols - 1) * hueco) / cols;
    const fila = anchoCol / SUBDIV;
    const resultado = { cols: cols, filas: 0, anchoCol: anchoCol, fila: fila, hueco: hueco, pos: [], altos: [] };
    if (!n) return resultado;

    // Opciones de ancho por tarjeta (en 2 columnas, si sobra una tarjeta, la última ocupa todo el ancho).
    const opciones = items.map(function (it, i) {
      // La web destacada ocupa 2 columnas en el mosaico completo (≥ 9 tarjetas, 4 columnas); en los filtros y con menos columnas, 1.
      if (it.destacada && cols >= 4 && n >= 9) return [2];
      if (cols === 2 && n % 2 === 1 && i === n - 1) return [2];
      return [1];
    });

    let haz = [{ tops: new Array(cols).fill(0), ult: new Array(cols).fill(-1), col: [], w: [], ini: [], filas: [], costo: 0 }];
    for (let i = 0; i < n; i++) {
      const sig = [];
      haz.forEach(function (e) {
        const cand = [];
        opciones[i].forEach(function (w) {
          for (let c = 0; c + w <= cols; c++) {
            let s = 0;
            for (let j = c; j < c + w; j++) s = Math.max(s, e.tops[j]);
            cand.push({ c: c, w: w, s: s });
          }
        });
        const minS = Math.min.apply(null, cand.map(function (x) { return x.s; }));
        cand.forEach(function (x) {
          if (x.s > minS + HOLGURA) return;
          const base = filasBase(items[i].forma, x.w, anchoCol, hueco, opts.ancho);
          const ne = { tops: e.tops.slice(), ult: e.ult.slice(), col: e.col.concat([x.c]), w: e.w.concat([x.w]), ini: e.ini.concat([x.s]), filas: e.filas.concat([base]), costo: e.costo };
          // Huecos bajo la tarjeta: se rellenan estirando la última tarjeta de esa columna (si no hay, hueco = castigo fuerte).
          // Una tarjeta ancha solo se puede estirar si es la última de TODAS sus columnas (si no, pisaría a otra).
          const estira = {};
          let valida = true;
          for (let j = x.c; j < x.c + x.w; j++) {
            const falta = x.s - e.tops[j];
            if (falta <= 0) continue;
            const u = e.ult[j];
            if (u < 0) { ne.costo += 900 * falta; continue; }
            estira[u] = falta;
          }
          Object.keys(estira).forEach(function (k) {
            const u = +k;
            for (let j = ne.col[u]; j < ne.col[u] + ne.w[u]; j++) if (e.ult[j] !== u) valida = false;
          });
          if (!valida) return;
          Object.keys(estira).forEach(function (k) {
            const u = +k, d = estira[k];
            ne.costo += penal(d, ne.filas[u]);
            ne.filas[u] += d;
            for (let j = ne.col[u]; j < ne.col[u] + ne.w[u]; j++) ne.tops[j] += d;
          });
          for (let j = x.c; j < x.c + x.w; j++) { ne.tops[j] = x.s + base; ne.ult[j] = i; }
          // Orden de lectura: castiga empezar más arriba que la tarjeta anterior.
          if (i > 0) ne.costo += Math.max(0, e.ini[i - 1] - x.s) * 3;
          sig.push(ne);
        });
      });
      // Se descartan duplicados (mismas alturas/columnas) y se conservan los mejores.
      sig.sort(function (a, b) { return a.costo - b.costo; });
      const vistos = new Set();
      haz = [];
      for (let k = 0; k < sig.length && haz.length < ANCHO_BEAM; k++) {
        const clave = sig[k].tops.join(',') + '|' + sig[k].ult.join(',');
        if (vistos.has(clave)) continue;
        vistos.add(clave);
        haz.push(sig[k]);
      }
    }

    // Cierre: todas las columnas terminan en la misma fila (el promedio redondeado), ajustando la última tarjeta de cada columna.
    let mejor = null;
    haz.forEach(function (e) {
      const suma = e.tops.reduce(function (a, b) { return a + b; }, 0);
      const T = Math.round(suma / cols);
      let costo = e.costo;
      const filas = e.filas.slice();
      let valido = true;
      const hecho = {};
      for (let j = 0; j < cols; j++) {
        const u = e.ult[j];
        if (u < 0) { costo += 5000; valido = false; continue; }
        if (hecho[u]) continue;
        hecho[u] = true;
        const d = T - e.tops[j];
        if (d !== 0 && e.w[u] > 1) {
          for (let k = e.col[u]; k < e.col[u] + e.w[u]; k++) if (e.ult[k] !== u) { valido = false; }
        }
        filas[u] += d;
        costo += penal(d, e.filas[u]);
      }
      // Una tarjeta ancha en la última fila exige que sus columnas coincidan (siempre es así: tops iguales tras colocarla).
      if (valido && (!mejor || costo < mejor.costo)) mejor = { e: e, costo: costo, filas: filas, T: T };
    });
    if (!mejor) return resultado; // no ocurre con 1..13 tarjetas y 1..4 columnas

    const altos = new Array(cols).fill(0);
    mejor.e.col.forEach(function (c, i) {
      const w = mejor.e.w[i];
      const f = mejor.filas[i];
      for (let j = c; j < c + w; j++) altos[j] = Math.max(altos[j], mejor.e.ini[i] + f);
      resultado.pos.push({ col: c, w: w, fila: mejor.e.ini[i], filas: f, base: mejor.e.filas[i] });
    });
    resultado.pos.forEach(function (p) { for (let j = p.col; j < p.col + p.w; j++) resultado.altos[j] = Math.max(resultado.altos[j] || 0, p.fila + p.filas); });
    for (let j = 0; j < cols; j++) if (resultado.altos[j] === undefined) resultado.altos[j] = 0;
    resultado.filas = Math.max.apply(null, resultado.altos);
    resultado.costo = mejor.costo;
    return resultado;
  }

  /* ── Aplicación al DOM ── */
  function aplicar(grid, tarjetas, formas, opts) {
    // opts: { reducido, ancho (opcional) }
    const ancho = opts && opts.ancho != null ? opts.ancho : grid.getBoundingClientRect().width;
    const visibles = tarjetas.filter(function (a) { return !a.hidden; });
    const cols = columnasPara(ancho, visibles.length);
    const hueco = ancho < 700 ? 16 : 24;
    grid.setAttribute('data-cols', String(cols));
    if (cols <= 1 || !ancho) {
      // Móvil: una columna, flujo normal (altura natural), sin escalón ni parallax.
      grid.classList.remove('trab-grid--mosaico');
      grid.style.removeProperty('--cols');
      grid.style.removeProperty('--fila');
      grid.style.removeProperty('--hueco');
      tarjetas.forEach(function (a, i) {
        a.style.gridColumn = '';
        a.style.gridRow = '';
        a.setAttribute('data-col', '0');
        a.setAttribute('data-esc', '0');
        a.setAttribute('data-ancho', '1');
        a.style.translate = '';
      });
      return { cols: 1, filas: 0, pos: [], altos: [], simple: true };
    }
    const lista = visibles.map(function (a) { return formas(a); });
    const r = calcular(lista, { cols: cols, ancho: ancho, hueco: hueco });
    grid.classList.add('trab-grid--mosaico');
    grid.style.setProperty('--cols', String(cols));
    grid.style.setProperty('--fila', r.fila.toFixed(3) + 'px');
    grid.style.setProperty('--hueco', hueco + 'px');
    const escalon = (hueco === 24 ? 56 : 36);
    visibles.forEach(function (a, i) {
      const p = r.pos[i];
      a.style.gridColumn = (p.col + 1) + ' / span ' + p.w;
      a.style.gridRow = (p.fila + 1) + ' / span ' + p.filas;
      a.setAttribute('data-col', String(p.col));
      a.setAttribute('data-ancho', String(p.w));
      const esc = (opts && opts.reducido) ? 0 : ESCALON[p.col % 4] * escalon;
      a.setAttribute('data-esc', String(esc));
      a.style.translate = esc ? '0 ' + esc + 'px' : '';
    });
    return r;
  }

  const API = {
    calcular: calcular, columnasPara: columnasPara, aplicar: aplicar, filasBase: filasBase,
    RATIO: RATIO, SUBDIV: SUBDIV, PARALLAX: PARALLAX, ESCALON: ESCALON, COLS_MAX: COLS_MAX
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  if (raiz) raiz.Mosaico = API;
})(typeof window !== 'undefined' ? window : null);
