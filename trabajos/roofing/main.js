(function(){
  'use strict';
  var d=document, reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $=function(id){return d.getElementById(id)};
  var T=function(s){return window.__t?window.__t(s):s};

  /* mobile menu */
  var btn=$('menu'), nav=$('nav');
  function setMenu(open){
    btn.setAttribute('aria-expanded',open);
    btn.setAttribute('aria-label',T(open?'Close menu':'Open menu'));
    nav.classList.toggle('open',open);
  }
  btn.addEventListener('click',function(){setMenu(btn.getAttribute('aria-expanded')!=='true')});
  nav.addEventListener('click',function(e){if(e.target.tagName==='A')setMenu(false)});
  d.addEventListener('keydown',function(e){if(e.key==='Escape'&&btn.getAttribute('aria-expanded')==='true'){setMenu(false);btn.focus()}});

  /* reveal on scroll */
  var els=[].slice.call(d.querySelectorAll('.reveal'));
  if(reduce||!('IntersectionObserver' in window)){
    els.forEach(function(el){el.classList.add('in')});
  }else{
    var io=new IntersectionObserver(function(es){
      es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}});
    },{threshold:.1,rootMargin:'0px 0px -5% 0px'});
    els.forEach(function(el){io.observe(el)});
  }

  /* roof check */
  var age=$('age'),type=$('type'),needle=$('needle'),out=$('ageOut'),vT=$('vTitle'),vX=$('vText');
  var verdicts=[
    ['Looking healthy','Your roof is well within its expected life. Keep gutters clear and book a quick inspection after any major storm.'],
    ['Schedule an inspection','Your roof is in its mid-life years. A free inspection can catch small issues before they become leaks.'],
    ['Repair soon','Wear and risk factors are adding up. Targeted repairs now can protect your ceilings and buy you time to plan.'],
    ['Plan a replacement','This roof is at or past its expected life. A free inspection will confirm, and we can lay out replacement options and timing.']
  ];
  function calc(){
    var life=parseFloat(type.value),a=parseFloat(age.value),extra=0;
    [].forEach.call(d.querySelectorAll('.chk input:checked'),function(c){extra+=parseFloat(c.value)});
    var ratio=a/life+extra;
    var i=ratio<.5?0:ratio<.8?1:ratio<1.05?2:3;
    var deg=-90+Math.min(ratio,1.3)/1.3*180;
    needle.style.transform='rotate('+deg.toFixed(1)+'deg)';
    out.textContent=T(a+(a===1?' yr':' yrs'));
    vT.textContent=T(verdicts[i][0]);vX.textContent=T(verdicts[i][1]);
  }
  if(age){
    age.addEventListener('input',calc);type.addEventListener('change',calc);
    [].forEach.call(d.querySelectorAll('.chk input'),function(c){c.addEventListener('change',calc)});
    calc();
  }

  /* before / after toggle */
  var stage=$('stage'),tabs=d.querySelectorAll('.tabs button');
  function setStage(n){
    stage.classList.toggle('on',n);
    stage.setAttribute('aria-label',T(n?'The same roof after replacement: clean, uniform new shingles':'Roof after hail damage: missing shingles, stains and a tarp'));
  }
  [].forEach.call(tabs,function(b){
    b.addEventListener('click',function(){
      setStage(b.getAttribute('data-v')==='new');
      [].forEach.call(tabs,function(t){t.setAttribute('aria-pressed',t===b)});
    });
  });

  /* demo form */
  var f=$('form'),m=$('msg');
  if(f){f.addEventListener('submit',function(e){e.preventDefault();m.classList.add('show')})}
  /* language switch (i18n.js): re-write dynamic strings */
  d.addEventListener('langchange',function(){
    if(age)calc();
    setMenu(btn.getAttribute('aria-expanded')==='true');
    setStage(stage.classList.contains('on'));
  });
  var y=$('yr');if(y)y.textContent=new Date().getFullYear();
})();
