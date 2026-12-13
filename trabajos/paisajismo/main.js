(function(){'use strict';var d=document;d.documentElement.classList.add('js');
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
d.querySelectorAll('.reveal').forEach(function(e){io.observe(e)});
var mb=d.querySelector('.menu-btn'),nv=d.querySelector('nav');mb.addEventListener('click',function(){var o=nv.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
nv.addEventListener('click',function(e){if(e.target.tagName==='A'){nv.classList.remove('open');mb.setAttribute('aria-expanded',false)}});
function T(s){return window.__t?window.__t(s):s}
var ac=d.getElementById('ac'),av=d.getElementById('acv'),lo=d.getElementById('lo'),hi=d.getElementById('hi'),fq=d.getElementById('fq');
var base={lawn:[55,85],tree:[120,260],bed:[70,130],stone:[180,320]};
function calc(){var a=+ac.value;av.textContent=T(a.toLocaleString()+' sq ft');var l=0,h=0;d.querySelectorAll('.chips input:checked').forEach(function(c){var b=base[c.value],k=c.value==='tree'?1:a/1000;l+=b[0]*(c.value==='tree'?1:k);h+=b[1]*(c.value==='tree'?1:k)});
lo.textContent='$'+Math.round(l/10)*10;hi.textContent='$'+Math.round(h/10)*10;fq.textContent=d.querySelector('input[value=lawn]').checked?T('per visit (lawn)'):T('estimated one-time')}
d.querySelectorAll('.ctl input').forEach(function(i){i.addEventListener('input',calc)});calc();
d.getElementById('f').addEventListener('submit',function(e){e.preventDefault();d.getElementById('fm').dataset.sent=1;d.getElementById('fm').textContent=T('This is a demo: nothing was sent. Thanks for looking!')});
window.addEventListener('langchange',function(){calc();var m=d.getElementById('fm');if(m.dataset.sent)m.textContent=T('This is a demo: nothing was sent. Thanks for looking!')});
d.getElementById('yr').textContent=new Date().getFullYear();
})();
