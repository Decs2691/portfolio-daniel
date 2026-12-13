(function(){
  'use strict';
  var d=document, reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* mobile menu */
  var btn=d.getElementById('menu'), nav=d.getElementById('nav');
  function setMenu(open){
    btn.setAttribute('aria-expanded',open);
    var T=window.__t||function(x){return x};
    btn.setAttribute('aria-label',T(open?'Close menu':'Open menu'));
    nav.classList.toggle('open',open);
  }
  btn.addEventListener('click',function(){setMenu(btn.getAttribute('aria-expanded')!=='true')});
  nav.addEventListener('click',function(e){if(e.target.tagName==='A')setMenu(false)});
  d.addEventListener('langchange',function(){setMenu(btn.getAttribute('aria-expanded')==='true')});
  d.addEventListener('keydown',function(e){if(e.key==='Escape'&&btn.getAttribute('aria-expanded')==='true'){setMenu(false);btn.focus()}});

  /* reveal on scroll */
  var els=[].slice.call(d.querySelectorAll('.reveal'));
  var steps=d.getElementById('steps');
  if(reduce||!('IntersectionObserver' in window)){
    els.forEach(function(el){el.classList.add('in')});
    if(steps)steps.classList.add('in');
  }else{
    var io=new IntersectionObserver(function(es){
      es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}});
    },{threshold:.12,rootMargin:'0px 0px -6% 0px'});
    els.forEach(function(el){io.observe(el)});
    if(steps){
      var so=new IntersectionObserver(function(es){
        if(es[0].isIntersecting){steps.classList.add('in');so.disconnect()}
      },{threshold:.3});
      so.observe(steps);
    }
  }

  /* before / after slider */
  var ba=d.getElementById('ba');
  if(ba){
    var r=ba.querySelector('input');
    var set=function(){ba.style.setProperty('--pos',r.value+'%')};
    r.addEventListener('input',set);set();
  }

  /* demo form */
  var f=d.getElementById('form'),m=d.getElementById('msg');
  if(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      m.classList.add('show');
    });
  }
  var y=d.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
})();
