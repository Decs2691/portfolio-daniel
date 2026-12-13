/* ── Language toggle ── */
const i18n = {
  en: {
    'nav-about':'About','nav-projects':'Projects','nav-contact':'Contact',
    'nav-cv':'CV &darr;',
    'hero-tag':'Portfolio 2026',
    'hero-ai':'<span class="neon">AI</span> &amp; automation for marketing that scales.',
    'hero-desc':"Digital Marketing Strategist &amp; Growth Specialist. 6+ years turning data into measurable growth &mdash; paid media, SEO, and AI automation that actually scales.",
    'hero-btn1':'View Projects &rarr;','hero-btn2':'Download Resume &darr;','hero-btn3':'Get in Touch',
    'hero-float':"HI, I'M DANIEL! A DIGITAL MARKETING<br />STRATEGIST &amp; GROWTH SPECIALIST<br />BASED IN KISSIMMEE, FL.",
    'about-label':'01 / About','about-title':'About<br /><em>Daniel</em>',
    'bio-p1':"I'm Daniel Cantor, a <strong>results-driven Digital Marketing Strategist</strong> with 6+ years building growth systems that actually move the needle.",
    'bio-p2':'My work spans <strong>Meta Ads, Google Ads, SEO, email marketing, CRM, and Shopify e-commerce</strong>. I integrate AI and automation tools to build scalable workflows that multiply output without multiplying headcount.',
    'bio-p3':'Currently based in <strong>Kissimmee, FL</strong> &mdash; EAD Holder, no sponsorship required.',
    'ms1-lbl':'Started','ms1-sub':'Marketing career','ms2-lbl':'Built','ms2-sub':'C&amp;G Audit SaaS','ms3-lbl':'Today','ms3-sub':'Open to remote',
    'stat1':'Years of experience in paid media, SEO &amp; e-commerce','stat2':'CPA reduction achieved at Cantor &amp; Gonz&aacute;lez SAS',
    'stat3':'Conversion rate improvement at Red Arrow Inn','stat4':'Social media engagement growth in 3 months',
    'projects-label':'02 / Projects','projects-title':'Featured<br /><em>projects</em>','projects-note':'A FEATURED SELECTION.<br />WORK FROM THE LAST 6 YEARS',
    'exp-label':'03 / Experience',
    'exp-role1':'Freelance Digital Marketing &amp; E-commerce','exp-co1':'Independent Projects',
    'exp-pts1':'<li><strong>Soul Candle (Shopify):</strong> End-to-end store development &mdash; UX/UI, SEO, Meta &amp; Google Ads with full pixel and catalog configuration.</li><li><strong>Col Ventures Group (SaaS):</strong> Built a digital auditing tool using React and Claude API that scores websites /100 across key marketing areas.</li><li><strong>The Lord of the Groom (Social &amp; Content):</strong> Full social media management for a luxury mobile pet grooming brand &mdash; content strategy, video production, brand voice and Meta Ads.</li><li><strong>Job Search Agent (n8n):</strong> Automated workflow scraping 5+ remote job boards, scoring via Claude API and delivering a daily email digest.</li>',
    'exp-role2':'Marketing Lead &amp; Front Desk Operations','exp-co2':'Red Arrow Inn &amp; Suites &middot; Montrose, CO',
    'exp-pts2':'<li>Local SEO + paid media boosted direct bookings 25% and web traffic 30%.</li><li>Meta &amp; Google Ads with full-funnel tracking: 18% conversion gain, 12% cost reduction.</li><li>Social presence from zero: 40% follower growth, 35% engagement in 3 months.</li>',
    'exp-role3':'Operations &amp; Marketing Strategy Manager','exp-co3':'Cantor &amp; Gonz&aacute;lez SAS &middot; Colombia',
    'exp-pts3':'<li>Reduced CPA by 40% while maintaining lead quality across paid media.</li><li>CRM &amp; email workflows achieving 85% participant retention rate.</li><li>Two new service launches generating 35% additional revenue.</li><li>22% productivity improvement through AI tools and automation.</li>',
    'exp-role4':'Driver / Logistics Associate','exp-co4':'LLM Delivery &ndash; Amazon &middot; Kissimmee, FL',
    'exp-pts4':'<li>Managing high-volume daily delivery operations (250&ndash;300 packages/day) while actively pursuing remote digital marketing opportunities.</li>',
    'skills-label':'04 / Skills','skills-title':'What I<br /><em>know</em>',
    'sk1-lbl':'Paid Media','sk2-lbl':'SEO &amp; Content','sk3-lbl':'E-Commerce','sk4-lbl':'Email &amp; CRM','sk5-lbl':'AI &amp; Automation','sk6-lbl':'Strategy &amp; Ops',
    'contact-title':"Let's<br /><em>work</em><br />together",
    'contact-desc':'Open to remote digital marketing, growth, or operations roles. No sponsorship required &mdash; EAD holder based in Florida.',
    'info-location-lbl':'Location','info-phone-lbl':'Phone','info-status-lbl':'Status','info-langs-lbl':'Languages','info-edu-lbl':'Education','info-certs-lbl':'Certs',
    'find-me':'Find me on','foot-copy':'&copy; 2026 Daniel Cantor &middot; Digital Marketing Strategist',
    'cf-name':'Your name','cf-email':'Email','cf-msg':'Message','cf-send':'Send message →','cf-ok':'Message sent! I\'ll get back to you soon.',
    /* Grid de trabajos y vista de detalle (hito 2) */
    'nav-trabajos':'Work',
    'trab-label':'Selected work','trab-title':'Things I<br /><em>make</em>',
    'trab-intro':'Videos, websites and apps I have made: real projects, demos and concepts, each one clearly labeled.',
    'trab-filtros-aria':'Filter work by type','filtro-todo':'All','filtro-video':'Video','filtro-web':'Web','filtro-apps':'Apps',
    'trab-estado':'Showing {n} of {t} projects',
    'trab-mas':'See more of my work on Instagram',
    'trab-escribe':'Have a project in mind? <a href="#contact">Write to me</a> by email or on social media.',
    'tipo-video':'Video','tipo-web':'Website','tipo-app':'App',
    'etiqueta-real':'Real','etiqueta-demo':'Demo','etiqueta-concepto':'Concept',
    'tarjeta-ver':'View details',
    'det-que':'What it is','det-hizo':'What I did','det-herr':'Tools','det-ia':'AI','det-cerrar':'Close',
    'det-vista-aria':'Preview size','det-escritorio':'Desktop','det-celular':'Mobile',
    'det-pestana':'Open in new tab &#x2197;','det-iframe-titulo':'Demo preview: {t}',
    'det-demo-pronto':'Demo in preparation. It will be available here soon.',
    'det-video-pronto':'The full video will play here soon.',
    'det-ver-enlace':'Visit &#x2197;','det-ver-caso':'View client case','det-contacto':'Let&rsquo;s talk about your project',
    'det-mas-insta':'More on Instagram @soydandandan &#x2197;',
    /* Secciones de siempre (hito 5) */
    'casos-label':'Client cases','casos-title':'Client<br /><em>cases</em>',
    'caso-ver-demo':'See the demo in Work &rarr;',
    'caso-ver-video1':'See the Persian cat reel &rarr;','caso-ver-video2':'See the groomer and baby reel &rarr;',
    'contact-cv':'Download CV',
    'cf-err':'Something went wrong and your message was not sent. Please try again or email me directly.',
    /* Paquete A: etiquetas numeradas 01-06 (los textos v1 "01 / About"... siguen en el HTML, ocultos) y titular de Experience */
    'about-label-n':'About','exp-label-n':'Experience','skills-label-n':'Skills','contact-label':'Contact',
    'exp-title':'Where I&rsquo;ve<br /><em>worked</em>',
    /* Contacto, pastillas, fechas y atributos (placeholder, aria-label): sin texto suelto en el otro idioma */
    'pill-prompt':'Prompt Engineering',
    'pill-wf':'Workflow Automation',
    'pill-track':'Campaign Tracking',
    'pill-onpage':'On-Page SEO',
    'pill-kw':'Keyword Research',
    'pill-content':'Content Strategy',
    'pill-leads':'Lead Generation',
    'pill-funnel':'Funnel Optimization',
    'pill-shop':'Shopify (end-to-end)',
    'pill-cro':'Conversion Optimization',
    'pill-ab':'A/B Testing',
    'pill-cat':'Product Catalog',
    'pill-email':'Email Marketing',
    'pill-crm':'CRM Systems',
    'pill-auto':'Automation Workflows',
    'pill-seg':'List Segmentation',
    'pill-proc':'Process Optimization',
    'pill-team':'Team Leadership',
    'pill-kpi':'KPI Reporting',
    'pill-mkt':'Market Analysis',
    'c-live':'C&amp;G Audit &mdash; Live Project',
    'info-status-val':'EAD Holder &mdash; No Sponsorship Required',
    'info-langs-val':'Spanish (Native) &middot; English (Professional)',
    'info-edu-val':'B.Sc. International Trade &mdash; Univ. Cooperativa de Colombia',
    'about-email':'EMAIL',
    'about-linkedin':'LINKEDIN',
    'about-cg':'CG AUDIT (LIVE)',
    'scroll':'Scroll','intro-saltar':'Tap to skip',
    'exp-date2':'May 2024 &mdash;<br />Apr 2025',
    'exp-date3':'Jun 2018 &mdash;<br />Dec 2023',
    'exp-date4':'May 2025 &mdash;<br />Present',
    'tag-ops':'Operations',
    'tag-log':'Logistics',
    'tag-ai':'AI',
    'a-ph-name':'John Smith',
    'a-ph-email':'john@company.com',
    'a-ph-msg':'Tell me about your project...',
    'a-form-aria':'Contact form',
    'a-cerrar':'Close',
    'a-vista':'Preview size',
    /* Hito 6: metas de la pagina (titulo, descripcion, Open Graph y Twitter); setLang las aplica via aplicarMetas() */
    'meta-title':'Daniel Cantor — Digital Marketing Strategist',
    'meta-desc':'Daniel Cantor — Digital Marketing Strategist with 6+ years in paid media, SEO and AI automation. Based in Florida, EAD holder. Available for remote roles.',
    'meta-og-desc':'6+ years driving measurable growth with Meta Ads, Google Ads, SEO, CRM and AI automation. Available for remote roles.',
    'meta-tw-desc':'6+ years driving measurable growth with Meta Ads, Google Ads, SEO, CRM and AI automation.',
  },
  es: {
    'nav-about':'Sobre m&iacute;','nav-projects':'Proyectos','nav-contact':'Contacto',
    'nav-cv':'CV &darr;',
    'hero-tag':'Portfolio 2026',
    'hero-ai':'<span class="neon">IA</span> y automatizaci&oacute;n para un marketing que escala.',
    'hero-desc':'Estratega de Marketing Digital y Especialista en Crecimiento. +6 a&ntilde;os convirtiendo datos en resultados reales &mdash; pauta digital, SEO y automatizaci&oacute;n con IA que escala de verdad.',
    'hero-btn1':'Ver Proyectos &rarr;','hero-btn2':'Descargar CV &darr;','hero-btn3':'Cont&aacute;ctame',
    'hero-float':'&iexcl;HOLA, SOY DANIEL! ESTRATEGA DE MARKETING<br />DIGITAL Y ESPECIALISTA EN CRECIMIENTO<br />BASADO EN KISSIMMEE, FL.',
    'about-label':'01 / Sobre m&iacute;','about-title':'Sobre<br /><em>Daniel</em>',
    'bio-p1':'Soy Daniel Cantor, <strong>Estratega de Marketing Digital orientado a resultados</strong>, con +6 a&ntilde;os construyendo sistemas de crecimiento que realmente generan impacto.',
    'bio-p2':'Mi trabajo abarca <strong>Meta Ads, Google Ads, SEO, email marketing, CRM y e-commerce con Shopify</strong>. Integro herramientas de IA y automatizaci&oacute;n para construir flujos escalables que multiplican el output sin aumentar el headcount.',
    'bio-p3':'Actualmente en <strong>Kissimmee, FL</strong> &mdash; EAD Holder, no requiero patrocinio.',
    'ms1-lbl':'Inicio','ms1-sub':'Carrera en marketing','ms2-lbl':'Constru&iacute;','ms2-sub':'C&amp;G Audit SaaS','ms3-lbl':'Hoy','ms3-sub':'Disponible remoto',
    'stat1':'A&ntilde;os de experiencia en pauta digital, SEO y e-commerce','stat2':'Reducci&oacute;n de CPA en Cantor &amp; Gonz&aacute;lez SAS',
    'stat3':'Mejora en tasa de conversi&oacute;n en Red Arrow Inn','stat4':'Crecimiento en engagement en redes sociales en 3 meses',
    'projects-label':'02 / Proyectos','projects-title':'Proyectos<br /><em>destacados</em>','projects-note':'UNA SELECCI&Oacute;N DESTACADA.<br />TRABAJO DE LOS &Uacute;LTIMOS 6 A&Ntilde;OS',
    'exp-label':'03 / Experiencia',
    'exp-role1':'Marketing Digital Freelance y E-commerce','exp-co1':'Proyectos Independientes',
    'exp-pts1':'<li><strong>Soul Candle (Shopify):</strong> Desarrollo completo de tienda &mdash; UX/UI, SEO, Meta Ads y Google Ads con pixel y cat&aacute;logo.</li><li><strong>Col Ventures Group (SaaS):</strong> Herramienta de auditor&iacute;a digital con React y Claude API que eval&uacute;a sitios web /100 en &aacute;reas clave de marketing.</li><li><strong>The Lord of the Groom (Social &amp; Content):</strong> Gesti&oacute;n completa de redes sociales para marca de grooming m&oacute;vil de lujo &mdash; estrategia de contenido, producci&oacute;n de video, voz de marca y Meta Ads.</li><li><strong>Agente de B&uacute;squeda (n8n):</strong> Flujo automatizado que rastrea 5+ bolsas de trabajo, puntu&oacute;a ofertas con Claude API y env&iacute;a un resumen diario por correo.</li>',
    'exp-role2':'L&iacute;der de Marketing y Operaciones','exp-co2':'Red Arrow Inn &amp; Suites &middot; Montrose, CO',
    'exp-pts2':'<li>SEO local + pauta digital: +25% reservas directas y +30% tr&aacute;fico web.</li><li>Meta &amp; Google Ads con seguimiento full-funnel: +18% conversi&oacute;n, -12% costos.</li><li>Presencia social de cero: 40% crecimiento de seguidores, 35% engagement en 3 meses.</li>',
    'exp-role3':'Gerente de Operaciones y Estrategia de Marketing','exp-co3':'Cantor &amp; Gonz&aacute;lez SAS &middot; Colombia',
    'exp-pts3':'<li>Reducci&oacute;n del CPA en un 40% manteniendo la calidad de leads.</li><li>Flujos de CRM y email con 85% de retenci&oacute;n de participantes.</li><li>Dos nuevos lanzamientos generaron 35% de ingresos adicionales.</li><li>22% de mejora en productividad mediante IA y automatizaci&oacute;n.</li>',
    'exp-role4':'Conductor / Asociado de Log&iacute;stica','exp-co4':'LLM Delivery &ndash; Amazon &middot; Kissimmee, FL',
    'exp-pts4':'<li>Gesti&oacute;n de operaciones de entrega de alto volumen (250&ndash;300 paquetes/d&iacute;a) mientras busco activamente oportunidades remotas en marketing digital.</li>',
    'skills-label':'04 / Habilidades','skills-title':'Lo que<br /><em>s&eacute; hacer</em>',
    'sk1-lbl':'Pauta Digital','sk2-lbl':'SEO y Contenido','sk3-lbl':'E-Commerce','sk4-lbl':'Email y CRM','sk5-lbl':'IA y Automatizaci&oacute;n','sk6-lbl':'Estrategia y Operaciones',
    'contact-title':'Trabajemos<br /><em>juntos</em>',
    'contact-desc':'Disponible para roles remotos en marketing digital, crecimiento u operaciones. Sin necesidad de patrocinio &mdash; EAD Holder en Florida.',
    'info-location-lbl':'Ubicaci&oacute;n','info-phone-lbl':'Tel&eacute;fono','info-status-lbl':'Estado','info-langs-lbl':'Idiomas','info-edu-lbl':'Educaci&oacute;n','info-certs-lbl':'Certificaciones',
    'find-me':'Encu&eacute;ntrame en','foot-copy':'&copy; 2026 Daniel Cantor &middot; Estratega de Marketing Digital',
    'cf-name':'Tu nombre','cf-email':'Email','cf-msg':'Mensaje','cf-send':'Enviar mensaje →','cf-ok':'¡Mensaje enviado! Te responder&eacute; pronto.',
    /* Grid de trabajos y vista de detalle (hito 2) */
    'nav-trabajos':'Trabajos',
    'trab-label':'Trabajos seleccionados','trab-title':'Lo que<br /><em>hago</em>',
    'trab-intro':'Videos, sitios web y apps que he hecho: proyectos reales, demos y conceptos, cada uno con su etiqueta.',
    'trab-filtros-aria':'Filtrar trabajos por tipo','filtro-todo':'Todo','filtro-video':'Video','filtro-web':'Web','filtro-apps':'Apps',
    'trab-estado':'Mostrando {n} de {t} trabajos',
    'trab-mas':'Mira m&aacute;s de mi trabajo en Instagram',
    'trab-escribe':'&iquest;Tienes un proyecto en mente? <a href="#contact">Escr&iacute;beme</a> por correo o redes.',
    'tipo-video':'Video','tipo-web':'Sitio web','tipo-app':'App',
    'etiqueta-real':'Real','etiqueta-demo':'Demo','etiqueta-concepto':'Concepto',
    'tarjeta-ver':'Ver detalle',
    'det-que':'Qu&eacute; es','det-hizo':'Qu&eacute; hice','det-herr':'Herramientas','det-ia':'IA','det-cerrar':'Cerrar',
    'det-vista-aria':'Tama&ntilde;o de la vista','det-escritorio':'Escritorio','det-celular':'Celular',
    'det-pestana':'Abrir en pesta&ntilde;a nueva &#x2197;','det-iframe-titulo':'Vista de la demo: {t}',
    'det-demo-pronto':'Demo en preparaci&oacute;n. Muy pronto estar&aacute; disponible aqu&iacute;.',
    'det-video-pronto':'Muy pronto el video completo se ver&aacute; aqu&iacute;.',
    'det-ver-enlace':'Visitar &#x2197;','det-ver-caso':'Ver caso de cliente','det-contacto':'Hablemos de tu proyecto',
    'det-mas-insta':'M&aacute;s en Instagram @soydandandan &#x2197;',
    /* Secciones de siempre (hito 5) */
    'casos-label':'Casos de cliente','casos-title':'Casos de<br /><em>cliente</em>',
    'caso-ver-demo':'Ver la demo en Trabajos &rarr;',
    'caso-ver-video1':'Ver el reel de la gata persa &rarr;','caso-ver-video2':'Ver el reel del groomer y el beb&eacute; &rarr;',
    'contact-cv':'Descargar CV',
    'cf-err':'Algo sali&oacute; mal y tu mensaje no se envi&oacute;. Int&eacute;ntalo de nuevo o escr&iacute;beme directamente por correo.',
    /* Paquete A: etiquetas numeradas 01-06 (los textos v1 "01 / About"... siguen en el HTML, ocultos) y titular de Experience */
    'about-label-n':'Sobre m&iacute;','exp-label-n':'Experiencia','skills-label-n':'Habilidades','contact-label':'Contacto',
    'exp-title':'D&oacute;nde he<br /><em>trabajado</em>',
    /* Contacto, pastillas, fechas y atributos (placeholder, aria-label): sin texto suelto en el otro idioma */
    'pill-prompt':'Ingeniería de prompts',
    'pill-wf':'Automatización de flujos',
    'pill-track':'Seguimiento de campañas',
    'pill-onpage':'SEO on-page',
    'pill-kw':'Investigación de palabras clave',
    'pill-content':'Estrategia de contenido',
    'pill-leads':'Generación de leads',
    'pill-funnel':'Optimización de embudos',
    'pill-shop':'Shopify (de principio a fin)',
    'pill-cro':'Optimización de conversión',
    'pill-ab':'Pruebas A/B',
    'pill-cat':'Catálogo de productos',
    'pill-email':'Email marketing',
    'pill-crm':'Sistemas CRM',
    'pill-auto':'Flujos de automatización',
    'pill-seg':'Segmentación de listas',
    'pill-proc':'Optimización de procesos',
    'pill-team':'Liderazgo de equipos',
    'pill-kpi':'Reportes de KPIs',
    'pill-mkt':'Análisis de mercado',
    'c-live':'C&amp;G Audit &mdash; Proyecto en vivo',
    'info-status-val':'EAD Holder &mdash; No requiero patrocinio',
    'info-langs-val':'Espa&ntilde;ol (nativo) &middot; Ingl&eacute;s (profesional)',
    'info-edu-val':'Profesional en Comercio Internacional &mdash; Univ. Cooperativa de Colombia',
    'about-email':'CORREO',
    'about-linkedin':'LINKEDIN',
    'about-cg':'CG AUDIT (EN VIVO)',
    'scroll':'Desliza','intro-saltar':'Toca para saltar',
    'exp-date2':'May 2024 &mdash;<br />Abr 2025',
    'exp-date3':'Jun 2018 &mdash;<br />Dic 2023',
    'exp-date4':'May 2025 &mdash;<br />Actualidad',
    'tag-ops':'Operaciones',
    'tag-log':'Log&iacute;stica',
    'tag-ai':'IA',
    'a-ph-name':'Ana Gómez',
    'a-ph-email':'ana@empresa.com',
    'a-ph-msg':'Cuéntame sobre tu proyecto...',
    'a-form-aria':'Formulario de contacto',
    'a-cerrar':'Cerrar',
    'a-vista':'Tamaño de la vista',
    /* Hito 6: metas de la pagina (titulo, descripcion, Open Graph y Twitter); setLang las aplica via aplicarMetas() */
    'meta-title':'Daniel Cantor — Estratega de Marketing Digital',
    'meta-desc':'Daniel Cantor — Estratega de Marketing Digital con 6+ años en paid media, SEO y automatización con IA. Basado en Florida, EAD Holder. Disponible para roles remotos.',
    'meta-og-desc':'6+ años generando crecimiento medible con Meta Ads, Google Ads, SEO, CRM y automatización con IA. Disponible para roles remotos.',
    'meta-tw-desc':'6+ años generando crecimiento medible con Meta Ads, Google Ads, SEO, CRM y automatización con IA.',
  }
};

