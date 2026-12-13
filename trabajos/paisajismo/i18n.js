/* Fernline Lawn & Tree · EN/ES language toggle. Vanilla, no requests. */
(function(){'use strict';
var D={
"Services":"Servicios","Estimate":"Cotizador","Process":"Proceso","Team":"Equipo","FAQ":"Preguntas",
"Main":"Principal","Menu":"Menú","Language":"Idioma","Free estimate":"Cotización gratis",
"Lawn":"Césped","& Tree":"y Árboles",
"Front yard with trimmed hedges, mulch beds and a paver walkway (demo image)":"Jardín frontal con setos recortados, camas de mulch y un camino de adoquines (imagen de demostración)",
"Yards that make the street look twice.":"Jardines que hacen que toda la calle mire dos veces.",
"Lawn care, tree work and hardscape for Central Florida homes. One crew, one written price, a clean yard when we leave.":"Cuidado de césped, trabajo con árboles y hardscape para casas del centro de Florida. Un solo equipo, un precio por escrito y un jardín limpio cuando nos vamos.",
"Get a free estimate":"Pide tu cotización gratis","Try the price estimator":"Prueba el cotizador de precios",
"on Google · 380+ reviews":"en Google · más de 380 reseñas",
"Licensed & insured · Lic. LCN-0000000":"Con licencia y seguro · Lic. LCN-0000000",
"Free written estimates":"Cotizaciones por escrito gratis",
"Serving Orlando & 20 miles around":"Servimos Orlando y 20 millas a la redonda",
"What we do":"Lo que hacemos","Everything outside your door.":"Todo lo que está fuera de tu puerta.",
"Four services, one crew you can call by name.":"Cuatro servicios, un equipo al que puedes llamar por su nombre.",
"Landscaped front yard (demo image)":"Jardín frontal con paisajismo (imagen de demostración)",
"Lawn & landscape care":"Cuidado de césped y jardín",
"Weekly mowing, edging, beds and mulch. The same crew every visit.":"Corte semanal, perfilado de bordes, camas de plantas y mulch. El mismo equipo en cada visita.",
"Crew removing a tree and chipping branches (demo image)":"Equipo removiendo un árbol y triturando ramas (imagen de demostración)",
"Tree removal & trimming":"Remoción y poda de árboles",
"Safe takedowns, crown work and stump grinding, with full cleanup.":"Tala segura, poda de copa y trituración de tocones, con limpieza completa.",
"Curved natural stone retaining wall around a mulch bed (demo image)":"Muro de contención curvo de piedra natural alrededor de una cama de mulch (imagen de demostración)",
"Hardscape & stone":"Hardscape y piedra",
"Retaining walls, paver paths and patios, built to drain properly.":"Muros de contención, caminos de adoquines y patios, construidos para drenar bien.",
"Price estimator":"Cotizador de precios","See a ballpark in ten seconds.":"Mira un precio aproximado en diez segundos.",
"Slide your yard size and tick what you need. Demo numbers only; your written estimate is the real price.":"Desliza el tamaño de tu jardín y marca lo que necesitas. Son números de demostración; tu cotización por escrito es el precio real.",
"Yard size:":"Tamaño del jardín:","Lawn care":"Cuidado del césped","Beds & mulch":"Camas y mulch","Tree work":"Trabajo con árboles","Stone wall":"Muro de piedra",
"Ballpark range":"Rango aproximado","per visit (lawn)":"por visita (césped)","estimated one-time":"estimado, pago único",
"Lock in my free estimate":"Reservar mi cotización gratis",
"How it works":"Cómo funciona","Four steps, no surprises.":"Cuatro pasos, sin sorpresas.",
"Call or click":"Llama o haz clic","Tell us about the yard. We answer the same day.":"Cuéntanos sobre tu jardín. Respondemos el mismo día.",
"Walk the property":"Recorremos la propiedad","A crew lead measures, photographs and listens.":"Un jefe de equipo mide, fotografía y te escucha.",
"Written price":"Precio por escrito","One itemized quote within 24 hours. No pressure.":"Una cotización detallada en 24 horas. Sin presión.",
"Done and cleaned":"Listo y limpio","We haul debris and walk the finished work with you.":"Retiramos los escombros y revisamos contigo el trabajo terminado.",
"The Fernline crew standing on a lawn with a chipper truck (demo image)":"El equipo de Fernline de pie sobre el césped junto a un camión trituradora (imagen de demostración)",
"Family-run since 2011":"Negocio familiar desde 2011","Meet the crew behind the truck.":"Conoce al equipo detrás del camión.",
"Fernline started with two brothers and one mower. Today a team of twelve still shows up in the same green shirts, wearing the right safety gear, and treating your yard like their own.":"Fernline empezó con dos hermanos y una podadora. Hoy un equipo de doce sigue llegando con las mismas camisetas verdes, con el equipo de seguridad adecuado, y trata tu jardín como si fuera suyo.",
"yards cared for":"jardines atendidos","crew members":"integrantes del equipo","quote turnaround":"para tu cotización",
"Reviews":"Reseñas","Neighbors say it best.":"Los vecinos lo dicen mejor.","5 stars":"5 estrellas",
"“Took down a huge oak next to our roof and left the yard cleaner than before.”":"“Taló un roble enorme junto a nuestro techo y dejó el jardín más limpio que antes.”",
"“Same crew every week, always on time. Best lawn on the block.”":"“El mismo equipo cada semana, siempre puntual. El mejor césped de la cuadra.”",
"“The stone wall looks like it was always there. Fair price, clear quote.”":"“El muro de piedra parece que siempre estuvo ahí. Precio justo y cotización clara.”",
"Quick answers.":"Respuestas rápidas.",
"Do I need to be home for the estimate?":"¿Tengo que estar en casa para la cotización?",
"No. We can measure from outside and send photos with the quote.":"No. Podemos medir desde afuera y enviarte fotos con la cotización.",
"Do you haul away the debris?":"¿Se llevan los escombros?",
"Yes. Hauling and cleanup are included in every tree job.":"Sí. El retiro y la limpieza están incluidos en cada trabajo con árboles.",
"Are you insured?":"¿Tienen seguro?",
"Fully licensed and insured (fictional license number shown in the footer).":"Contamos con licencia y seguro completos (el número de licencia, ficticio, aparece al pie de la página).",
"Can I pause weekly service?":"¿Puedo pausar el servicio semanal?",
"Anytime, with no contract and no fee.":"Cuando quieras, sin contrato y sin cargo.",
"Tell us about your yard.":"Cuéntanos sobre tu jardín.",
"We reply the same business day. Or call":"Respondemos el mismo día hábil. O llama al",
"Name":"Nombre","Phone or email":"Teléfono o correo electrónico","What do you need?":"¿Qué necesitas?",
"Stone / hardscape":"Piedra / hardscape","Not sure yet":"Aún no estoy seguro","Notes":"Notas",
"Request my estimate":"Solicitar mi cotización",
"This is a demo: nothing was sent. Thanks for looking!":"Esto es una demostración: no se envió nada. ¡Gracias por visitarnos!",
"Fernline Lawn & Tree (fictional) · Licensed & insured · License No. LCN-0000000 (fictional)":"Fernline Lawn & Tree (ficticio) · Con licencia y seguro · Licencia n.º LCN-0000000 (ficticio)",
"Lawn · Tree · Hardscape":"Césped · Árboles · Hardscape",
"Lawn · Tree · Hardscape · Since 2011 ·":"Césped · Árboles · Hardscape · Desde 2011 ·",
"Fernline assistant":"Asistente de Fernline","Ask Fernline":"Pregunta a Fernline",
"Demo assistant · scripted replies":"Asistente de demostración · respuestas guionadas",
"Close chat":"Cerrar chat",
"Demo only: answers are pre-written and nothing is sent or stored. / Demo: respuestas guionadas, no se envía nada.":"Solo demostración: las respuestas están escritas de antemano y no se envía ni se guarda nada.",
"Hi! Ask about lawn care, tree work or hardscape, or get a free estimate booked.":"¡Hola! Pregunta sobre cuidado de césped, trabajo con árboles o hardscape, o agenda tu cotización gratis.",
"Get a free estimate →":"Pide tu cotización gratis →",
"Do you do tree removal?":"¿Hacen remoción de árboles?",
"Yes: removal, trimming and stump grinding with full cleanup. Crews haul everything away the same day.":"Sí: remoción, poda y trituración de tocones con limpieza completa. Los equipos se llevan todo el mismo día.",
"Weekly lawn care price?":"¿Precio del cuidado semanal del césped?",
"Most lawns run $55 to $85 per visit depending on size (demo pricing). Try the estimator above.":"La mayoría de los céspedes cuestan de $55 a $85 por visita según el tamaño (precios de demostración). Prueba el cotizador de arriba.",
"Free estimates?":"¿Cotizaciones gratis?",
"Always. We walk the property, take photos and send a written quote within 24 hours.":"Siempre. Recorremos la propiedad, tomamos fotos y enviamos una cotización por escrito en 24 horas.",
"Fernline Lawn & Tree | Landscaping and tree care in Central Florida (demo)":"Fernline Lawn & Tree | Paisajismo y cuidado de árboles en el centro de Florida (demo)",
"Fernline Lawn & Tree: lawn care, tree removal, hardscape and landscape design in Central Florida. Free written estimates. Demo site with fictional data.":"Fernline Lawn & Tree: cuidado de césped, remoción de árboles, hardscape y diseño de jardines en el centro de Florida. Cotizaciones por escrito gratis. Sitio de demostración con datos ficticios."
};
function tr(s){if(D.hasOwnProperty(s))return D[s];var m=/^([\d,.]+) sq ft$/.exec(s);if(m)return m[1]+' pies²';return null}
window.__t=function(en){return lang==='es'?(tr(en)||en):en};
var d=document,de=d.documentElement,lang='en',nodes=new WeakMap(),attrs=new WeakMap(),heads=new WeakMap();
var AT=['alt','aria-label','title','placeholder'];
var meta=d.querySelector('meta[name=description]'),T0=d.title,M0=meta&&meta.getAttribute('content');
function norm(s){return s.replace(/\s+/g,' ').trim()}
function skip(n){var p=n.parentNode;if(!p)return true;var t=p.nodeName;if(t==='SCRIPT'||t==='STYLE'||t==='NOSCRIPT')return true;
  return !!(p.closest&&(p.closest('mx-w,.demo,.lang,footer .wrap>span:last-child')))}
function doText(n){if(!n.isConnected||skip(n))return;var v=n.nodeValue,k=v.trim(),o=nodes.get(n);
  if(lang==='es'){if(o)return;var t=k&&tr(k);if(t){nodes.set(n,v);n.nodeValue=v.replace(k,function(){return t})}}
  else if(o!==undefined){n.nodeValue=o;nodes.delete(n)}}
function doEl(e){if(e.closest&&e.closest('.lang'))return;var m=attrs.get(e);
  AT.forEach(function(a){if(!e.hasAttribute(a))return;var v=e.getAttribute(a),o=m&&m[a];
    if(lang==='es'){if(o!==undefined)return;var t=tr(v.trim());if(t){m=m||{};m[a]=v;attrs.set(e,m);e.setAttribute(a,t)}}
    else if(o!==undefined){e.setAttribute(a,o);delete m[a]}})}
function scan(root){if(root.nodeType===3){doText(root);return}if(root.nodeType!==1)return;
  doEl(root);var w=d.createTreeWalker(root,5),n;while((n=w.nextNode())){n.nodeType===3?doText(n):doEl(n)}}
function heading(h){if(!h.querySelector('mx-w'))return;var en=heads.get(h);if(!en){en=norm(h.textContent);heads.set(h,en)}
  var t=lang==='es'?(tr(en)||en):en;if(norm(h.textContent)===t)return;h.textContent=t;
  if(window.__mxSplit)window.__mxSplit(h);else h.setAttribute('aria-label',t)}
function apply(){[].forEach.call(d.querySelectorAll('h1,h2'),heading);scan(d.body);
  d.title=lang==='es'?tr(T0)||T0:T0;if(meta)meta.setAttribute('content',lang==='es'?tr(M0)||M0:M0)}
var mo=new MutationObserver(function(ms){if(lang!=='es')return;ms.forEach(function(m){[].forEach.call(m.addedNodes,function(n){if(n.isConnected)scan(n)})})});
function set(l,save){lang=l;de.lang=l;if(save){try{localStorage.setItem('lang',l)}catch(e){}}
  [].forEach.call(d.querySelectorAll('.lang button'),function(b){b.setAttribute('aria-pressed',b.dataset.l===l)});
  apply();window.dispatchEvent(new Event('langchange'))}
/* toggle UI */
var g=d.createElement('div');g.className='lang';g.setAttribute('role','group');g.setAttribute('aria-label','Language');
[['en','EN','English'],['es','ES','Español']].forEach(function(x){var b=d.createElement('button');b.type='button';b.dataset.l=x[0];b.textContent=x[1];b.lang=x[0];b.title=x[2];b.setAttribute('aria-pressed','false');
  b.addEventListener('click',function(){if(lang!==x[0])set(x[0],true)});g.appendChild(b)});
var cta=d.querySelector('.cta'),mb=d.querySelector('.menu-btn');if(cta)cta.insertBefore(g,mb||null);else d.body.appendChild(g);
var saved=null;try{saved=localStorage.getItem('lang')}catch(e){}
var init=saved==='es'||saved==='en'?saved:((navigator.language||'').toLowerCase().indexOf('es')===0?'es':'en');
mo.observe(d.body,{childList:true,subtree:true});
set(init,false);
})();
