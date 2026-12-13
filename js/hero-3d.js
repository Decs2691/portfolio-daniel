/* Escena 3D opcional del Hero: bloques de hielo translúcidos y partículas (Three.js).
   Reglas del spec (sección 5.4):
   - Se carga diferida (después de load + requestIdleCallback) con import dinámico.
   - No se carga con prefers-reduced-motion, en equipos lentos (<= 4 núcleos, <= 4 GB, saveData)
     ni en pantallas de celular (< 768 px). En esos casos queda el fondo 2D de css/hero.css.
   - Se pausa cuando el Hero sale de pantalla o la pestaña está oculta.
   - Si falla la descarga, no pasa nada: queda el fondo 2D.
   - No arranca mientras la intro (js/intro.js) está en pantalla. */
(function () {
  const hero = document.getElementById('hero');
  const canvas = document.getElementById('hero-3d');
  if (!hero || !canvas) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pequeno = window.matchMedia('(max-width: 767px)').matches;
  const nucleos = navigator.hardwareConcurrency || 8;
  const memoria = navigator.deviceMemory || 8;
  const ahorro = !!(navigator.connection && navigator.connection.saveData);
  if (reduce || pequeno || nucleos <= 4 || memoria <= 4 || ahorro) return;

  const THREE_URL = 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js';

  function cuandoInactivo(fn) {
    if ('requestIdleCallback' in window) requestIdleCallback(fn, { timeout: 4000 });
    else setTimeout(fn, 1500);
  }
  function arrancar() {
    import(THREE_URL).then(montar).catch(function () { /* sin 3D: queda el fondo 2D */ });
  }
  // Si la intro está en pantalla, la escena espera a que termine (evento 'intro-fin' de
  // js/intro.js o de la salvaguarda del <head>; tope de 9 s) para no competir con ella.
  function trasIntro(fn) {
    if (!document.documentElement.classList.contains('intro-activo')) { fn(); return; }
    let hecho = false;
    const ir = function () { if (!hecho) { hecho = true; fn(); } };
    document.addEventListener('intro-fin', ir, { once: true });
    setTimeout(ir, 9000);
  }
  function preparar() { cuandoInactivo(function () { trasIntro(arrancar); }); }
  if (document.readyState === 'complete') preparar();
  else window.addEventListener('load', preparar, { once: true });

  function montar(THREE) {
    const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: false, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

    const escena = new THREE.Scene();
    const camara = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camara.position.set(0, 0, 14);

    escena.add(new THREE.AmbientLight(0xffffff, 0.35));
    const luzT = new THREE.PointLight(0x3fd0c9, 40, 40);
    luzT.position.set(6, 4, 6);
    escena.add(luzT);
    const luzD = new THREE.PointLight(0xffb38a, 35, 40);
    luzD.position.set(-6, -3, 5);
    escena.add(luzD);

    // Bloques de hielo (12 icosaedros facetados, translúcidos)
    const geo = new THREE.IcosahedronGeometry(1, 0);
    const mat = new THREE.MeshStandardMaterial({
      color: 0xedf6f5, roughness: 0.15, metalness: 0.1,
      transparent: true, opacity: 0.32, flatShading: true
    });
    const bloques = [];
    for (let i = 0; i < 12; i++) {
      const m = new THREE.Mesh(geo, mat);
      m.scale.setScalar(0.35 + Math.random() * 0.9);
      m.position.set((Math.random() - 0.5) * 18, (Math.random() - 0.5) * 9, (Math.random() - 0.5) * 6 - 2);
      m.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      m.userData = { vel: 0.1 + Math.random() * 0.25, fase: Math.random() * Math.PI * 2, y0: m.position.y };
      bloques.push(m);
      escena.add(m);
    }

    // Partículas (500 puntos turquesa)
    const N = 500;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 12 - 3;
    }
    const geoP = new THREE.BufferGeometry();
    geoP.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const puntos = new THREE.Points(geoP, new THREE.PointsMaterial({
      color: 0x3fd0c9, size: 0.05, transparent: true, opacity: 0.6, depthWrite: false
    }));
    escena.add(puntos);

    let alto = hero.offsetHeight;
    function ajustar() {
      alto = hero.offsetHeight;
      const w = hero.clientWidth;
      const h = hero.clientHeight;
      renderer.setSize(w, h, false);
      camara.aspect = w / h;
      camara.updateProjectionMatrix();
    }
    ajustar();
    new ResizeObserver(ajustar).observe(hero);

    let px = 0, py = 0;
    window.addEventListener('pointermove', function (e) {
      px = e.clientX / window.innerWidth - 0.5;
      py = e.clientY / window.innerHeight - 0.5;
    }, { passive: true });

    let visible = true;
    let corriendo = false;
    const t0 = performance.now();

    function cuadro(ahora) {
      if (!visible || document.hidden || cubierto()) { corriendo = false; return; }
      const t = (ahora - t0) / 1000;
      for (const b of bloques) {
        b.rotation.x += 0.015 * b.userData.vel;
        b.rotation.y += 0.02 * b.userData.vel;
        b.position.y = b.userData.y0 + Math.sin(t * b.userData.vel + b.userData.fase) * 0.4;
      }
      puntos.rotation.y = t * 0.02;
      camara.position.x += (px * 1.6 - camara.position.x) * 0.04;
      camara.position.y += (-py * 1.0 - camara.position.y) * 0.04;
      camara.lookAt(0, 0, 0);
      renderer.render(escena, camara);
      requestAnimationFrame(cuadro);
    }
    // Con el Hero fijado, Trabajos lo tapa del todo al pasar su altura: ahí la escena deja de dibujar.
    function cubierto() { return window.scrollY >= alto; }
    function reanudar() {
      if (!corriendo && visible && !document.hidden && !cubierto()) {
        corriendo = true;
        requestAnimationFrame(cuadro);
      }
    }

    new IntersectionObserver(function (entradas) {
      visible = entradas[0].isIntersecting;
      reanudar();
    }, { threshold: 0 }).observe(hero);
    document.addEventListener('visibilitychange', reanudar);
    window.addEventListener('scroll', reanudar, { passive: true });

    hero.classList.add('hero--3d');
    reanudar();
  }
})();
