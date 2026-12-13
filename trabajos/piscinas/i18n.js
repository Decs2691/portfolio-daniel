/* Verana Pools · EN/ES language toggle. Vanilla, no requests. English is the source text; Spanish is applied from a dictionary. */
(function(){'use strict';
var d=document,de=d.documentElement,W=window;
var D=Object.create(null);
function add(o){for(var k in o)D[k]=o[k]}
add({
/* meta */
"Verana Pools | Custom Pool Design, Build & Care in Orlando, FL (Demo)":"Verana Pools | Diseño, construcción y cuidado de piscinas a medida en Orlando, FL (Demo)",
"Verana Pools designs, builds and maintains custom swimming pools across Orlando and Central Florida. Free design consult. Demo website with fictional data.":"Verana Pools diseña, construye y mantiene piscinas a medida en Orlando y el centro de Florida. Consulta de diseño gratis. Sitio de demostración con datos ficticios.",
/* header / nav */
"Skip to content":"Saltar al contenido",
"Verana Pools, home":"Verana Pools, inicio",
"Main":"Principal",
"Services":"Servicios","Process":"Proceso","Our work":"Nuestro trabajo","Reviews":"Reseñas","Service area":"Zona de servicio","FAQ":"Preguntas",
"Free design consult":"Consulta de diseño gratis",
"Open menu":"Abrir menú","Close menu":"Cerrar menú",
/* hero */
"Pool design · Build · Care — Orlando, FL":"Diseño · Construcción · Cuidado de piscinas — Orlando, FL",
"Your backyard,":"Tu patio,","at its clearest.":"más cristalino.",
"Custom pools designed around the way your family actually lives, built by one crew from first stake to first swim, and cared for every week after. Crystal water, no surprises.":"Piscinas a medida diseñadas según cómo vive realmente tu familia, construidas por un solo equipo desde la primera estaca hasta el primer chapuzón, y cuidadas cada semana después. Agua cristalina, sin sorpresas.",
"Book a free design consult":"Reserva una consulta de diseño gratis",
"See before & after":"Ver antes y después",
"pools built since 2009":"piscinas construidas desde 2009",
"average client rating":"calificación promedio de clientes",
"hr. to your 3D concept":"horas para tu concepto 3D",
"Custom pool beside a coastal home (demo image)":"Piscina a medida junto a una casa costera (imagen de demostración)",
"Water temp. right now":"Temperatura del agua ahora",
"Balanced & sparkling":"Equilibrada y brillante",
"Orlando · Since 2009":"Orlando · Desde 2009",
"Design · Build · Care · Orlando FL ·":"Diseño · Obra · Cuidado · Orlando FL ·",
"Our approach":"Nuestro enfoque",
/* services */
"What we do":"Qué hacemos",
"Everything between a bare yard and a perfect swim.":"Todo entre un patio vacío y un chapuzón perfecto.",
"Design, construction, remodels and weekly care under one roof, so nobody points fingers when something needs fixing.":"Diseño, construcción, remodelaciones y cuidado semanal bajo un mismo techo, para que nadie se eche la culpa cuando algo necesite arreglo.",
"Custom pool design & build":"Diseño y construcción de piscinas a medida",
"From a 3D concept in 48 hours to permits, engineering, tile and the first cannonball. Freeform, geometric, infinity edge or plunge; Florida-ready structures built for sand, high water tables and hurricane season.":"Desde un concepto 3D en 48 horas hasta permisos, ingeniería, azulejos y el primer clavado. Formas libres, geométricas, borde infinito o piscinas de inmersión; estructuras listas para Florida, hechas para suelo arenoso, nivel freático alto y temporada de huracanes.",
"Most popular · 10–14 week builds":"Más popular · obras de 10 a 14 semanas",
"Remodels & resurfacing":"Remodelaciones y renovación de superficie",
"Tired plaster, faded tile or an outdated shape? We refinish with quartz, pebble or glass-bead surfaces, new waterline tile and modern coping, often in under three weeks.":"¿Revestimiento gastado, azulejos desteñidos o una forma anticuada? Renovamos con superficies de cuarzo, grava o microesferas de vidrio, azulejo nuevo en la línea de agua y remates modernos, muchas veces en menos de tres semanas.",
"Free surface inspection":"Inspección de superficie gratis",
"Weekly pool care":"Cuidado semanal de piscinas",
"Brushing, skimming, chemistry and filter checks, with a photo report after every visit. Same technician, same day, every week.":"Cepillado, retiro de residuos, balance químico y revisión de filtros, con un reporte con fotos después de cada visita. El mismo técnico, el mismo día, cada semana.",
"Plans from $129/mo*":"Planes desde $129/mes*",
"Equipment & repair":"Equipos y reparaciones",
"Variable-speed pumps, salt systems, heaters, automation and leak detection. Fast diagnosis, upfront pricing, warranty on parts and labor.":"Bombas de velocidad variable, sistemas de sal, calentadores, automatización y detección de fugas. Diagnóstico rápido, precios claros desde el inicio y garantía en piezas y mano de obra.",
"Same-week service":"Servicio en la misma semana",
"Spas & water features":"Spas y fuentes decorativas",
"Spillover spas, sheer descents, bubblers, fire bowls and deck jets that turn a pool into a place to gather.":"Spas con rebosadero, cascadas de lámina, burbujeadores, braseros de fuego y chorros de cubierta que convierten una piscina en un lugar para reunirse.",
"Add-ons at build time":"Extras durante la construcción",
"Screen enclosures & lanais":"Cerramientos con malla y lanais",
"Keep the sun, not the bugs. We coordinate screened enclosures, pavers, summer kitchens and shade structures so your whole backyard is finished together, on one timeline and one invoice.":"Quédate con el sol, sin los insectos. Coordinamos cerramientos con malla, adoquines, cocinas de verano y estructuras de sombra para que todo tu patio quede listo a la vez, con un solo cronograma y una sola factura.",
"Florida-code compliant":"Cumple el código de Florida",
"Line drawing of a screened lanai over a pool":"Dibujo lineal de un lanai con malla sobre una piscina",
"*Illustrative demo pricing. Fictional business.":"*Precios ilustrativos de demostración. Negocio ficticio.",
/* process */
"How it works":"Cómo funciona",
"Five clear steps. Zero guesswork.":"Cinco pasos claros. Cero adivinanzas.",
"You always know what happens next, who’s on site and when the water goes in.":"Siempre sabes qué sigue, quién está en la obra y cuándo entra el agua.",
"Walk & dream":"Recorrido y sueños",
"We visit, measure, check sun and drainage, and listen to how you want to use the space.":"Visitamos, medimos, revisamos el sol y el drenaje, y escuchamos cómo quieres usar el espacio.",
"Day 1 · Free":"Día 1 · Gratis",
"Design & price":"Diseño y precio",
"A 3D concept and a fixed, itemized quote. We tweak until it feels like yours.":"Un concepto 3D y una cotización fija y detallada. Ajustamos hasta que se sienta tuyo.",
"Days 2–7":"Días 2–7",
"Permit & dig":"Permisos y excavación",
"We handle engineering and county permits, then excavate and set steel and plumbing.":"Nos encargamos de la ingeniería y los permisos del condado; luego excavamos e instalamos el acero y la plomería.",
"Weeks 2–5":"Semanas 2–5",
"Shape & finish":"Forma y acabado",
"Shotcrete, tile, decking, equipment and lighting, inspected at every milestone.":"Concreto proyectado, azulejos, cubierta, equipos e iluminación, con inspección en cada hito.",
"Weeks 5–11":"Semanas 5–11",
"Fill & first swim":"Llenado y primer chapuzón",
"We balance the water, train you on the app and stay on for your first month of care.":"Balanceamos el agua, te enseñamos a usar la app y nos quedamos durante tu primer mes de cuidado.",
"Week 12":"Semana 12",
/* work */
"Drag to see the pool by day and by night.":"Desliza para ver la piscina de día y de noche.",
"Finished pool in daylight (demo image)":"Piscina terminada a la luz del día (imagen de demostración)",
"The same pool at night with warm lights (demo image)":"La misma piscina de noche con luces cálidas (imagen de demostración)",
"Day":"Día","Night":"Noche",
"Day and night slider: drag to compare the same pool by day and by night":"Control deslizante día y noche: arrastra para comparar la misma piscina de día y de noche",
"The Windermere Lagoon, day and night":"La Laguna Windermere, de día y de noche",
"The same freeform pool at noon and after dark: a 16-by-34 ft design with a tanning ledge, sun shelf and warm landscape lighting, finished in twelve weeks.":"La misma piscina de forma libre al mediodía y después del anochecer: un diseño de 16 por 34 pies con repisa para broncearse, zona solar y cálida iluminación de jardín, terminado en doce semanas.",
"Pebble-sheen finish with glass-bead waterline":"Acabado de grava pulida con línea de agua de microesferas de vidrio",
"Salt system and app-controlled lighting":"Sistema de sal e iluminación controlada desde la app",
"Travertine pavers, safe and cool underfoot":"Adoquines de travertino, seguros y frescos al pisar",
"Fixed price, no change orders":"Precio fijo, sin órdenes de cambio",
"Top view of a geometric rectangular pool with a sun shelf":"Vista superior de una piscina rectangular geométrica con repisa solar",
"Lake Nona Modern":"Lake Nona Moderna",
"Geometric · 14×30 ft":"Geométrica · 14×30 pies",
"Top view of an infinity edge pool":"Vista superior de una piscina con borde infinito",
"Dr. Phillips Infinity":"Dr. Phillips Infinita",
"Vanishing edge · spa":"Borde infinito · spa",
"Top view of a small round plunge pool and spa":"Vista superior de una piscina de inmersión redonda pequeña y un spa",
"Winter Park Plunge":"Inmersión en Winter Park",
"Courtyard · 11 ft round":"Patio interior · 11 pies de diámetro",
/* reviews */
"Neighbors say":"Dicen los vecinos",
"Quiet backyards, loud recommendations.":"Patios tranquilos, recomendaciones a todo volumen.",
"5 out of 5 stars":"5 de 5 estrellas",
"“They showed up when they said, finished a week early and left the yard cleaner than they found it. Our kids haven’t left the water since May.”":"“Llegaron cuando dijeron, terminaron una semana antes y dejaron el patio más limpio de como lo encontraron. Nuestros hijos no han salido del agua desde mayo.”",
"Windermere · new pool build":"Windermere · piscina nueva",
"“Our green, cloudy pool was crystal clear in three days. Weekly photo reports are a nice touch.”":"“Nuestra piscina verde y turbia estuvo cristalina en tres días. Los reportes semanales con fotos son un gran detalle.”",
"Kissimmee · weekly care":"Kissimmee · cuidado semanal",
"“The resurface turned a 1990s pool into something out of a magazine. Fair price, zero drama.”":"“La renovación convirtió una piscina de los años 90 en algo de revista. Precio justo, cero drama.”",
"Winter Park · remodel":"Winter Park · remodelación",
"Fictional testimonials for demonstration purposes.":"Testimonios ficticios con fines de demostración.",
/* area */
"Proudly local across Greater Orlando.":"Orgullosamente locales en toda el área metropolitana de Orlando.",
"Our crews and care technicians live where you do, so a visit is never more than a short drive away.":"Nuestros equipos y técnicos de cuidado viven donde tú, así que una visita nunca queda a más de unos minutos en auto.",
"Not on the list? Ask; we often cover neighbors in Orange, Osceola and Seminole counties.":"¿No ves tu ciudad? Pregúntanos; con frecuencia cubrimos zonas vecinas en los condados de Orange, Osceola y Seminole.",
"Stylized, not-to-scale map showing a service radius around Orlando":"Mapa estilizado, sin escala, que muestra el radio de servicio alrededor de Orlando",
"Orlando HQ":"Sede en Orlando",
/* faq */
"Good questions, straight answers.":"Buenas preguntas, respuestas directas.",
"How much does a custom pool cost in Orlando?":"¿Cuánto cuesta una piscina a medida en Orlando?",
"Most of our projects land between $65,000 and $140,000 depending on size, finish, features and site conditions. You get a fixed, itemized quote after the free walkthrough. (Demo figures for illustration only.)":"La mayoría de nuestros proyectos cuestan entre $65,000 y $140,000, según el tamaño, el acabado, las características y las condiciones del terreno. Recibes una cotización fija y detallada después del recorrido gratuito. (Cifras de demostración, solo ilustrativas.)",
"How long does the build take?":"¿Cuánto dura la construcción?",
"Typically 10 to 14 weeks from signed agreement to first swim, including design and permitting. Weather and inspection schedules can shift it by a week or two, and we tell you early when they do.":"Normalmente de 10 a 14 semanas desde la firma del contrato hasta el primer chapuzón, incluyendo diseño y permisos. El clima y los horarios de inspección pueden moverlo una o dos semanas, y te avisamos con tiempo cuando pase.",
"Do you handle permits and HOA approval?":"¿Se encargan de los permisos y de la aprobación de la HOA?",
"Yes. We prepare plans, submit county permits and provide the documents your HOA needs, so you don’t have to chase paperwork.":"Sí. Preparamos los planos, tramitamos los permisos del condado y entregamos los documentos que necesita tu HOA, para que no tengas que perseguir papeleo.",
"What does weekly pool care include?":"¿Qué incluye el cuidado semanal de la piscina?",
"Skimming, brushing, vacuuming as needed, chemical balancing, basket and filter checks, and a photo report after every visit. Chemicals are included in all plans.":"Retiro de residuos, cepillado, aspirado según se necesite, balance químico, revisión de canastas y filtros, y un reporte con fotos después de cada visita. Los químicos están incluidos en todos los planes.",
"Can you fix a pool someone else built?":"¿Pueden arreglar una piscina que construyó otra empresa?",
"Absolutely. We repair, resurface and upgrade pools of any age, and we’ll tell you honestly when a fix isn’t worth it.":"Por supuesto. Reparamos, renovamos y mejoramos piscinas de cualquier antigüedad, y te diremos con honestidad cuando no valga la pena arreglarla.",
"Is the pool ready for hurricane season?":"¿Está la piscina lista para la temporada de huracanes?",
"We design with Florida in mind: engineered shells, proper drainage and hurricane-ready prep checklists. We’re also on call for post-storm cleanup and equipment checks.":"Diseñamos pensando en Florida: estructuras calculadas por ingeniería, buen drenaje y listas de preparación para huracanes. También estamos disponibles para la limpieza y la revisión de equipos después de una tormenta.",
/* contact */
"Let’s talk":"Hablemos",
"Ready to hear the first splash?":"¿Listo para escuchar el primer chapuzón?",
"Tell us a little about your yard. A designer will reach out within one business day with ideas, not a sales script.":"Cuéntanos un poco sobre tu patio. Un diseñador se comunicará contigo en un día hábil con ideas, no con un guion de ventas.",
"Free on-site consult & 3D concept":"Consulta gratis en tu casa y concepto 3D",
"Fixed pricing, no hidden change orders":"Precios fijos, sin órdenes de cambio ocultas",
"Licensed & insured · 2-year workmanship warranty":"Con licencia y seguro · 2 años de garantía de mano de obra",
"Request a free consult":"Solicita una consulta gratis",
"Full name":"Nombre completo","Phone":"Teléfono","Email":"Correo electrónico",
"I’m interested in":"Me interesa",
"A new custom pool":"Una piscina nueva a medida",
"Remodel or resurfacing":"Remodelación o renovación de superficie",
"Repair or equipment":"Reparación o equipos",
"Tell us about your yard":"Cuéntanos sobre tu patio",
"Size, ideas, timeline…":"Tamaño, ideas, plazos…",
"Jane Doe":"María Pérez",
"Send my request":"Enviar mi solicitud",
"This is a demo: the form isn’t connected and nothing was sent. / Esto es una demo: el formulario no envía datos.":"Esto es una demo: el formulario no está conectado y no se envió nada.",
"Demo form. No data is collected, stored or sent.":"Formulario de demostración. No se recopila, almacena ni envía ningún dato.",
/* footer */
"Back to top":"Volver arriba",
"Custom pools, remodels and weekly care for Greater Orlando. A fictional company for demonstration.":"Piscinas a medida, remodelaciones y cuidado semanal para el área metropolitana de Orlando. Empresa ficticia con fines de demostración.",
"Company":"Empresa","Contact":"Contacto",
"Design & build":"Diseño y construcción","Remodels":"Remodelaciones","Weekly care":"Cuidado semanal","Repairs":"Reparaciones",
"Mon–Sat · 8am–6pm":"Lun–Sáb · 8 a. m.–6 p. m.",
"Licensed & insured · License No. CPC-0000000 (fictional)":"Con licencia y seguro · Licencia n.º CPC-0000000 (ficticia)",
"Verana Pools (fictional)":"Verana Pools (ficticia)",
/* chat widget (built by chat.js from #chat-cfg) */
"Verana assistant":"Asistente de Verana",
"Ask Verana":"Pregunta a Verana",
"Demo assistant · scripted replies":"Asistente de demostración · respuestas guionadas",
"Close chat":"Cerrar chat",
"Demo only: answers are pre-written and nothing is sent or stored. / Demo: respuestas guionadas, no se envía nada.":"Solo demostración: las respuestas están escritas de antemano y no se envía ni se guarda nada.",
"Hi! I can answer quick questions about pool design, build time and weekly care. What would you like to know?":"¡Hola! Puedo responder preguntas rápidas sobre diseño de piscinas, tiempo de construcción y cuidado semanal. ¿Qué te gustaría saber?",
"Cost of a new pool?":"¿Cuánto cuesta una piscina nueva?",
"Most custom pools land between $65K and $140K depending on size, finish and features. You get a fixed, itemized quote after a free walkthrough (demo figures).":"La mayoría de las piscinas a medida cuestan entre $65K y $140K según el tamaño, el acabado y las características. Recibes una cotización fija y detallada después de un recorrido gratuito (cifras de demostración).",
"How long does it take?":"¿Cuánto tiempo toma?",
"Typically 10 to 14 weeks from signed agreement to first swim, including design and permits.":"Normalmente de 10 a 14 semanas desde la firma del contrato hasta el primer chapuzón, incluyendo diseño y permisos.",
"Weekly care plans?":"¿Planes de cuidado semanal?",
"Weekly care starts around $129/mo with chemicals included and a photo report after every visit (demo pricing).":"El cuidado semanal empieza desde unos $129/mes con químicos incluidos y un reporte con fotos después de cada visita (precios de demostración).",
"Book a free design consult →":"Reserva una consulta de diseño gratis →"
});
/* statement paragraph: sentence order/markup differs, so it is replaced as a whole */
var STATEMENT_ES='Una piscina es lo único que construyes una vez y usas durante veinte años. Así la tratamos: <span>cotizaciones honestas</span>, un solo equipo responsable y agua tan clara que querrás <span>quedarte hasta el atardecer.</span>';
var LANG_ES={group:'Idioma',en:'English',es:'Español'},LANG_EN={group:'Language',en:'English',es:'Español'};

var lang='en';
function norm(s){return s.replace(/\s+/g,' ').trim()}
W.__t=function(en){if(lang!=='es'||typeof en!=='string')return en;var t=D[norm(en)];return t===undefined?en:t};

var SKIP='script,style,.demo,mx-pre,mx-w,mx-c,mx-f,h1,h2,.statement p,.lang';
var ATTRS=['alt','aria-label','title','placeholder'];
var savedT=new Map(),savedA=new Map();

function txText(n){
  var v=n.nodeValue,k=norm(v);if(!k)return;var t=D[k];if(t===undefined)return;
  if(!savedT.has(n))savedT.set(n,v);
  n.nodeValue=v.match(/^\s*/)[0]+t+v.match(/\s*$/)[0];
}
function txAttrs(el){
  if(el.id==='menu'||el.matches('h1,h2'))return;
  ATTRS.forEach(function(a){
    if(!el.hasAttribute(a))return;var t=D[norm(el.getAttribute(a))];if(t===undefined)return;
    var m=savedA.get(el);if(!m){m={};savedA.set(el,m)}
    if(!(a in m))m[a]=el.getAttribute(a);
    el.setAttribute(a,t);
  });
}
function inSkip(n){var e=n.nodeType===1?n:n.parentElement;return !!(e&&e.closest&&e.closest(SKIP))}
function translateTree(root){
  if(inSkip(root))return;
  if(root.nodeType===3){txText(root);return}
  if(root.nodeType!==1)return;
  txAttrs(root);
  var w=d.createTreeWalker(root,5,{acceptNode:function(n){
    return n.nodeType===1&&n.matches(SKIP)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}});
  var n;while((n=w.nextNode())){n.nodeType===1?txAttrs(n):txText(n)}
}
function restoreAll(){
  savedT.forEach(function(v,n){n.nodeValue=v});savedT.clear();
  savedA.forEach(function(m,el){for(var a in m)el.setAttribute(a,m[a])});savedA.clear();
}

/* headings (motion.js splits them into per-letter tags) and the scroll-filled statement */
function unsplit(el){var c=el.cloneNode(true);
  [].forEach.call(c.querySelectorAll('mx-w,mx-f'),function(w){w.replaceWith(d.createTextNode(w.textContent))});
  return c.innerHTML}
var heads=[].map.call(d.querySelectorAll('h1,h2'),function(h){var s=!!h.querySelector('mx-w');return{h:h,split:s,en:s?unsplit(h):h.innerHTML}});
var st=d.querySelector('.statement p'),stEn=st?unsplit(st):'';
function applyHeads(l){
  heads.forEach(function(r){
    r.h.innerHTML=r.en;
    if(l==='es'){var w=d.createTreeWalker(r.h,4),n,a=[];while((n=w.nextNode()))a.push(n);a.forEach(function(t){
      var v=t.nodeValue,k=norm(v);if(!k||D[k]===undefined)return;t.nodeValue=v.match(/^\s*/)[0]+D[k]+v.match(/\s*$/)[0]})}
    if(r.split&&W.__mxSplit)W.__mxSplit(r.h);
  });
  if(st){st.innerHTML=l==='es'?STATEMENT_ES:stEn;if(W.__mxFill&&stWrapped)W.__mxFill()}
}
var stWrapped=!!(st&&st.querySelector('mx-f'));

/* toggle UI */
var bar=d.querySelector('.bar-cta'),menu=d.getElementById('menu');
var grp=d.createElement('div');grp.className='lang';grp.setAttribute('role','group');
var bEn=mkBtn('EN','en'),bEs=mkBtn('ES','es');
function mkBtn(t,l){var b=d.createElement('button');b.type='button';b.textContent=t;b.setAttribute('lang',l);b.addEventListener('click',function(){setLang(l)});grp.appendChild(b);return b}
if(bar)bar.insertBefore(grp,menu||null);

function setLang(l,init){
  if(l!==lang||init){
    var prev=lang;lang=l;
    if(prev!==l||l==='es'){
      if(prev==='es')restoreAll();
      applyHeads(l);
      if(l==='es')translateTree(d.body);
    }
  }
  var L=l==='es'?LANG_ES:LANG_EN;
  de.lang=l;
  d.title=l==='es'?D[norm(EN_TITLE)]||EN_TITLE:EN_TITLE;
  if(meta)meta.setAttribute('content',l==='es'?D[norm(EN_DESC)]||EN_DESC:EN_DESC);
  grp.setAttribute('aria-label',L.group);
  bEn.setAttribute('aria-label',L.en);bEs.setAttribute('aria-label',L.es);
  bEn.setAttribute('aria-pressed',l==='en');bEs.setAttribute('aria-pressed',l==='es');
  try{localStorage.setItem('lang',l)}catch(e){}
  d.dispatchEvent(new Event('langchange'));
}
var EN_TITLE=d.title,meta=d.querySelector('meta[name="description"]'),EN_DESC=meta?meta.getAttribute('content'):'';

/* translate nodes added later (chat widget panel, messages) while Spanish is active */
new MutationObserver(function(ms){
  if(lang!=='es')return;
  ms.forEach(function(m){[].forEach.call(m.addedNodes,translateTree)});
}).observe(d.body,{childList:true,subtree:true});

var saved=null;try{saved=localStorage.getItem('lang')}catch(e){}
var start=saved==='en'||saved==='es'?saved:((navigator.language||'').toLowerCase().indexOf('es')===0?'es':'en');
setLang(start,true);
})();