let currentLang = 'en';

function setLang(lang) {
  currentLang = lang;
  const dic = i18n[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dic && dic[key] != null) el.innerHTML = dic[key];
  });
  /* Atributos traducibles: data-i18n-attr="placeholder:clave;aria-label:otra-clave" (valores en texto plano) */
  document.querySelectorAll('[data-i18n-attr]').forEach(el => {
    el.getAttribute('data-i18n-attr').split(';').forEach(par => {
      const i = par.indexOf(':');
      if (i < 1) return;
      const attr = par.slice(0, i).trim(), key = par.slice(i + 1).trim();
      if (dic && dic[key] != null) el.setAttribute(attr, dic[key]);
    });
  });
  document.getElementById('btn-en').classList.toggle('active', lang === 'en');
  document.getElementById('btn-es').classList.toggle('active', lang === 'es');
}

/* Hito 2: avisa del cambio de idioma a los módulos que pintan texto con JavaScript
   (js/grid.js y js/detalle.js escuchan 'idioma-cambio'). setLang() de arriba no cambia. */
(function () {
  const setLangBase = setLang;
  setLang = function (lang) {
    setLangBase(lang);
    document.documentElement.lang = lang;
    aplicarMetas(lang);
    document.querySelectorAll('.ft-lang').forEach(b => {
      const activo = b.getAttribute('data-lang') === lang;
      b.classList.toggle('active', activo);
      b.setAttribute('aria-pressed', activo ? 'true' : 'false');
    });
    document.dispatchEvent(new CustomEvent('idioma-cambio', { detail: lang }));
  };

  /* Hito 6: <html lang>, <title> y metas (descripcion, Open Graph, Twitter) siguen al idioma.
     Los valores por defecto son los del HTML; aqui solo se cambian al pulsar ES/EN. */
  function aplicarMetas(lang) {
    const t = i18n[lang];
    if (!t) return;
    const poner = (sel, attr, clave) => {
      const el = document.querySelector(sel);
      if (el && t[clave]) el.setAttribute(attr, t[clave]);
    };
    if (t['meta-title']) document.title = t['meta-title'];
    poner('meta[name="description"]', 'content', 'meta-desc');
    poner('meta[property="og:title"]', 'content', 'meta-title');
    poner('meta[property="og:description"]', 'content', 'meta-og-desc');
    poner('meta[name="twitter:title"]', 'content', 'meta-title');
    poner('meta[name="twitter:description"]', 'content', 'meta-tw-desc');
  }
})();
