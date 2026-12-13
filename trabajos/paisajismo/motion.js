/* Fernline Lawn & Tree · motion layer (era-style). Progressive: without it the page is fully visible. */
(function(){'use strict';
var C={
  hdr:'header.top',
  split:'.hero h1, main h2',
  fill:'',
  par:'.card .im img, .about img',
  dome:'Lawn · Tree · Hardscape',
  badge:['main>.hero','Lawn · Tree · Hardscape · Since 2011 · ','<path d="M60 38c-13 9-15 28 0 44 15-16 13-35 0-44z" fill="#1f3d2b"/><path d="M60 47v33" stroke="#f0b429" stroke-width="2.2" stroke-linecap="round"/>']
};
var d=document,de=d.documentElement,W=window;
function $(s){return d.querySelector(s)}
function A(s){return s?[].slice.call(d.querySelectorAll(s)):[]}
var pre=$('mx-pre');
if(!('IntersectionObserver' in W)||matchMedia('(prefers-reduced-motion: reduce)').matches){if(pre)pre.remove();return}
de.classList.add('mx');
if(pre)setTimeout(function(){pre.remove()},3400);
function mk(t,h){var e=d.createElement(t);e.setAttribute('aria-hidden','true');if(h)e.innerHTML=h;return e}
function texts(el){var w=d.createTreeWalker(el,4),a=[],t;while((t=w.nextNode()))a.push(t);return a}
function wrap(el,fn){texts(el).forEach(function(t){var f=d.createDocumentFragment();t.nodeValue.split(/(\s+)/).forEach(function(s){if(!s)return;f.appendChild(s.trim()?fn(s):d.createTextNode(s))});t.parentNode.replaceChild(f,t)})}
function cl(v){return v<0?0:v>1?1:v}

/* 1 · letter-stretch titles */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('mx-in');io.unobserve(e.target)}})},{threshold:.15,rootMargin:'0px 0px -6% 0px'});
function split(h){var i=0;h.setAttribute('aria-label',h.textContent.replace(/\s+/g,' ').trim());
  wrap(h,function(s){var w=mk('mx-w');Array.from(s).forEach(function(ch){var c=d.createElement('mx-c');c.textContent=ch;c.style.setProperty('--i',i++);w.appendChild(c)});return w});
  if(!h.classList.contains('mx-in'))io.observe(h)}
A(C.split).forEach(split);
W.__mxSplit=split;/* hook for i18n.js: re-split a heading after its text was replaced */

/* 2 · scroll-filled statement */
var vis=new IntersectionObserver(function(es){es.forEach(function(e){e.target._v=e.isIntersecting});req()});
var fp=$(C.fill||'x-none');
if(fp){var n=0;wrap(fp,function(s){var w=d.createElement('mx-f');w.textContent=s;w.style.setProperty('--i',n++);return w});fp.style.setProperty('--n',n);vis.observe(fp)}

/* 3 · parallax photos */
var pars=A(C.par);pars.forEach(function(im){im.classList.add('mx-par');vis.observe(im.parentNode)});

/* 4 · rotating badge */
var bd=null,bh=C.badge&&$(C.badge[0]);
if(bh){bd=mk('mx-badge','<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="59"/><path id="mx-bp" d="M60 60m-45 0a45 45 0 1 1 90 0a45 45 0 1 1-90 0" fill="none"/><text><textPath href="#mx-bp" textLength="280" lengthAdjust="spacing">'+C.badge[1]+'</textPath></text>'+C.badge[2]+'</svg>');bh.appendChild(bd)}

/* 5 · pinned hero + rising arch */
var hero=$('main>.hero'),nx=hero&&hero.nextElementSibling,hdr=$(C.hdr),dome=null,pin=false,hh=0,r0=1,tk=0,rt;
var mq=matchMedia('(min-width:861px) and (min-height:560px)');
if(nx&&C.dome!=null){dome=mk('mx-dome','<mx-cap></mx-cap>'+(C.dome?'<mx-lbl>'+C.dome+'</mx-lbl>':''));nx.parentNode.insertBefore(dome,nx)}
var ref=dome||nx;
function measure(){pin=!!(ref&&mq.matches);de.classList.toggle('mx-pin',pin);
  if(pin){var vh=innerHeight;hh=hdr&&getComputedStyle(hdr).position==='sticky'?hdr.offsetHeight:0;
    hero.style.setProperty('--mx-top',Math.min(hh,vh-hero.offsetHeight)+'px');
    r0=Math.min(vh,ref.getBoundingClientRect().top+W.pageYOffset)}
  else if(hero)hero.classList.remove('mx-gone');
  upd()}
function req(){if(!tk){tk=1;requestAnimationFrame(upd)}}
function sv(el,k,v){if(el)el.style.setProperty(k,v)}
function upd(){tk=0;var vh=innerHeight;
  if(pin){var r=ref.getBoundingClientRect().top,p=cl((r0-r)/((r0-hh)||1)),a=Math.min(1,Math.min(1,p/.3)*(1-p)/.7);
    p=p.toFixed(4);a=a.toFixed(4);sv(hero,'--mx-p',p);sv(dome,'--mx-p',p);sv(dome,'--mx-a',a);sv(nx,'--mx-p',p);sv(nx,'--mx-a',a);
    hero.classList.toggle('mx-gone',r<-2)}
  if(fp&&fp._v){var q=fp.getBoundingClientRect();fp.style.setProperty('--mx-f',cl((vh*.9-q.top)/(q.height+vh*.45)).toFixed(3))}
  pars.forEach(function(im){var b=im.parentNode;if(!b._v)return;var q=b.getBoundingClientRect();im.style.setProperty('--mx-y',((q.top+q.height/2-vh/2)/(vh+q.height)*-14).toFixed(2)+'%')});
  if(bd)bd.style.setProperty('--mx-r',(W.pageYOffset*.09).toFixed(1)+'deg')}
W.addEventListener('scroll',req,{passive:true});
W.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(measure,120)},{passive:true});
if(mq.addEventListener)mq.addEventListener('change',measure);
W.addEventListener('load',measure);
measure();
})();
