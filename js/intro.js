/* Intro animada (cortina): contador 000 → 100 y luego el nombre gigante letra por letra.
   - Solo corre si el script inline del <head> puso la clase .intro-activo en <html>
     (primera visita de la sesión, sin prefers-reduced-motion y sin ancla en la URL).
   - Es solo una cortina encima del Hero: el contenido real ya está en el HTML.
   - Sin GSAP: CSS + JS vanilla. Solo transform y opacity (ver css/intro.css).
   - Se salta con clic, toque, Escape, Enter o Tab (en táctil se muestra "Toca para saltar"). Salvaguarda: a los 8 s se cierra pase lo que pase.
   - Secuencia con fuentes listas: conteo 2.2 s, nombre ~1.06 s, cortina 0.52 s → ~3.8 s.
   - Al cerrar: marca sessionStorage 'intro-vista', pone .intro-hecha y avisa con el evento
     'intro-fin' en document (js/hero-3d.js lo espera para no competir con la intro). */
(function () {
  var html = document.documentElement;
  if (!html.classList.contains('intro-activo')) return;

  var intro = document.getElementById('intro');
  var terminado = false;
  var timers = [];
  var raf = 0;

  function marcarVista() {
    try { sessionStorage.setItem('intro-vista', '1'); } catch (e) { /* storage bloqueado */ }
  }
  function yaVista() {
    try { return !!sessionStorage.getItem('intro-vista'); } catch (e) { return true; }
  }
  function avisar() {
    var ev;
    try { ev = new Event('intro-fin'); } catch (e) {
      ev = document.createEvent('Event'); ev.initEvent('intro-fin', false, false);
    }
    document.dispatchEvent(ev);
  }

  function terminar(inmediato) {
    if (terminado) return;
    terminado = true;
    // Si la salvaguarda del <head> ya cerró la intro, no se vuelve a mostrar ni a avisar
    var yaCerrada = !html.classList.contains('intro-activo') && !html.classList.contains('intro-saliendo');
    if (yaCerrada) inmediato = true;
    if (raf && window.cancelAnimationFrame) cancelAnimationFrame(raf);
    for (var i = 0; i < timers.length; i++) clearTimeout(timers[i]);
    timers = [];
    document.removeEventListener('keydown', alTeclear);
    window.removeEventListener('resize', medir);
    if (intro) intro.removeEventListener('pointerdown', alTocar);
    marcarVista();
    html.classList.add('intro-hecha');
    if (inmediato) {
      html.classList.remove('intro-activo', 'intro-saliendo', 'intro-animando');
    } else {
      // La cortina sube (~0.5 s); el nombre del overlay queda encima del nombre real
      // (misma posición y tamaño) hasta que la cortina termina y el overlay desaparece.
      html.classList.add('intro-saliendo');
      html.classList.remove('intro-activo');
      setTimeout(function () { html.classList.remove('intro-saliendo', 'intro-animando'); }, 520);
    }
    if (!yaCerrada) avisar();
  }

  // Comprobación defensiva (el script del <head> ya la hizo)
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var ancla = !!(location.hash && location.hash.length > 1);
  if (!intro || yaVista() || reduce || ancla) { terminar(true); return; }

  function alTeclear(e) {
    if (e.key === 'Escape' || e.key === 'Enter' || e.key === 'Tab') terminar(true);
  }
  function alTocar() { terminar(true); }

  document.addEventListener('keydown', alTeclear);
  intro.addEventListener('pointerdown', alTocar);
  timers.push(setTimeout(function () { terminar(true); }, 8000));
  html.classList.add('intro-animando');

  var digitos = intro.querySelectorAll('.intro-dig');
  var nombre = intro.querySelector('.intro-nombre');
  var lineas = intro.querySelectorAll('.intro-linea');
  var filas = [document.querySelector('#hero .row-1'), document.querySelector('#hero .row-2')];
  var h1 = document.querySelector('#hero .hero-name');

  // Letras del overlay, tomadas del nombre real (decorativas: el overlay es aria-hidden)
  var total = 0;
  for (var l = 0; l < lineas.length; l++) {
    var texto = filas[l] ? filas[l].textContent.trim() : '';
    for (var c = 0; c < texto.length; c++) {
      var s = document.createElement('span');
      s.className = 'intro-letra';
      s.textContent = texto.charAt(c);
      s.style.setProperty('--i', String(total));
      lineas[l].appendChild(s);
      total++;
    }
  }

  // Copia tamaño y posición del nombre real para que el relevo no salte
  function medir() {
    if (!h1 || !nombre) return;
    var cs = window.getComputedStyle(h1);
    if (cs && cs.fontSize) nombre.style.fontSize = cs.fontSize;
    for (var k = 0; k < lineas.length; k++) {
      if (!filas[k]) continue;
      var r = filas[k].getBoundingClientRect();
      lineas[k].style.top = r.top + 'px';
      lineas[k].style.left = r.left + 'px';
      lineas[k].style.width = r.width + 'px';
    }
  }
  window.addEventListener('resize', medir);

  function pintar(v) {
    var txt = ('00' + v).slice(-3);
    for (var d = 0; d < digitos.length; d++) {
      var ch = txt.charAt(d);
      if (digitos[d].textContent !== ch) digitos[d].textContent = ch;
    }
  }

  // Conteo (easeOutCubic: se frena al final y se siente el 90 → 100). En móvil (< 768 px) dura 1.5 s para
  // que la intro total quede en ~3.1 s; en escritorio sigue en 2.2 s.
  var movil = !!(window.matchMedia && window.matchMedia('(max-width: 767px)').matches);
  var DURACION = movil ? 1500 : 2200;
  var RETRASO = 80;        // entre el 100 y la primera letra (igual que css/intro.css)
  var ESCALON = 40;        // entre letras (igual que css/intro.css)
  var LETRA = 500;         // duración de cada letra (igual que css/intro.css)

  function mostrarNombre() {
    medir();
    intro.classList.add('intro--nombre');
    var fin = RETRASO + Math.max(0, total - 1) * ESCALON + LETRA + 40;
    timers.push(setTimeout(function () { terminar(false); }, fin));
  }

  function contar() {
    if (terminado) return;
    medir();
    var t0 = null;
    function paso(ahora) {
      if (terminado) return;
      if (!html.classList.contains('intro-activo')) { terminar(true); return; }
      if (t0 === null) t0 = ahora;
      var p = Math.min(1, (ahora - t0) / DURACION);
      pintar(Math.round(100 * (1 - Math.pow(1 - p, 3))));   // easeOutCubic
      if (p < 1) raf = requestAnimationFrame(paso);
      else mostrarNombre();
    }
    raf = requestAnimationFrame(paso);
  }

  // El conteo no arranca antes de que carguen las fuentes (tope 1.5 s para no bloquear)
  var arrancado = false;
  function arrancar() { if (!arrancado) { arrancado = true; contar(); } }
  if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
    document.fonts.ready.then(arrancar, arrancar);
  } else {
    arrancar();
  }
  timers.push(setTimeout(arrancar, 1500));
})();
