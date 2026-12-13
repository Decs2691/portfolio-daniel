(function(){'use strict';var el=document.getElementById('chat-cfg');if(!el)return;var c=JSON.parse(el.textContent),d=document,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var r=d.documentElement.style;r.setProperty('--cc-ac',c.ac);r.setProperty('--cc-acink',c.acInk);r.setProperty('--cc-ink',c.ink);
function h(t,cl,x){var e=d.createElement(t);if(cl)e.className=cl;if(x!=null)e.textContent=x;return e}
var btn=h('button','cc-btn');btn.type='button';btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls','cc-pn');
btn.innerHTML='<i class="dot"></i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.5A8 8 0 1 1 21 12z"/></svg><span class="t"></span>';btn.querySelector('.t').textContent=c.btn||'Ask us';
var pn=h('div','cc-pn');pn.id='cc-pn';pn.setAttribute('role','dialog');pn.setAttribute('aria-label',c.title);
var hd=h('div','cc-hd'),ti=h('div');ti.innerHTML='<b></b><small></small>';ti.firstChild.textContent=c.title;ti.lastChild.textContent='Demo assistant · scripted replies';
var x=h('button','cc-x','×');x.type='button';x.setAttribute('aria-label','Close chat');hd.appendChild(ti);hd.appendChild(x);
var ms=h('div','cc-ms');ms.setAttribute('aria-live','polite');var ch=h('div','cc-ch');var ft=h('div','cc-ft','Demo only: answers are pre-written and nothing is sent or stored. / Demo: respuestas guionadas, no se envía nada.');
pn.appendChild(hd);pn.appendChild(ms);pn.appendChild(ch);pn.appendChild(ft);d.body.appendChild(pn);d.body.appendChild(btn);
function add(t,u,link){var m=h('div','cc-m'+(u?' u':''),t);if(link){m.appendChild(d.createTextNode(' '));var a=h('a',null,link[0]);a.href=link[1];if(link[1].charAt(0)==='#')a.addEventListener('click',function(){close()});m.appendChild(a)}ms.appendChild(m);ms.scrollTop=ms.scrollHeight}
function ask(q,a){add(q,true);var t=h('div','cc-m cc-t');t.innerHTML='<i></i><i></i><i></i>';t.setAttribute('aria-hidden','true');ms.appendChild(t);ms.scrollTop=ms.scrollHeight;
 setTimeout(function(){t.remove();add(a,false,c.cta?[c.cta[0],c.cta[1]]:null)},reduce?0:650)}
c.qa.forEach(function(p){var b=h('button',null,p[0]);b.type='button';b.addEventListener('click',function(){ask(p[0],p[1])});ch.appendChild(b)});
var g=h('button','go',c.cta?c.cta[0]:'Book');g.type='button';g.addEventListener('click',function(){close();location.hash=c.cta?c.cta[1]:'#contact'});ch.appendChild(g);
var first=true;function open(){pn.classList.add('on');btn.setAttribute('aria-expanded','true');if(first){first=false;add(c.intro,false)}x.focus()}
function close(){pn.classList.remove('on');btn.setAttribute('aria-expanded','false');btn.focus({preventScroll:true})}
btn.addEventListener('click',function(){pn.classList.contains('on')?close():open()});x.addEventListener('click',close);
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&pn.classList.contains('on'))close()});
})();
