(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var lang = "es";

  /* ---------- UI strings ---------- */
  var UI = {
    skip: ["Saltar al contenido", "Skip to content"],
    step1: ["01 · Análisis", "01 · Analysis"], step2: ["02 · Procesando", "02 · Processing"], step3: ["03 · Reporte", "03 · Report"],
    reset: ["← Nuevo análisis", "← New analysis"],
    f_eyebrow: ["Diagnóstico digital · 6 pilares", "Digital diagnosis · 6 pillars"],
    f_h1a: ["Descubre cómo está posicionado tu", "Find out how your"],
    f_h1b: ["negocio en internet.", "business is positioned online."],
    f_lede: ["Analizamos web, redes, SEO local, contenido, conversión y competencia, y lo convertimos en un reporte priorizado. Esta demo muestra cómo se ve ese reporte.",
      "We analyze website, social, local SEO, content, conversion and competition, and turn it into a prioritized report. This demo shows what that report looks like."],
    f_s1: ["pilares evaluados", "pillars scored"], f_s2: ["por análisis", "per analysis"], f_s3: ["tráfico de red en esta demo", "network requests in this demo"],
    f_card: ["Ingresa tu sitio web", "Enter your website"], f_cardsub: ["Demostración: el análisis es simulado.", "Demo: the analysis is simulated."],
    f_url: ["URL de tu sitio", "Your site URL"],
    f_hint: ["Sea cual sea la URL que escribas, la demo siempre muestra el mismo reporte de un negocio inventado. No se envía ni se consulta nada.",
      "Whatever URL you type, the demo always shows the same report for an invented business. Nothing is sent or fetched."],
    f_obj: ["Objetivo principal", "Main goal"],
    o1: ["Atraer clientes locales", "Attract local customers"], o2: ["Aumentar ventas", "Increase sales"], o3: ["Posicionar la marca", "Build the brand"],
    f_submit: ["Ver diagnóstico de ejemplo", "See sample diagnosis"],
    f_tos: ["Sin registro · Sin envío de datos · 100 % estático", "No sign-up · No data sent · 100% static"],
    l_eyebrow: ["Análisis simulado", "Simulated analysis"],
    l_h1: ["Escaneando una", "Scanning a"], l_h2: ["presencia digital de ejemplo.", "sample digital presence."],
    foot: ["Maqueta estática inspirada en CG Audit (herramienta real de Col Ventures Group). Todos los nombres, cifras, cuentas y contactos son inventados.",
      "Static mock-up inspired by CG Audit (a real Col Ventures Group tool). All names, figures, accounts and contacts are invented."]
  };

  var STAGES = [
    [["Conectando con el sitio", "Validando dominio y certificado SSL"], ["Connecting to the site", "Checking domain and SSL certificate"]],
    [["Midiendo rendimiento", "PageSpeed, LCP, CLS, TTFB"], ["Measuring performance", "PageSpeed, LCP, CLS, TTFB"]],
    [["Analizando SEO y contenido", "Schema, meta tags, encabezados, palabras clave"], ["Analyzing SEO and content", "Schema, meta tags, headings, keywords"]],
    [["Inspeccionando redes", "Perfiles públicos, seguidores, actividad"], ["Inspecting social", "Public profiles, followers, activity"]],
    [["Evaluando conversión", "CTAs, formularios, señales de confianza"], ["Evaluating conversion", "CTAs, forms, trust signals"]],
    [["Generando diagnóstico", "Puntuando los 6 pilares"], ["Building the diagnosis", "Scoring the 6 pillars"]]
  ];

  /* ---------- Fictional report data ---------- */
  var SITE = "panaderia-alba.example.com";
  var PIL = [
    { k: "web", s: 48, n: ["Sitio web", "Website"], sub: ["Velocidad · UX · Móvil", "Speed · UX · Mobile"],
      fb: ["La página principal carga lento en móvil por una imagen de portada de 3,2 MB y un banner que desplaza el contenido.", "The home page loads slowly on mobile because of a 3.2 MB hero image and a banner that shifts the layout."],
      im: [["Comprimir y servir la portada en WebP", "Compress and serve the hero in WebP"], ["Reservar espacio para el banner", "Reserve space for the banner"], ["Añadir texto alternativo a 14 imágenes", "Add alt text to 14 images"]] },
    { k: "soc", s: 61, n: ["Redes sociales", "Social media"], sub: ["Presencia · Seguidores · Actividad", "Presence · Followers · Activity"],
      fb: ["Instagram y Facebook activos, pero sin TikTok ni YouTube y con poca conexión entre la web y los perfiles.", "Instagram and Facebook are active, but there is no TikTok or YouTube and little linking between site and profiles."],
      im: [["Enlazar los perfiles desde el pie de página", "Link profiles from the footer"], ["Publicar 3 reels por semana", "Post 3 reels per week"], ["Reservar el nombre en TikTok", "Claim the TikTok handle"]] },
    { k: "seo", s: 72, n: ["SEO local", "Local SEO"], sub: ["Schema · NAP · Open Graph", "Schema · NAP · Open Graph"],
      fb: ["Buena base local (ficha y reseñas), pero falta el marcado LocalBusiness y el teléfono no coincide entre fuentes.", "Solid local base (listing and reviews), but LocalBusiness markup is missing and the phone differs across sources."],
      im: [["Añadir schema LocalBusiness", "Add LocalBusiness schema"], ["Unificar nombre, dirección y teléfono", "Make name, address and phone consistent"], ["Crear imagen Open Graph", "Create an Open Graph image"]] },
    { k: "con", s: 39, n: ["Contenido", "Content"], sub: ["Estructura · Palabras clave · Frescura", "Structure · Keywords · Freshness"],
      fb: ["Tres páginas con menos de 100 palabras, títulos duplicados y ninguna publicación nueva en los últimos 9 meses.", "Three pages under 100 words, duplicated titles and no new post in the last 9 months."],
      im: [["Reescribir títulos únicos por página", "Write unique titles per page"], ["Ampliar Menú y Pedidos a 300+ palabras", "Expand Menu and Orders to 300+ words"], ["Publicar 2 artículos al mes", "Publish 2 articles a month"]] },
    { k: "cnv", s: 52, n: ["Conversión", "Conversion"], sub: ["CTAs · Formularios · Confianza", "CTAs · Forms · Trust"],
      fb: ["No hay llamada a la acción visible en la primera pantalla móvil y el formulario de pedidos pide 9 campos.", "No visible call to action on the first mobile screen and the order form asks for 9 fields."],
      im: [["Botón «Pedir ahora» fijo en móvil", "Sticky “Order now” button on mobile"], ["Reducir el formulario a 4 campos", "Cut the form to 4 fields"], ["Mostrar reseñas reales cerca del CTA", "Show real reviews near the CTA"]] },
    { k: "cmp", s: 66, n: ["Competencia", "Competition"], sub: ["Posicionamiento · Madurez digital", "Positioning · Digital maturity"],
      fb: ["Por encima de uno de los tres competidores de referencia, pero a 15 puntos del líder en visibilidad local.", "Ahead of one of three benchmark competitors, but 15 points behind the leader in local visibility."],
      im: [["Cerrar la brecha de reseñas con el líder", "Close the review gap with the leader"], ["Instalar analítica para medir tráfico", "Install analytics to measure traffic"], ["Definir una oferta diferencial", "Define a differentiating offer"]] }
  ];
  var OVERALL = Math.round(PIL.reduce(function (a, p) { return a + p.s; }, 0) / PIL.length);

  var FIND = [
    ["h", 0, ["Imagen de portada de 3,2 MB sin optimizar", "Unoptimized 3.2 MB hero image"], ["La imagen principal retrasa el LCP a 4,1 s en móvil, por encima del límite recomendado de 2,5 s.", "The main image pushes mobile LCP to 4.1 s, above the recommended 2.5 s limit."], ["Convertir a WebP, ajustar dimensiones y cargar con prioridad alta.", "Convert to WebP, resize and load with high priority."], ["Alto", "High"], ["Bajo", "Low"]],
    ["h", 4, ["Sin CTA visible en la primera pantalla móvil", "No visible CTA on the first mobile screen"], ["El 71 % del tráfico simulado es móvil y el botón de pedido queda tres pantallas más abajo.", "71% of simulated traffic is mobile and the order button sits three screens down."], ["Añadir botón fijo «Pedir ahora» y teléfono tocable.", "Add a sticky “Order now” button and a tap-to-call number."], ["Alto", "High"], ["Bajo", "Low"]],
    ["h", 2, ["Falta schema LocalBusiness y el teléfono no coincide", "Missing LocalBusiness schema and mismatched phone"], ["La web muestra (407) 555-0142 y la ficha local (407) 555-0187. Los buscadores no pueden confirmar el negocio.", "The site shows (407) 555-0142 and the local listing (407) 555-0187. Search engines cannot confirm the business."], ["Publicar JSON-LD con datos únicos y corregir la ficha.", "Publish JSON-LD with a single set of details and fix the listing."], ["Alto", "High"], ["Bajo", "Low"]],
    ["m", 3, ["Páginas con poco texto y títulos duplicados", "Thin pages and duplicated titles"], ["Menú, Pedidos y Contacto tienen menos de 100 palabras; 4 páginas comparten el mismo título.", "Menu, Orders and Contact have under 100 words; 4 pages share the same title."], ["Redactar títulos y descripciones únicos y ampliar el texto.", "Write unique titles and descriptions and expand the copy."], ["Medio", "Medium"], ["Medio", "Medium"]],
    ["m", 0, ["Desplazamiento de diseño al cargar (CLS 0,18)", "Layout shift on load (CLS 0.18)"], ["Un banner de cookies y una fuente tardía mueven el contenido después de pintarlo.", "A cookie banner and a late web font move content after it has painted."], ["Reservar altura del banner y precargar la fuente.", "Reserve banner height and preload the font."], ["Medio", "Medium"], ["Bajo", "Low"]],
    ["m", 1, ["Sin TikTok ni YouTube; la web no enlaza los perfiles", "No TikTok or YouTube; the site does not link profiles"], ["Solo 2 de 4 plataformas analizadas tienen presencia confirmada.", "Only 2 of 4 analyzed platforms show a confirmed presence."], ["Enlazar perfiles y abrir cuentas con el mismo nombre.", "Link profiles and open accounts under the same name."], ["Medio", "Medium"], ["Medio", "Medium"]],
    ["m", 4, ["Sin WhatsApp ni chat y pocas señales de confianza", "No WhatsApp or chat and few trust signals"], ["Los clientes locales esperan responder rápido; solo se detectó 1 reseña visible.", "Local customers expect fast replies; only 1 visible review was detected."], ["Añadir WhatsApp Business y reseñas verificadas.", "Add WhatsApp Business and verified reviews."], ["Medio", "Medium"], ["Bajo", "Low"]],
    ["l", 2, ["Sin imagen Open Graph y sitemap sin fecha", "No Open Graph image and sitemap without dates"], ["Al compartir el enlace no aparece vista previa; el sitemap no indica última modificación.", "Shared links show no preview; the sitemap has no last-modified dates."], ["Crear imagen 1200×630 y añadir lastmod.", "Create a 1200×630 image and add lastmod."], ["Bajo", "Low"], ["Bajo", "Low"]],
    ["l", 0, ["14 de 38 imágenes sin texto alternativo", "14 of 38 images without alt text"], ["Afecta a accesibilidad y a la búsqueda de imágenes.", "Hurts accessibility and image search."], ["Describir cada imagen en una frase corta.", "Describe each image in a short sentence."], ["Bajo", "Low"], ["Bajo", "Low"]],
    ["l", 5, ["No se detectó analítica", "No analytics detected"], ["Sin medición no se puede comparar con competidores ni ver qué canal trae pedidos.", "Without measurement you cannot benchmark competitors or see which channel brings orders."], ["Instalar analítica y registrar el botón de pedido.", "Install analytics and track the order button."], ["Bajo", "Low"], ["Bajo", "Low"]]
  ];
  var SEVN = { h: ["Prioridad alta", "High priority"], m: ["Prioridad media", "Medium priority"], l: ["Prioridad baja", "Low priority"] };

  var TOP = [
    [["Acelerar la portada en móvil", "Speed up the mobile home page"], ["Optimizar la imagen principal reduce el LCP de 4,1 s a menos de 2,5 s.", "Optimizing the hero image takes LCP from 4.1 s to under 2.5 s."]],
    [["Poner una llamada a la acción en la primera pantalla", "Put a call to action on the first screen"], ["Un botón fijo de pedido y un teléfono tocable acortan el camino a la compra.", "A sticky order button and tap-to-call shorten the path to purchase."]],
    [["Unificar los datos del negocio y añadir schema", "Unify business details and add schema"], ["Mismo teléfono en todas partes y marcado LocalBusiness para aparecer en búsquedas locales.", "One phone number everywhere plus LocalBusiness markup to show up in local search."]]
  ];

  var SOC = [
    ["Instagram", "@panaderia.alba.demo", "2,4 K", "2.4K", true, true],
    ["Facebook", "/panaderiaalbademo", "1,1 K", "1.1K", true, false],
    ["TikTok", "—", "", "", false, false],
    ["YouTube", "—", "", "", false, false]
  ];
  var ROAD = [
    [["Semanas 1–2", "Weeks 1–2"], ["Arreglos rápidos", "Quick fixes"], [["Optimizar imagen de portada", "Optimize hero image"], ["Botón de pedido fijo en móvil", "Sticky order button on mobile"], ["Corregir teléfono en la ficha local", "Fix phone in the local listing"], ["Texto alternativo en imágenes", "Alt text on images"]]],
    [["Mes 1", "Month 1"], ["Base de SEO y contenido", "SEO and content base"], [["Schema LocalBusiness", "LocalBusiness schema"], ["Títulos y descripciones únicos", "Unique titles and descriptions"], ["Reescribir Menú y Pedidos", "Rewrite Menu and Orders"], ["Imagen Open Graph y sitemap", "Open Graph image and sitemap"]]],
    [["Meses 2–3", "Months 2–3"], ["Crecimiento", "Growth"], [["Calendario de reels y artículos", "Reels and article calendar"], ["WhatsApp Business y reseñas", "WhatsApp Business and reviews"], ["Analítica y panel mensual", "Analytics and monthly dashboard"], ["Revisar contra competidores", "Re-check against competitors"]]]
  ];
  var RAW = [
    ["SSL (HTTPS)", "SSL (HTTPS)", "ok", ["Sí", "Yes"]],
    ["Tiempo de carga", "Load time", "bad", ["4 120 ms", "4,120 ms"]],
    ["PageSpeed móvil", "PageSpeed mobile", "bad", ["41 / 100", "41 / 100"]],
    ["Viewport móvil", "Mobile viewport", "ok", ["Sí", "Yes"]],
    ["robots.txt", "robots.txt", "ok", ["Sí", "Yes"]],
    ["sitemap.xml", "sitemap.xml", "warn", ["Sí, sin lastmod", "Yes, no lastmod"]],
    ["Canonical", "Canonical tag", "ok", ["Sí", "Yes"]],
    ["Imágenes sin alt", "Images without alt", "warn", ["14 / 38", "14 / 38"]],
    ["Schema.org", "Schema.org", "warn", ["Parcial (solo WebSite)", "Partial (WebSite only)"]],
    ["LocalBusiness", "LocalBusiness", "bad", ["No", "No"]],
    ["Open Graph", "Open Graph", "warn", ["Sin imagen", "No image"]],
    ["Analítica", "Analytics", "bad", ["No detectada", "Not detected"]],
    ["CTAs detectados", "CTAs detected", "warn", ["2 (ninguno en 1.ª pantalla)", "2 (none above the fold)"]],
    ["Formulario", "Contact form", "warn", ["1 formulario · 9 campos", "1 form · 9 fields"]],
    ["WhatsApp / chat", "WhatsApp / chat", "bad", ["No", "No"]],
    ["Señales de confianza", "Trust signals", "warn", ["1 reseña visible", "1 visible review"]]
  ];

  /* ---------- helpers ---------- */
  function t(a) { return a[lang === "es" ? 0 : 1]; }
  function tone(s) { return s >= 75 ? "ok" : s >= 55 ? "warn" : "bad"; }
  function badge(s) { return t(tone(s) === "ok" ? ["Sólido", "Solid"] : tone(s) === "warn" ? ["Mejorable", "Needs work"] : ["Atención", "Attention"]); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function applyUI() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i]").forEach(function (el) { var v = UI[el.getAttribute("data-i")]; if (v) el.textContent = t(v); });
    var u = $("#url"); u.setAttribute("aria-label", t(UI.f_url));
    $("#l-es").setAttribute("aria-pressed", lang === "es"); $("#l-en").setAttribute("aria-pressed", lang === "en");
    document.title = lang === "es" ? "CG Audit — Demo | Daniel Cantor" : "CG Audit — Demo | Daniel Cantor";
  }

  /* ---------- charts (inline SVG) ---------- */
  function radar() {
    var cx = 180, cy = 160, R = 105, n = PIL.length, pts = [], grid = "", axes = "", lab = "";
    [25, 50, 75, 100].forEach(function (lv) {
      var p = []; for (var i = 0; i < n; i++) { var a = -Math.PI / 2 + i * 2 * Math.PI / n; p.push((cx + R * lv / 100 * Math.cos(a)).toFixed(1) + "," + (cy + R * lv / 100 * Math.sin(a)).toFixed(1)); }
      grid += '<polygon points="' + p.join(" ") + '" fill="none" stroke="rgba(245,243,239,.14)"/>';
    });
    PIL.forEach(function (pl, i) {
      var a = -Math.PI / 2 + i * 2 * Math.PI / n, c = Math.cos(a), s = Math.sin(a);
      axes += '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + R * c).toFixed(1) + '" y2="' + (cy + R * s).toFixed(1) + '" stroke="rgba(245,243,239,.14)"/>';
      pts.push((cx + R * pl.s / 100 * c).toFixed(1) + "," + (cy + R * pl.s / 100 * s).toFixed(1));
      var lx = cx + (R + 22) * c, ly = cy + (R + 22) * s, anc = Math.abs(c) < .2 ? "middle" : c > 0 ? "start" : "end";
      lab += '<text x="' + lx.toFixed(1) + '" y="' + (ly + 4).toFixed(1) + '" text-anchor="' + anc + '" font-size="12" fill="#E5E1D8">' + esc(t(pl.n)) + ' <tspan fill="#F4A261" font-weight="700">' + pl.s + '</tspan></text>';
    });
    return '<svg viewBox="0 0 360 320" role="img" aria-label="' + esc(t(["Gráfico radar de los 6 pilares", "Radar chart of the 6 pillars"])) + '">' + grid + axes +
      '<polygon points="' + pts.join(" ") + '" fill="rgba(46,196,182,.22)" stroke="#2EC4B6" stroke-width="2"/>' +
      pts.map(function (p) { var q = p.split(","); return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="4" fill="#2EC4B6"/>'; }).join("") + lab + '</svg>';
  }
  function bars(data, max, color) {
    var h = 34, w = 360, lw = 78, rows = data.map(function (d, i) {
      var bw = Math.max(2, (w - lw - 44) * d[1] / max), y = i * h + 4, col = d[2] || color;
      return '<text x="0" y="' + (y + 16) + '" font-size="12" fill="#E5E1D8">' + esc(d[0]) + '</text>' +
        '<rect x="' + lw + '" y="' + y + '" width="' + (w - lw - 44) + '" height="22" rx="3" fill="#1a1a1a"/>' +
        '<rect x="' + lw + '" y="' + y + '" width="' + bw.toFixed(1) + '" height="22" rx="3" fill="' + col + '"/>' +
        '<text x="' + (w - 4) + '" y="' + (y + 16) + '" text-anchor="end" font-size="12" font-weight="700" fill="#F5F3EF">' + d[1] + '</text>';
    }).join("");
    return rows ? '<svg viewBox="0 0 ' + w + " " + (data.length * h + 6) + '" role="img">' + rows + '</svg>' : "";
  }
  function vitals() {
    // [label, valueText, pos 0..1, goodEnd, poorStart, aria]
    var V = [
      ["LCP", "4,1 s", "4.1 s", .82, .3, .6, ["Pintado del contenido principal. Bueno ≤ 2,5 s", "Main content paint. Good ≤ 2.5 s"]],
      ["CLS", "0,18", "0.18", .62, .3, .6, ["Estabilidad visual. Bueno ≤ 0,1", "Visual stability. Good ≤ 0.1"]],
      ["TTFB", "0,9 s", "0.9 s", .46, .3, .6, ["Respuesta del servidor. Bueno ≤ 0,8 s", "Server response. Good ≤ 0.8 s"]]
    ];
    return V.map(function (v) {
      var val = lang === "es" ? v[1] : v[2], pos = (v[3] * 100).toFixed(0);
      var nm = v[0];
      return '<div class="vt"><div class="vh"><b>' + nm + '</b><span>' + esc(t(v[6])) + '</span><strong>' + val + '</strong></div>' +
        '<div class="vb" role="img" aria-label="' + nm + ' ' + val + '"><i style="width:30%;background:#7fb59a"></i><i style="width:30%;background:#F4A261"></i><i style="width:40%;background:#d98c7d"></i><u style="left:' + pos + '%"></u></div></div>';
    }).join("");
  }
  function donut() {
    var c = { h: 0, m: 0, l: 0 }; FIND.forEach(function (f) { c[f[0]]++; });
    var tot = FIND.length, r = 46, C = 2 * Math.PI * r, off = 0, arcs = "";
    [["h", "#d98c7d"], ["m", "#F4A261"], ["l", "#7fb59a"]].forEach(function (s) {
      var len = C * c[s[0]] / tot;
      arcs += '<circle r="' + r + '" cx="60" cy="60" fill="none" stroke="' + s[1] + '" stroke-width="16" stroke-dasharray="' + len.toFixed(1) + " " + (C - len).toFixed(1) + '" stroke-dashoffset="' + (-off).toFixed(1) + '" transform="rotate(-90 60 60)"/>';
      off += len;
    });
    var lg = [["h", "#d98c7d"], ["m", "#F4A261"], ["l", "#7fb59a"]].map(function (s) {
      return '<li><i style="background:' + s[1] + '"></i>' + t(SEVN[s[0]]) + ' <b>' + c[s[0]] + '</b></li>';
    }).join("");
    return '<div class="dn"><svg viewBox="0 0 120 120" role="img" aria-label="' + esc(t(["Hallazgos por prioridad", "Findings by priority"])) + '" style="max-width:150px">' + arcs +
      '<text x="60" y="66" text-anchor="middle" font-size="26" fill="#F5F3EF" font-family="Fraunces,serif">' + tot + '</text></svg><ul class="lg">' + lg + '</ul></div>';
  }

  /* ---------- report ---------- */
  function buildReport() {
    var now = new Date();
    var ds = now.toLocaleDateString(lang === "es" ? "es-ES" : "en-US", { day: "2-digit", month: "long", year: "numeric" });
    var C = 2 * Math.PI * 62, label = OVERALL >= 70 ? ["Por encima del promedio", "Above average"] : OVERALL >= 50 ? ["En la media del sector: hay espacio claro de mejora", "At the sector average: clear room to improve"] : ["Por debajo del promedio", "Below average"];
    var h = '';
    h += '<div class="r-head fade"><div><p class="eyebrow">' + t(["Reporte ·", "Report ·"]) + ' ' + ds + '</p><h2 id="rep-title">' + t(["Diagnóstico de ejemplo: Panadería Alba", "Sample diagnosis: Alba Bakery"]) + '</h2>' +
      '<p class="r-url">' + SITE + '</p><p class="r-stamp">' + t(["Negocio y datos ficticios · generado en el navegador", "Fictional business and data · generated in the browser"]) + '</p></div>' +
      '<div class="overall"><div class="ring"><svg viewBox="0 0 150 150" aria-hidden="true"><circle class="tr" cx="75" cy="75" r="62" fill="none" stroke-width="12"/><circle class="fg" id="ring-fg" cx="75" cy="75" r="62" fill="none" stroke-width="12" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + C.toFixed(1) + '"/></svg>' +
      '<div class="n" aria-label="' + OVERALL + ' / 100"><span>' + OVERALL + '<small>/100</small></span></div></div><div><div class="l">' + t(["Score general", "Overall score"]) + '</div><div class="r">' + t(label) + '</div></div></div></div>';

    h += '<div class="summary"><span class="lab">' + t(["Resumen ejecutivo", "Executive summary"]) + '</span><p>' +
      t(["«Panadería Alba tiene una base local sólida y buena presencia en Instagram, pero pierde pedidos por una web lenta en móvil, sin llamada a la acción visible y con datos de contacto inconsistentes. Tres arreglos de bajo esfuerzo mueven la mayor parte del score.»",
        "“Alba Bakery has a solid local base and a good Instagram presence, but loses orders to a slow mobile site, no visible call to action and inconsistent contact details. Three low-effort fixes move most of the score.”"]) +
      '</p><div class="acts"><button class="ghost" id="b-copy" type="button">' + t(["Copiar scores", "Copy scores"]) + '</button><button class="ghost" id="b-print" type="button">' + t(["Imprimir / guardar PDF", "Print / save as PDF"]) + '</button><span class="sr" id="copy-live" role="status" aria-live="polite"></span></div></div>';

    h += '<div class="sec"><h3>' + t(["Top 3 acciones de mayor impacto", "Top 3 highest-impact actions"]) + '</h3><p class="sub">' + t(["Ordenadas por impacto estimado frente al esfuerzo.", "Ordered by estimated impact versus effort."]) + '</p><ol class="prio">' +
      TOP.map(function (x) { return '<li><div><b>' + t(x[0]) + '</b><span>' + t(x[1]) + '</span></div></li>'; }).join("") + '</ol></div>';

    h += '<div class="grid2"><div class="panel"><h4>' + t(["Perfil de los 6 pilares", "6-pillar profile"]) + '</h4><p class="cap">' + t(["Cuanto más cerca del borde, mejor.", "The closer to the edge, the better."]) + '</p>' + radar() + '</div>' +
      '<div class="panel"><h4>' + t(["Frente a la competencia", "Versus competition"]) + '</h4><p class="cap">' + t(["Score general; competidores ficticios de referencia.", "Overall score; fictional benchmark competitors."]) + '</p>' +
      bars([[t(["Panadería Alba", "Alba Bakery"]), OVERALL, "#2EC4B6"], [t(["Competidor A", "Competitor A"]), 71, "#4a4a48"], [t(["Competidor B", "Competitor B"]), 63, "#4a4a48"], [t(["Competidor C", "Competitor C"]), 48, "#4a4a48"]], 100, "#4a4a48") +
      '<p class="cap" style="margin-top:14px">' + t(["Palabras por página (contenido)", "Words per page (content)"]) + '</p>' +
      bars([[t(["Inicio", "Home"]), 180, "#F4A261"], [t(["Menú", "Menu"]), 60, "#d98c7d"], [t(["Nosotros", "About"]), 420, "#7fb59a"], [t(["Pedidos", "Orders"]), 90, "#d98c7d"], [t(["Blog", "Blog"]), 0, "#d98c7d"]], 450, "#F4A261") + '</div></div>';

    h += '<div class="sec"><h3>' + t(["Los 6 pilares", "The 6 pillars"]) + '</h3><p class="sub">' + t(["Puntaje de 0 a 100 con la lectura y las mejoras principales de cada uno.", "A 0–100 score with the reading and main improvements for each."]) + '</p><div class="pillars">' +
      PIL.map(function (p, i) {
        return '<article class="pillar"><div class="ix">0' + (i + 1) + ' / 06</div><h4>' + t(p.n) + '</h4><div class="ps">' + t(p.sub) + '</div>' +
          '<div class="psc"><span class="v ' + tone(p.s) + '">' + p.s + '</span><span class="m">/ 100</span><span class="badge ' + tone(p.s) + '">' + badge(p.s) + '</span></div>' +
          '<div class="bar"><i class="' + tone(p.s) + '" data-w="' + p.s + '"></i></div><p>' + t(p.fb) + '</p><ul>' + p.im.map(function (m) { return '<li>' + t(m) + '</li>'; }).join("") + '</ul></article>';
      }).join("") + '</div></div>';

    h += '<div class="grid2"><div class="panel"><h4>' + t(["Rendimiento web", "Web performance"]) + '</h4><p class="cap">' + t(["Core Web Vitals en móvil (simulados). Verde = bueno, naranja = mejorable, rojo = pobre.", "Mobile Core Web Vitals (simulated). Green = good, orange = needs work, red = poor."]) + '</p><div class="vts">' + vitals() + '</div></div>' +
      '<div class="panel"><h4>' + t(["Hallazgos por prioridad", "Findings by priority"]) + '</h4><p class="cap">' + t(["10 hallazgos en total.", "10 findings in total."]) + '</p>' + donut() + '</div></div>';

    h += '<div class="sec"><h3>' + t(["Redes sociales", "Social media"]) + '</h3><p class="sub">' + t(["Datos públicos (ficticios) por plataforma.", "Public (fictional) data per platform."]) + '</p><div class="soc">' +
      SOC.map(function (s) {
        var found = s[4];
        return '<div><b>' + s[0] + '</b><span class="muted" style="font-size:13px">' + esc(s[1]) + '</span>' +
          (found ? '<div class="f">' + (lang === "es" ? s[2] : s[3]) + ' <small style="display:inline">' + t(["seguidores", "followers"]) + '</small></div><span class="tag ok">' + t(["✓ Activo", "✓ Active"]) + '</span> ' + '<span class="tag ' + (s[5] ? "ok" : "warn") + '">' + (s[5] ? t(["Enlazado desde la web", "Linked from site"]) : t(["No enlazado", "Not linked"])) + '</span>'
            : '<div class="f">—</div><span class="tag bad">' + t(["✗ No encontrado", "✗ Not found"]) + '</span>') + '</div>';
      }).join("") + '</div></div>';

    h += '<div class="sec"><h3>' + t(["Hallazgos priorizados", "Prioritized findings"]) + '</h3><p class="sub">' + t(["Cada hallazgo indica pilar, impacto y esfuerzo estimados.", "Each finding lists pillar, estimated impact and effort."]) + '</p><div class="find">' +
      FIND.map(function (f) {
        return '<article class="fi ' + f[0] + '"><div class="sev" aria-hidden="true"></div><div class="bd"><h5>' + t(f[2]) + '</h5><div class="meta"><span><b>' + t(SEVN[f[0]]) + '</b></span><span>' + t(["Pilar", "Pillar"]) + ': <b>' + t(PIL[f[1]].n) + '</b></span><span>' + t(["Impacto", "Impact"]) + ': <b>' + t(f[5]) + '</b></span><span>' + t(["Esfuerzo", "Effort"]) + ': <b>' + t(f[6]) + '</b></span></div><p>' + t(f[3]) + '</p><p class="fx"><strong>' + t(["Solución", "Fix"]) + ' → </strong>' + t(f[4]) + '</p></div></article>';
      }).join("") + '</div></div>';

    h += '<div class="sec"><h3>' + t(["Plan de recomendaciones", "Recommendation plan"]) + '</h3><p class="sub">' + t(["Una hoja de ruta a 90 días, de lo rápido a lo estructural.", "A 90-day roadmap, from quick wins to structural work."]) + '</p><div class="road">' +
      ROAD.map(function (r) { return '<div><div class="when">' + t(r[0]) + '</div><h4>' + t(r[1]) + '</h4><ul>' + r[2].map(function (x) { return '<li>' + t(x) + '</li>'; }).join("") + '</ul></div>'; }).join("") + '</div></div>';

    h += '<details class="data"><summary>' + t(["Ver datos técnicos verificables", "View verifiable technical data"]) + '</summary><div class="tw"><table><thead><tr><th>' + t(["Dato técnico", "Technical item"]) + '</th><th>' + t(["Valor medido", "Measured value"]) + '</th></tr></thead><tbody>' +
      RAW.map(function (r) { return '<tr><td>' + t([r[0], r[1]]) + '</td><td class="' + r[2] + '">' + t(r[3]) + '</td></tr>'; }).join("") + '</tbody></table></div></details>';

    h += '<div class="bridge"><div><h3>' + t(["Convertimos este diagnóstico en resultados.", "We turn this diagnosis into results."]) + '</h3><p>' + t(["En la herramienta real, este es el punto donde el equipo propone un plan a medida. Aquí termina la demo: ningún dato fue enviado.", "In the real tool, this is where the team proposes a tailored plan. The demo ends here: no data was sent."]) + '</p></div><a class="primary" href="../../">' + t(["Volver al portfolio", "Back to the portfolio"]) + '</a></div>' +
      '<p class="disc">' + t(["Demo con datos ficticios — hecha por Daniel Cantor. Contacto de ejemplo: (407) 555-0142 · hola@example.com", "Demo with fictional data — made by Daniel Cantor. Sample contact: (407) 555-0142 · hola@example.com"]) + '</p>';
    return h;
  }

  /* ---------- flow ---------- */
  var rep = $("#screen-report"), form = $("#screen-form"), load = $("#screen-load"), timers = [], shown = "form";

  function setStep(n) {
    ["st1", "st2", "st3"].forEach(function (id, i) { var e = $("#" + id); e.className = i + 1 < n ? "done" : i + 1 === n ? "on" : ""; });
  }
  function show(which) {
    shown = which;
    form.hidden = which !== "form"; load.hidden = which !== "load"; rep.hidden = which !== "report";
    $("#reset").hidden = which === "form";
    setStep(which === "form" ? 1 : which === "load" ? 2 : 3);
    window.scrollTo(0, 0);
  }
  function renderReport() {
    rep.innerHTML = buildReport();
    var C = 2 * Math.PI * 62, fg = $("#ring-fg");
    var go = function () { if (fg) fg.style.strokeDashoffset = (C * (1 - OVERALL / 100)).toFixed(1); rep.querySelectorAll(".bar i").forEach(function (b) { b.style.width = b.getAttribute("data-w") + "%"; }); };
    if (reduce) { fg.style.transition = "none"; go(); } else { requestAnimationFrame(function () { requestAnimationFrame(go); }); }
    $("#b-print").onclick = function () { window.print(); };
    $("#b-copy").onclick = function () {
      var txt = PIL.map(function (p) { return t(p.n) + ": " + p.s + "/100"; }).join("\n") + "\n" + t(["General", "Overall"]) + ": " + OVERALL + "/100";
      var done = function () { $("#copy-live").textContent = t(["Scores copiados", "Scores copied"]); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, done); else done();
    };
  }
  function run() {
    timers.forEach(clearTimeout); timers = [];
    show("load");
    var ol = $("#lsteps"), bar = $("#prog-bar"), pb = $(".prog"), live = $("#live");
    ol.innerHTML = STAGES.map(function (s) { var x = s[lang === "es" ? 0 : 1]; return '<li><span class="mk"></span><div><b>' + x[0] + '</b><span>' + x[1] + '</span></div></li>'; }).join("");
    var items = ol.querySelectorAll("li"), n = items.length, per = reduce ? 0 : 400;
    function set(i) {
      items.forEach(function (li, j) { li.className = j < i ? "done" : j === i ? "act" : ""; });
      var pct = Math.round(i / n * 100); bar.style.width = pct + "%"; pb.setAttribute("aria-valuenow", pct);
      if (i < n) live.textContent = items[i].querySelector("b").textContent;
    }
    if (reduce) { set(n); finish(); return; }
    for (var i = 0; i <= n; i++) (function (k) { timers.push(setTimeout(function () { set(k); if (k === n) timers.push(setTimeout(finish, 250)); }, k * per)); })(i);
    function finish() { renderReport(); show("report"); rep.setAttribute("tabindex", "-1"); rep.focus({ preventScroll: true }); live.textContent = t(["Reporte listo", "Report ready"]); }
  }

  $("#form").addEventListener("submit", function (e) { e.preventDefault(); run(); });
  $("#reset").addEventListener("click", function () { timers.forEach(clearTimeout); show("form"); $("#url").focus(); });
  function setLang(l) {
    lang = l; applyUI();
    if (shown === "report") renderReport();
  }
  $("#l-es").addEventListener("click", function () { setLang("es"); });
  $("#l-en").addEventListener("click", function () { setLang("en"); });
  if (/^en/i.test(navigator.language || "") ) { lang = "en"; }
  applyUI();
})();
