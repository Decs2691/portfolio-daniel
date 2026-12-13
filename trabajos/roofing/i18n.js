/* Kestrel Ridge Roofing · EN/ES language toggle. Vanilla JS, no requests. */
(function(){'use strict';
var d=document,de=d.documentElement,KEY='lang';

/* exact English string -> Spanish */
var D={
/* alert bar, header */
"Skip to content":"Ir al contenido",
"Storm damage? Priority response within 24 hours. Call":"¿Daños por tormenta? Respuesta prioritaria en 24 horas. Llame al",
"Kestrel Ridge Roofing, home":"Kestrel Ridge Roofing, inicio",
"Roofing · Central FL":"Techos · Florida Central",
"Main":"Principal","Services":"Servicios","Roof check":"Revisión","Process":"Proceso","Results":"Resultados","Reviews":"Reseñas","FAQ":"Preguntas",
"Free inspection":"Inspección gratis","Open menu":"Abrir menú","Close menu":"Cerrar menú","Language":"Idioma",
/* hero */
"Licensed & insured · Central Florida":"Con licencia y seguro · Florida Central",
"Roof repair, replacement and hurricane damage response by one in-house crew. Free inspection with drone photos, a straight written quote and a technician at your door within 24 hours.":"Reparación y reemplazo de techos, y respuesta a daños por huracán con un solo equipo propio. Inspección gratis con fotos de dron, una cotización escrita y clara, y un técnico en su puerta en 24 horas.",
"Book free inspection":"Agendar inspección gratis","Check my roof":"Revisar mi techo",
"Insurance claim help":"Ayuda con reclamos al seguro",
"Up to 160 mph wind-rated systems":"Sistemas certificados para vientos de hasta 160 mph",
"Written warranty":"Garantía por escrito",
"Clay tile roof with copper gutters (demo image)":"Techo de teja de barro con canalones de cobre (imagen demo)",
"Free drone inspection":"Inspección gratis con dron",
"Inspection report · Sample":"Informe de inspección · Muestra",
"Shingle condition":"Estado de las tejas","3 problem areas":"3 zonas con problemas","Flashing":"Tapajuntas","Sound":"En buen estado",
"Decking moisture":"Humedad en la base","Check":"Revisar","Est. time to fix":"Tiempo est. de reparación","1 day":"1 día",
"Free inspections":"Inspecciones gratis",
"Storm ready · 24-hour response · Central FL ·":"Listos para tormentas · 24 h · Florida Central ·","24-hour storm response":"Respuesta a tormentas en 24 horas",
"Class 4 impact-rated options":"Opciones Clase 4 resistentes al impacto","Insurance claim support":"Apoyo con reclamos al seguro",
"Written warranties":"Garantías por escrito","Magnet-swept cleanup":"Limpieza con barrido magnético",
/* services */
"What we fix & build":"Lo que reparamos y construimos",
"Shingle, tile, metal and flat roofs. One crew, one point of contact, one warranty.":"Techos de tejas asfálticas, teja, metal y planos. Un equipo, un solo contacto, una sola garantía.",
"Roof repair":"Reparación de techos",
"Leaks, lifted shingles, cracked tile, failed flashing. We find the real source, fix it and photograph the work.":"Goteras, tejas levantadas, teja agrietada, tapajuntas dañado. Encontramos el origen real, lo reparamos y fotografiamos el trabajo.",
"Roof replacement":"Reemplazo de techos",
"Full tear-off, new underlayment, flashing and your choice of shingle, tile or standing-seam metal, installed in one to three days.":"Retiro completo, nueva membrana base, tapajuntas y el material que usted elija: tejas asfálticas, teja o metal de junta alzada, instalado en uno a tres días.",
"Storm & hurricane damage":"Daños por tormentas y huracanes",
"Emergency tarping, damage documentation and claim support, so you’re covered tonight and rebuilt properly after.":"Lona de emergencia, documentación de daños y apoyo con el reclamo, para que esté protegido esta noche y reconstruido como debe ser después.",
"Inspections & care":"Inspecciones y mantenimiento",
"Free inspections with drone imagery and a plain-English report. Annual maintenance plans to extend roof life.":"Inspecciones gratis con imágenes de dron y un informe en lenguaje sencillo. Planes anuales de mantenimiento para alargar la vida del techo.",
"Also offered":"También ofrecemos",
"Shingle":"Tejas asfálticas","Tile":"Teja","Standing-seam metal":"Metal de junta alzada","Flat / TPO":"Plano / TPO","Gutters":"Canalones","Skylights":"Tragaluces","Attic ventilation":"Ventilación del ático",
"Architectural shingle roof (demo image)":"Techo de tejas arquitectónicas (imagen demo)",
"Clay tile roof (demo image)":"Techo de teja de barro (imagen demo)",
"Commercial flat roof (demo image)":"Techo plano comercial (imagen demo)",
"Architectural shingle":"Teja arquitectónica","Clay tile":"Teja de barro","Commercial flat":"Techo plano comercial",
/* roof check */
"Two-minute roof check":"Revisión del techo en dos minutos",
"Florida sun and storms are hard on roofing. Answer a few questions for a quick read on whether to watch, repair or plan a replacement. It’s a rough guide; a free inspection gives the real answer.":"El sol y las tormentas de Florida castigan los techos. Responda unas preguntas para tener una idea rápida de si conviene vigilar, reparar o planear un reemplazo. Es solo una guía aproximada; una inspección gratis le da la respuesta real.",
"Roof age":"Edad del techo","Roof type":"Tipo de techo",
"Asphalt shingle":"Tejas asfálticas","Concrete / clay tile":"Teja de concreto / barro","Metal":"Metal",
"Any of these?":"¿Alguno de estos?",
"Ceiling stains or leaks":"Manchas de humedad o goteras en el cielo raso",
"Missing or curling shingles":"Tejas faltantes o enrolladas",
"Recent storm or hail":"Tormenta o granizo reciente",
"Granules in gutters":"Gránulos en los canalones",
"Gauge from healthy on the left to replace soon on the right":"Medidor: de sano a la izquierda a reemplazar pronto a la derecha",
"HEALTHY":"SANO","REPLACE":"REEMPLAZAR",
"Looking healthy":"Se ve en buen estado",
"Your roof is well within its expected life. Keep gutters clear and book a quick inspection after any major storm.":"Su techo está dentro de su vida útil esperada. Mantenga limpios los canalones y agende una inspección rápida después de cualquier tormenta fuerte.",
"Schedule an inspection":"Programe una inspección",
"Your roof is in its mid-life years. A free inspection can catch small issues before they become leaks.":"Su techo está en la mitad de su vida útil. Una inspección gratis puede detectar problemas pequeños antes de que se conviertan en goteras.",
"Repair soon":"Repare pronto",
"Wear and risk factors are adding up. Targeted repairs now can protect your ceilings and buy you time to plan.":"El desgaste y los factores de riesgo se están acumulando. Reparaciones puntuales ahora pueden proteger sus techos interiores y darle tiempo para planear.",
"Plan a replacement":"Planee un reemplazo",
"This roof is at or past its expected life. A free inspection will confirm, and we can lay out replacement options and timing.":"Este techo está en o más allá de su vida útil esperada. Una inspección gratis lo confirmará y podemos presentarle opciones y tiempos de reemplazo.",
"Get my free inspection":"Quiero mi inspección gratis",
/* process */
"How it works":"Cómo funciona",
"Book":"Agendar","Inspect":"Inspección","Quote":"Cotización","Build":"Instalación",
"Call or request online. We confirm a time and arrive within 24 hours, same day for active leaks.":"Llame o solicite en línea. Confirmamos una hora y llegamos en 24 horas, el mismo día si hay goteras activas.",
"Roof walk plus drone photos and attic check. You get a plain-English report with pictures. No pressure.":"Recorrido del techo, fotos con dron y revisión del ático. Recibe un informe en lenguaje sencillo con fotos. Sin presión.",
"A written, itemized price with options. We help document damage and work with your adjuster.":"Un precio escrito y detallado con opciones. Le ayudamos a documentar los daños y trabajamos con su ajustador.",
"Protected landscaping, daily cleanup and a magnet sweep. Final walkthrough and written warranty.":"Jardín protegido, limpieza diaria y barrido con imán. Recorrido final y garantía por escrito.",
"Same day":"El mismo día","Free · 45 min":"Gratis · 45 min","Within 24 hrs":"En 24 h","1–3 days":"1–3 días",
/* results */
"Roof after hail damage: missing shingles, stains and a tarp":"Techo tras daños por granizo: tejas faltantes, manchas y una lona",
"The same roof after replacement: clean, uniform new shingles":"El mismo techo tras el reemplazo: tejas nuevas, limpias y uniformes",
"Real results":"Resultados reales",
"From hail-hit":"Del daño por granizo","to hurricane-ready.":"a prueba de huracanes.",
"Choose view":"Elegir vista","Storm damage":"Daños por tormenta","New roof":"Techo nuevo",
"This Sanford home lost shingles in a spring hail storm and had an active leak. We tarped it that night, documented everything for the claim and replaced the roof in two days.":"Esta casa en Sanford perdió tejas en una tormenta de granizo de primavera y tenía una gotera activa. La cubrimos con lona esa misma noche, documentamos todo para el reclamo y reemplazamos el techo en dos días.",
"Impact-resistant architectural shingles":"Tejas arquitectónicas resistentes al impacto",
"Sealed deck and peel-and-stick underlayment":"Base sellada y membrana autoadhesiva",
"Wind-rated to 160 mph":"Certificado para vientos de 160 mph",
"response to every inspection request":"de respuesta a cada solicitud de inspección",
"roofs repaired or replaced (demo figure)":"techos reparados o reemplazados (cifra demo)",
"wind-rated installation options":"opciones de instalación certificadas contra el viento",
"warranty options on materials":"opciones de garantía en materiales",
"yr":"años",
/* reviews */
"What homeowners say":"Lo que dicen los propietarios",
"Customer reviews, scroll horizontally":"Reseñas de clientes, desplácese horizontalmente",
"5 out of 5 stars":"5 de 5 estrellas",
"They tarped our roof at 9 p.m. the night the storm hit and replaced it that same week. Never felt left alone.":"Cubrieron nuestro techo con lona a las 9 p. m. la noche de la tormenta y lo reemplazaron esa misma semana. Nunca nos sentimos solos.",
"The drone photos showed exactly where the leak was. Honest quote, and they talked me out of a full replacement.":"Las fotos del dron mostraron exactamente dónde estaba la gotera. Cotización honesta, y me convencieron de no hacer un reemplazo completo.",
"Two days, clean yard, and they walked me through the claim paperwork. Our insurance approved it without a fuss.":"Dos días, el patio limpio, y me guiaron con el papeleo del reclamo. Nuestro seguro lo aprobó sin problemas.",
"Our tile roof had been patched three times by others. Kestrel Ridge fixed the root cause. Dry through two hurricane seasons.":"Otros habían parchado tres veces nuestro techo de teja. Kestrel Ridge arregló la causa de raíz. Seco durante dos temporadas de huracanes.",
"Sanford · storm replacement":"Sanford · reemplazo por tormenta","Kissimmee · repair":"Kissimmee · reparación",
"Orlando · replacement":"Orlando · reemplazo","Lakeland · tile repair":"Lakeland · reparación de teja",
"Fictional testimonials for demonstration purposes.":"Testimonios ficticios con fines de demostración.",
/* area */
"Drone view of a neighborhood of homes with shingle roofs (demo image)":"Vista con dron de un vecindario de casas con techos de tejas asfálticas (imagen demo)",
"Drone survey: how we document every roof":"Levantamiento con dron: así documentamos cada techo",
"Service area":"Área de servicio",
"Crews stationed in Orlando and Lakeland reach most homes in under an hour.":"Nuestros equipos, con base en Orlando y Lakeland, llegan a la mayoría de las casas en menos de una hora.",
"Within 24 hours":"En 24 horas","Orange · Osceola · Seminole counties":"Condados de Orange, Osceola y Seminole",
"Within 48 hours":"En 48 horas","Lake · Polk · Volusia counties":"Condados de Lake, Polk y Volusia",
"Emergency tarping":"Lona de emergencia","Day or night, wherever we can safely reach":"De día o de noche, donde podamos llegar con seguridad",
"Cities served":"Ciudades atendidas",
"Orange Co.":"Cond. Orange","Osceola Co.":"Cond. Osceola","Seminole Co.":"Cond. Seminole","Lake Co.":"Cond. Lake","Polk Co.":"Cond. Polk",
/* faq */
"Still unsure? Call":"¿Todavía tiene dudas? Llame al","and talk to a real roofer.":"y hable con un techador de verdad.",
"Is the inspection really free?":"¿De verdad es gratis la inspección?",
"Yes. No obligation and no pressure. You get photos, a written report and an honest recommendation, even if that is “you don’t need us yet.”":"Sí. Sin compromiso y sin presión. Recibe fotos, un informe escrito y una recomendación honesta, incluso si es “todavía no nos necesita”.",
"How fast can you respond after a storm?":"¿Qué tan rápido responden después de una tormenta?",
"We aim for a technician at your home within 24 hours, and emergency tarping the same day whenever it is safe to access the roof.":"Buscamos tener un técnico en su casa en 24 horas, y colocar la lona de emergencia el mismo día siempre que sea seguro acceder al techo.",
"Will you work with my insurance company?":"¿Trabajan con mi compañía de seguros?",
"We document damage with photos and measurements, provide the paperwork adjusters need and can meet your adjuster on the roof. Coverage decisions remain with your insurer.":"Documentamos los daños con fotos y medidas, entregamos los documentos que necesitan los ajustadores y podemos reunirnos con su ajustador en el techo. Las decisiones de cobertura las toma su aseguradora.",
"How long does a full replacement take?":"¿Cuánto tarda un reemplazo completo?",
"Most homes take one to three days of installation. Permitting and material lead times add a few days to start. We give you the exact schedule up front.":"En la mayoría de las casas la instalación toma de uno a tres días. Los permisos y los tiempos de entrega de materiales agregan unos días antes de empezar. Le damos el calendario exacto desde el principio.",
"What roof lasts best in Florida?":"¿Qué techo dura más en Florida?",
"Tile and standing-seam metal handle sun, wind and rain best, often 40+ years. Quality architectural shingles are the budget-friendly option at 18 to 25 years. We’ll compare them for your home.":"La teja y el metal de junta alzada resisten mejor el sol, el viento y la lluvia, a menudo más de 40 años. Las tejas arquitectónicas de calidad son la opción económica, de 18 a 25 años. Las comparamos para su casa.",
"What warranties do you offer?":"¿Qué garantías ofrecen?",
"Manufacturer material warranties plus our own written workmanship warranty. Terms are listed in your quote. (Demo content.)":"Garantías del fabricante en los materiales más nuestra propia garantía escrita de mano de obra. Los términos aparecen en su cotización. (Contenido demo.)",
/* contact */
"Tell us where you are and what you’re seeing. We’ll call back within the hour during business hours.":"Cuéntenos dónde está y qué está viendo. Le devolvemos la llamada en una hora durante el horario de atención.",
"24/7 emergency line · hello@example.com":"Línea de emergencia 24/7 · hello@example.com",
"Request an inspection":"Solicite una inspección",
"Name":"Nombre","Phone":"Teléfono","Email":"Correo electrónico","Jane Doe":"Ana Pérez","you@example.com":"usted@example.com",
"What’s going on?":"¿Qué está pasando?",
"Active leak":"Gotera activa","Storm or hail damage":"Daños por tormenta o granizo","Roof is getting old":"El techo está envejeciendo",
"Buying or selling a home":"Compra o venta de una casa","Just want an inspection":"Solo quiero una inspección",
"Details (optional)":"Detalles (opcional)",
"Address area, roof type, when it started…":"Zona de la dirección, tipo de techo, cuándo empezó…",
"Send request":"Enviar solicitud",
"Demo form. No data is collected, stored or sent.":"Formulario demo. No se recopila, guarda ni envía ningún dato.",
/* footer */
"Back to top":"Volver arriba",
"Roof repair, replacement and storm response for Central Florida homes. A fictional company for demonstration.":"Reparación y reemplazo de techos y respuesta a tormentas para casas de Florida Central. Una empresa ficticia con fines de demostración.",
"Repair":"Reparación","Replacement":"Reemplazo","Inspections":"Inspecciones","Company":"Empresa","Contact":"Contacto",
"Emergency line 24/7":"Línea de emergencia 24/7",
"Licensed & insured · License No. CPC-0000000 (fictional)":"Con licencia y seguro · Licencia n.º CPC-0000000 (ficticia)",
"Kestrel Ridge Roofing (fictional)":"Kestrel Ridge Roofing (ficticia)",
/* chat widget */
"Kestrel Ridge assistant":"Asistente de Kestrel Ridge","Ask a roofer":"Pregunte a un techador",
"Demo assistant · scripted replies":"Asistente demo · respuestas guionadas","Close chat":"Cerrar chat",
"Hi! Storm damage or a leak? I can answer quick questions and get a free inspection booked.":"¡Hola! ¿Daños por tormenta o una gotera? Puedo responder preguntas rápidas y agendar una inspección gratis.",
"Book free inspection →":"Agendar inspección gratis →",
"Storm damage help?":"¿Ayuda por daños de tormenta?",
"We offer 24-hour response, same-day emergency tarping and damage documentation for your insurance claim.":"Ofrecemos respuesta en 24 horas, lona de emergencia el mismo día y documentación de daños para su reclamo al seguro.",
"Is inspection free?":"¿La inspección es gratis?",
"Yes. Drone photos, a plain-English report and a written quote, with no obligation.":"Sí. Fotos con dron, un informe en lenguaje sencillo y una cotización por escrito, sin compromiso.",
"How fast can you come?":"¿Qué tan rápido pueden venir?",
"Within 24 hours for inspections, same day for active leaks whenever safe.":"En 24 horas para inspecciones, el mismo día si hay goteras activas, siempre que sea seguro."
};
/* patterns for computed strings */
var R=[[/^(\d+) yrs$/,'$1 años'],[/^(\d+) yr$/,'$1 año']];

/* headings (motion.js may split them into letters): key = text with spaces and | removed */
var H={
"Built for|the next|storm.":'Hecho para<span>la próxima</span><b class="st">tormenta.</b>',
"Four jobs.|Done right the first time.":'Cuatro trabajos.<br>Bien hechos a la primera.',
"How’s your roof, really?":'¿Cómo está su techo, en realidad?',
"Call to cleanup,|no runaround.":'De la llamada a la limpieza,<br>sin vueltas.',
"Trusted when it|matters most.":'Confianza cuando<br>más importa.',
"All over Central Florida.":'Por toda Florida Central.',
"Straight answers.":'Respuestas claras.',
"Don’t wait for the next one.":'No espere a la próxima.'
};
var HK={};Object.keys(H).forEach(function(k){HK[k.replace(/[\s|]+/g,'')]=H[k]});

var TITLE_EN=d.title,DESC=d.querySelector('meta[name=description]'),DESC_EN=DESC?DESC.getAttribute('content'):'';
var TITLE_ES='Kestrel Ridge Roofing | Reparación, reemplazo y daños por tormenta en Florida Central (Demo)';
var DESC_ES='Kestrel Ridge Roofing: inspecciones gratis de techos, reparaciones, reemplazos y respuesta a daños por huracán en Florida Central. Respuesta en 24 horas. Sitio demo con datos ficticios.';

var lang='en',busy=false,tn=new WeakMap(),an=new WeakMap(),hn=new WeakMap(),obs=null;
var ATTRS=['alt','aria-label','placeholder','title'];

function tr(s){
  var k=s.replace(/\s+/g,' ');
  if(Object.prototype.hasOwnProperty.call(D,k))return D[k];
  for(var i=0;i<R.length;i++)if(R[i][0].test(k))return k.replace(R[i][0],R[i][1]);
  return null;
}
window.__t=function(en){if(lang!=='es')return en;var r=tr(en);return r==null?en:r};
window.__lang=function(){return lang};

function inHead(n){var p=n.parentNode;while(p&&p!==d.body){if(hn.has(p))return true;p=p.parentNode}return false}
function trText(n){
  var v=n.nodeValue,t=v.trim();if(!t)return;
  var rec=tn.get(n);if(rec&&v===rec.es)return;
  var es=tr(t);if(es==null||inHead(n))return;
  var i=v.indexOf(t),nv=v.slice(0,i)+es+v.slice(i+t.length);
  tn.set(n,{en:v,es:nv});n.nodeValue=nv;
}
function trAttrs(el){
  for(var i=0;i<ATTRS.length;i++){var a=ATTRS[i];if(!el.hasAttribute(a))continue;
    var v=el.getAttribute(a),t=v.trim();if(!t)continue;
    var rec=an.get(el);if(rec&&rec[a]&&v===rec[a].es)continue;
    var es=tr(t);if(es==null)continue;
    if(!rec){rec={};an.set(el,rec)}rec[a]={en:v,es:es};el.setAttribute(a,es);
  }
}
function skip(n){var e=n.nodeType===1?n:n.parentNode;return !e||/^(SCRIPT|STYLE|NOSCRIPT)$/.test(e.nodeName)}
function walk(root,fn){
  if(root.nodeType===3){if(!skip(root))fn(root);return}
  if(root.nodeType!==1||skip(root))return;
  var w=d.createTreeWalker(root,4),n;while((n=w.nextNode()))if(!skip(n))fn(n);
}
function allEls(root){
  var l=[];if(root.nodeType!==1)return l;
  if(root.matches&&root.matches('[alt],[aria-label],[placeholder],[title]'))l.push(root);
  return l.concat([].slice.call(root.querySelectorAll('[alt],[aria-label],[placeholder],[title]')));
}
function headings(){return [].slice.call(d.querySelectorAll('.hero h1, main h2'))}
function trHeads(){
  headings().forEach(function(h){
    var rec=hn.get(h),key;
    if(rec)return;
    key=h.textContent.replace(/[\s|]+/g,'');
    var es=HK[key];if(!es)return;
    var split=!!h.querySelector('mx-w'),lab=h.getAttribute('aria-label');
    hn.set(h,{html:h.innerHTML,lab:lab,split:split});
    h.innerHTML=es;
    if(split&&window.__mxSplit)window.__mxSplit(h);
    else if(lab!==null)h.setAttribute('aria-label',h.textContent.replace(/\s+/g,' ').trim());
  });
}
function restoreHeads(){
  headings().forEach(function(h){var rec=hn.get(h);if(!rec)return;
    h.innerHTML=rec.html;
    if(rec.lab!==null)h.setAttribute('aria-label',rec.lab);
    hn.delete(h);
  });
}
function toES(root){
  walk(root,trText);allEls(root).forEach(trAttrs);
}
function toEN(){
  walk(d.body,function(n){var r=tn.get(n);if(r){if(n.nodeValue===r.es)n.nodeValue=r.en;tn.delete(n)}});
  allEls(d.body).forEach(function(el){var rec=an.get(el);if(!rec)return;
    Object.keys(rec).forEach(function(a){if(el.getAttribute(a)===rec[a].es)el.setAttribute(a,rec[a].en)});an.delete(el)});
}

function setLang(l,save){
  lang=l==='es'?'es':'en';
  if(save)try{localStorage.setItem(KEY,lang)}catch(e){}
  de.lang=lang;
  busy=true;
  if(lang==='es'){
    d.title=TITLE_ES;if(DESC)DESC.setAttribute('content',DESC_ES);
    trHeads();toES(d.body);
  }else{
    d.title=TITLE_EN;if(DESC)DESC.setAttribute('content',DESC_EN);
    restoreHeads();toEN();
  }
  if(obs)obs.takeRecords();
  busy=false;
  [].forEach.call(d.querySelectorAll('.lang button'),function(b){b.setAttribute('aria-pressed',b.getAttribute('data-l')===lang)});
  d.dispatchEvent(new CustomEvent('langchange',{detail:lang}));
  if(obs)obs.takeRecords();
}

/* toggle */
var box=d.querySelector('.bar-cta');
if(box){
  var g=d.createElement('div');g.className='lang';g.setAttribute('role','group');g.setAttribute('aria-label','Language');
  [['en','EN','English'],['es','ES','Español']].forEach(function(x){
    var b=d.createElement('button');b.type='button';b.setAttribute('data-l',x[0]);b.setAttribute('lang',x[0]);b.setAttribute('aria-label',x[2]);b.setAttribute('aria-pressed','false');b.textContent=x[1];
    b.addEventListener('click',function(){setLang(x[0],true)});g.appendChild(b);
  });
  box.insertBefore(g,box.firstChild);
}

/* translate nodes added later (chat widget, dynamic text) */
obs=new MutationObserver(function(ms){
  if(busy||lang!=='es')return;
  busy=true;
  ms.forEach(function(m){
    if(m.type==='childList')[].forEach.call(m.addedNodes,function(n){toES(n)});
    else if(m.type==='characterData')walk(m.target,trText);
    else if(m.type==='attributes')trAttrs(m.target);
  });
  obs.takeRecords();busy=false;
});
obs.observe(d.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTRS});

var saved=null;try{saved=localStorage.getItem(KEY)}catch(e){}
var first=saved||((navigator.language||'').toLowerCase().indexOf('es')===0?'es':'en');
setLang(first,false);
})();
