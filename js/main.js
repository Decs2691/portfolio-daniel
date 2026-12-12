// Fuerza scroll al top siempre que carga la página
if (history.scrollRestoration) history.scrollRestoration = 'manual';
window.scrollTo(0, 0);

gsap.registerPlugin(ScrollTrigger);

/* ── Clock ── */
function updateClock() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2,'0');
  const m = String(now.getMinutes()).padStart(2,'0');
  document.getElementById('navTime').textContent = `KISSIMMEE, ${h}:${m} EST`;
}
updateClock();
setInterval(updateClock, 60000);

/* ── Mouse trail ── */
const trailColors = [
  'radial-gradient(circle, rgba(63,208,201,0.32) 0%, transparent 70%)',
  'radial-gradient(circle, rgba(255,179,138,0.38) 0%, transparent 70%)',
  'radial-gradient(circle, rgba(63,208,201,0.22) 0%, transparent 70%)',
];
let tColorIdx = 0;
let lastTrailTime = 0;
document.addEventListener('mousemove', e => {
  const now = Date.now();
  if (now - lastTrailTime < 40) return; // throttle
  lastTrailTime = now;
  const t = document.createElement('div');
  t.className = 'm-trail';
  t.style.left = e.clientX + 'px';
  t.style.top  = e.clientY + 'px';
  t.style.background = trailColors[tColorIdx % trailColors.length];
  tColorIdx++;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 900);
});

/* ── Custom cursor ── */
const dot  = document.getElementById('cur-dot');
const ring = document.getElementById('cur-ring');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove', e => { mx=e.clientX; my=e.clientY; });
(function animCur() {
  dot.style.left = mx+'px'; dot.style.top = my+'px';
  rx += (mx-rx)*0.1; ry += (my-ry)*0.1;
  ring.style.left = rx+'px'; ring.style.top = ry+'px';
  requestAnimationFrame(animCur);
})();
document.querySelectorAll('a,button,.proj-circle,.milestone-circle,.sk-pill').forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('on-link'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('on-link'));
});

/* ── Hero entrance ── */
const tl = gsap.timeline({ delay: 0.3 });
tl.to('.hero-tag', { opacity: 1, duration: 0.7, ease: 'power3.out' })
  .from('.row-1', { yPercent: 105, duration: 1.1, ease: 'power4.out' }, '-=0.3')
  .from('.row-2', { yPercent: 105, duration: 1.1, ease: 'power4.out' }, '-=0.85')
  .to('.hero-bottom, .hero-bio-float, .scroll-indicator', { opacity: 1, duration: 0.9, stagger: 0.12, ease: 'power3.out' }, '-=0.4');

/* ── Scroll reveals ── */
gsap.utils.toArray('.g-up').forEach(el => {
  gsap.to(el, {
    opacity: 1, y: 0,
    duration: 0.55,
    ease: 'power2.out',
    scrollTrigger: { trigger: el, start: 'top 98%', once: true }
  });
});

/* ── Gradient blobs shift on about section ── */
ScrollTrigger.create({
  trigger: '#about',
  start: 'top 60%',
  onEnter: () => {
    document.getElementById('b1').classList.remove('show');
    document.getElementById('b2').classList.remove('show');
    document.getElementById('b3').classList.remove('show');
    document.getElementById('b4').classList.add('show');
    document.getElementById('b5').classList.add('show');
  },
  onLeaveBack: () => {
    document.getElementById('b1').classList.add('show');
    document.getElementById('b2').classList.add('show');
    document.getElementById('b3').classList.add('show');
    document.getElementById('b4').classList.remove('show');
    document.getElementById('b5').classList.remove('show');
  }
});

/* ── Counter animation ── */
document.querySelectorAll('[data-count]').forEach(el => {
  const target = parseInt(el.dataset.count);
  const suffix = el.dataset.suffix || '';
  ScrollTrigger.create({
    trigger: el,
    start: 'top 85%',
    once: true,
    onEnter: () => {
      gsap.fromTo({v:0},{v:target},{
        duration: 1.8,
        ease: 'power2.out',
        onUpdate: function() { el.textContent = Math.round(this.targets()[0].v) + suffix; }
      });
    }
  });
});

/* ── Project tooltip ── */
const projTooltip = document.getElementById('proj-tooltip');
const ptName = projTooltip.querySelector('.pt-name');
const ptList = projTooltip.querySelector('.pt-list');
let tooltipRAF;

document.querySelectorAll('.proj-circle[data-proj-name]').forEach(circle => {
  circle.addEventListener('mouseenter', () => {
    const name = circle.getAttribute('data-proj-name');
    const ptsAttr = currentLang === 'es'
      ? (circle.getAttribute('data-proj-pts-es') || circle.getAttribute('data-proj-pts'))
      : circle.getAttribute('data-proj-pts');
    const pts = JSON.parse(ptsAttr);
    ptName.innerHTML = name;
    ptList.innerHTML = pts.map(p => `<li>${p}</li>`).join('');
    projTooltip.classList.add('visible');
  });

  circle.addEventListener('mousemove', e => {
    cancelAnimationFrame(tooltipRAF);
    tooltipRAF = requestAnimationFrame(() => {
      const tw = projTooltip.offsetWidth;
      const th = projTooltip.offsetHeight;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const offset = 20;
      let x = e.clientX + offset;
      let y = e.clientY - th / 2;
      // Flip left if too close to right edge
      if (x + tw > vw - 16) x = e.clientX - tw - offset;
      // Clamp vertically
      if (y < 16) y = 16;
      if (y + th > vh - 16) y = vh - th - 16;
      projTooltip.style.left = x + 'px';
      projTooltip.style.top  = y + 'px';
    });
  });

  circle.addEventListener('mouseleave', () => {
    projTooltip.classList.remove('visible');
  });
});

/* ── Contact form handler ── */
function handleForm(e) {
  e.preventDefault();
  const form = e.target;
  const data = new FormData(form);
  fetch('https://formspree.io/f/mbdwegvg', {
    method: 'POST',
    body: data,
    headers: { 'Accept': 'application/json' }
  }).then(function(res) {
    if (res.ok) {
      document.getElementById('cf-success').style.display = 'block';
      form.reset();
    }
  });
}
