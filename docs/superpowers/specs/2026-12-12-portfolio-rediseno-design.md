# Spec: rediseño del portfolio de Daniel Cantor

- Fecha: 12 de diciembre de 2026
- Repo: `Decs2691/portfolio-daniel` (carpeta local `~/Desktop/portfolio-daniel`)
- Rama de trabajo: `rediseno` · Copia de seguridad del sitio actual: tag `v1-original` (commit `34ad0ad`)
- Sitio en producción (no cambia hasta la aprobación final): `portfolio-daniel-kxgb.onrender.com`

---

## 1. Objetivo

Modernizar el portfolio con un diseño elegante, sobrio, dinámico y bonito, sin perder nada del contenido actual, y añadir una sección de trabajos (grid de 12 tarjetas) que muestre videos, sitios web y apps. El link no cambia. La prioridad número uno es que la página sea fluida y rápida en cualquier dispositivo.

## 2. Principios del proceso

1. **Nada se elimina.** Todo el contenido actual se conserva; solo cambia el diseño y se añade contenido nuevo.
2. **Fluidez antes que efectos.** Si un efecto baja el rendimiento, se simplifica o se quita (ver sección 8).
3. **El sitio actual no se toca hasta que Daniel apruebe.** Todo se trabaja en `rediseno` y se revisa en una vista previa separada.
4. **Prohibido correr servidores locales en el Mac de Daniel** (`npm run dev`, `python -m http.server`, previews locales, etc.): el equipo se congela. Toda verificación (visual, funcional y Lighthouse) se hace en la vista previa publicada en Render.
5. **El `git push` lo hace siempre Daniel** manualmente en su Terminal. Los agentes dejan los commits listos en local.
6. **Un subagente por tarea.** La sesión principal planifica y coordina; no ejecuta el trabajo directamente. Las tareas independientes pueden correr en paralelo, salvo edición de video, que va de a un agente a la vez.
7. **Los originales de video nunca se modifican.** Se generan copias optimizadas en el repo.
8. **Cada hito se publica en la vista previa y Daniel lo revisa** antes de pasar al siguiente.

## 3. Alcance

**Dentro del alcance**
- Nuevo diseño visual de todo el sitio (paleta, tipografía, animaciones, layout).
- Hero renovado con tipografía grande animada.
- Nueva sección "Trabajos": grid 4x3 con filtros y vista de detalle.
- Construcción de 2 sitios demo (piscinas, roofing) y 3 apps demo estáticas (C&G Casa, FloRide anonimizada, CG Audit), más la integración de Soul Candle.
- Renovación visual de About, Casos de cliente (el Projects actual), Experience, Skills y Contact.
- Mayor protagonismo de IA y automatización.
- ES/EN funcional en todo el sitio, incluidos meta tags y footer.
- Optimización de rendimiento y limpieza de archivos sin uso (hito 6).

**Fuera del alcance:** ver sección 14.

## 4. Contenido (inventario de lo que se conserva y lo que se añade)

### 4.1 Se conserva (rediseñado)

| Sección actual | Qué pasa |
|---|---|
| Hero | Se renueva con tipografía grande animada; mismo mensaje. |
| About (bio + estadísticas animadas: 6+, 40 %, 18 %, 35 %) | Se conserva con los mismos textos y cifras. Las cifras se revisan solo en el hito 7 (Pendientes). |
| Projects (Col Ventures/CG Audit, The Lord of the Groom, Red Arrow Inn) | Pasa a llamarse **"Casos de cliente"** (ES) / **"Client cases"** (EN). Ver 4.3. |
| Experience (Freelance, Red Arrow, Cantor & González, LLM Delivery) | Mismas entradas, fechas, viñetas y etiquetas; nuevo diseño de línea de tiempo. |
| Skills | Se conserva todo; IA y automatización pasan a ser el primer grupo, con más peso visual. |
| Contact + formulario Formspree | Mismo endpoint de Formspree; nuevo diseño. |
| CV descargable (`CV_Daniel_Cantor_2026.pdf`) | Se conserva, visible en nav y en Contact. |
| Toggle ES/EN | Se conserva y se completa (ver hito 6). |
| Barra de redes (LinkedIn, Instagram @soydandandan, TikTok) | Se conserva. |

### 4.2 Se añade

- **Sección "Trabajos" / "Work"**: grid de 12 tarjetas (sección 7), ubicada justo después del Hero. Debajo del grid: invitación a ver más trabajo en Instagram @soydandandan y a escribir por correo o redes.
- **Protagonismo de IA y automatización**: una línea en el Hero que mencione IA y automatización, el grupo de Skills de IA primero, y las herramientas de IA visibles en el detalle de cada tarjeta del grid. No se quita ningún otro skill.
- **Contacto visible completo**: correo, teléfono, LinkedIn, Instagram, TikTok y formulario. Se usan los datos actuales que ya están en `index.html` (Daniel confirmó que el teléfono va visible).

### 4.3 Decisión sobre los 3 casos del Projects actual

Los 3 casos se mantienen en una sección propia **"Casos de cliente"**, ubicada entre "Trabajos" y "Experience", con 3 tarjetas grandes de vidrio (mismo lenguaje visual que el grid). Cada tarjeta conserva **literalmente** el nombre, las viñetas en EN y ES (los `data-proj-pts` y `data-proj-pts-es` actuales), el logo y el enlace externo de hoy. No se pierde ninguna métrica ni texto.

Motivo: el grid es fijo de 12 piezas de trabajo concreto (videos, webs, apps); los casos de cliente son resultados de marketing con métricas y necesitan su propio espacio. Además se enlazan entre sí:
- La tarjeta 12 del grid (CG Audit) enlaza al caso Col Ventures/CG Audit.
- Las tarjetas 4 y 5 del grid (videos de The Lord of the Groom) enlazan al caso The Lord of the Groom.

La nota actual "A featured selection. Work from the last 6 years" se conserva en esta sección.

## 5. Diseño visual

### 5.1 Dirección
Mezcla elegante, sobria, dinámica y bonita. Base sobria crema/negro, con detalles de neón solo como acento.

### 5.2 Paleta de marca
| Rol | Color | Uso |
|---|---|---|
| Fondo claro | Crema | Fondo principal de secciones claras |
| Fondo oscuro / texto | Negro | Texto principal, secciones oscuras (Hero y Trabajos) |
| Acento 1 | Turquesa | Enlaces, filtros activos, etiquetas, brillo de neón |
| Acento 2 | Durazno | Sustituye al terracota actual: botones de acción, detalles, hover |
| Neón | Turquesa y durazno con resplandor (`text-shadow` / `box-shadow`) | Solo en acentos puntuales: bordes de tarjeta en hover, filtro activo, palabra clave del hero |

Sin morado. El terracota actual desaparece por completo. Los valores hexadecimales exactos se fijan en el hito 1 como variables CSS (`--c-crema`, `--c-negro`, `--c-turquesa`, `--c-durazno`) y se validan con contraste AA para texto.

### 5.3 Referentes y cómo se usan
- **Igloo (referente principal):** cada proyecto es un bloque de vidrio/hielo translúcido con profundidad, que se inclina siguiendo el cursor y se expande al hacer clic. Se aplica a las tarjetas del grid y a las de Casos de cliente.
- **Mat Voyce:** tipografía grande animada con el scroll, usada **solo** en el Hero y en los títulos de sección. Se modera: sin colores saturados ni estética de redes sociales.
- **K95:** sensación de proyectos flotando (leve flotación y parallax suave de las tarjetas).
- **Emotion Agency:** descartado (WebGL completo, demasiado pesado).

### 5.4 Técnica de los efectos
- **Vidrio:** CSS puro: `backdrop-filter: blur()`, fondos semitransparentes, bordes con degradado sutil, sombras en capas.
- **Inclinación (tilt):** `transform: perspective() rotateX() rotateY()` calculado con el cursor, con `requestAnimationFrame` y solo en dispositivos con puntero fino (`@media (hover: hover) and (pointer: fine)`). En táctil no hay tilt.
- **Expansión al clic:** transición FLIP (posición inicial a final con `transform`), sin animar `width`/`height`/`top`/`left`.
- **Animaciones de scroll:** se mantiene GSAP + ScrollTrigger (ya están en el sitio). No se añaden librerías pesadas de animación ni de scroll suave.
- **Escena 3D opcional:** una sola escena ligera de Three.js de fondo (por ejemplo, partículas o bloques de hielo flotando en el Hero). Reglas:
  - Se carga de forma diferida, después de que la página es interactiva (`requestIdleCallback` o al terminar la carga), con import dinámico.
  - No se carga si `prefers-reduced-motion: reduce`, si el dispositivo es lento (`navigator.hardwareConcurrency <= 4`, `navigator.deviceMemory <= 4` o `saveData` activo) ni en pantallas pequeñas de celular.
  - Fallback 2D: degradado CSS animado con los colores de marca.
  - Se pausa cuando el Hero sale de pantalla o la pestaña está oculta.
  - Si en la medición del hito 6 baja el puntaje, se elimina y queda solo el fallback.
- **`prefers-reduced-motion`:** desactiva tilt, flotación, animación tipográfica y 3D; deja transiciones de opacidad cortas.

### 5.5 Tipografía (decisión)
- **Títulos y Hero:** **Fraunces** (variable, con ejes de peso y tamaño óptico, incluida itálica). Sustituye a Playfair Display: mantiene el carácter serif elegante en itálica que hoy distingue al sitio, y al ser variable permite animar el peso con el scroll (efecto Mat Voyce) con un solo archivo.
- **Texto:** **DM Sans** (variable), la misma de hoy, por continuidad y legibilidad.
- **Rendimiento:** fuentes autoalojadas en el repo (no Google Fonts), formato WOFF2, subconjunto latino (incluye tildes y ñ), `font-display: swap`. Máximo 3 archivos (Fraunces normal, Fraunces itálica, DM Sans). Solo la fuente del Hero lleva `<link rel="preload">`.

## 6. Estructura de la página (orden)

1. Nav fija: logo/nombre, enlaces de sección, toggle ES/EN, botón CV.
2. Hero (tipografía grande animada + línea de IA y automatización + fondo 3D opcional o fallback 2D).
3. Trabajos (grid 4x3 con filtros) + invitación a Instagram @soydandandan y contacto.
4. Casos de cliente (3 tarjetas).
5. About (bio + estadísticas).
6. Experience.
7. Skills (IA y automatización primero).
8. Contact (correo, teléfono, redes, formulario Formspree, CV).
9. Footer (ES/EN funcional) + barra de redes.

## 7. Grid de trabajos y vista de detalle

### 7.1 Layout
- 12 tarjetas en 4 columnas x 3 filas en escritorio (≥ 1200 px).
- Tablet (768–1199 px): 3 columnas; en el rango bajo de tablet (768–899 px) pueden ser 2.
- Celular (< 768 px): 2 columnas; en pantallas muy angostas (< 400 px), 1 columna.
- Orden por defecto: los 6 videos, luego los 3 websites, luego las 3 apps (numeración de la sección 7.4).

### 7.2 Filtros
- Botones: **Todo / Video / Web / Apps** (EN: **All / Video / Web / Apps**).
- Al filtrar, las tarjetas que no aplican se ocultan con transición de opacidad y reordenamiento FLIP; nada se recarga.
- El filtro activo lleva el acento de neón turquesa.

### 7.3 Tarjeta y detalle
**Tarjeta (estado cerrado):** bloque de vidrio con imagen de portada (o clip corto en las de video), título, tipo (Video/Web/App) y etiqueta **Real / Demo / Concepto**.

**Detalle (al hacer clic):** la tarjeta se expande suavemente a una vista de detalle (modal de pantalla completa en celular) que muestra:
1. Qué es.
2. Qué hizo Daniel.
3. Herramientas usadas (con las de IA destacadas).
4. Etiqueta Real / Demo / Concepto.
5. Enlace al sitio o demo, o el video completo.
6. Botón de contacto (lleva a la sección Contact).

Accesibilidad: se abre y cierra con teclado (Enter, Esc), el foco queda dentro del detalle mientras está abierto y vuelve a la tarjeta al cerrar; botón de cerrar visible; la URL lleva un hash (`#trabajo-crispetas`, etc.) para poder compartir un trabajo directo.

**Debajo del grid:** "Ver más trabajo en Instagram @soydandandan" (enlace) y una invitación a escribir por correo o redes. Bajo el bloque de videos también aparece el enlace "ver más en Instagram @soydandandan".

#### Dinámica de las tarjetas de Websites y Apps

- **Sin sitios en vivo en el grid:** en el grid NO se incrustan iframes ni sitios en vivo (pesaría y se atascaría).
- **Websites:** la tarjeta muestra la captura larga del sitio (WebP) dentro de un marco de navegador de vidrio. Al pasar el cursor, la captura se desplaza hacia arriba simulando scroll (CSS `transform`, sin video) y la tarjeta se inclina levemente. En celular (sin cursor), la animación de scroll corre una sola vez cuando la tarjeta entra en pantalla.
- **Apps:** marco de celular/pantalla de vidrio con elementos en capas (gráficas, tarjetas, botones) a distintas profundidades que se mueven con el cursor (parallax estilo Igloo). En celular, una sola animación al entrar en pantalla.
- **Videos:** clip corto en bucle (ya definido en la sección 8).
- **Detalle al hacer clic:** se carga el demo estático dentro de un marco (iframe con carga diferida, de uno en uno), con interruptor **Escritorio / Celular** y botón **"Abrir en pestaña nueva"**.
- **Variedad sin perder unidad:** cada tipo conserva el mismo lenguaje de vidrio y la misma paleta, pero con un movimiento distinto para que el grid no se vea uniforme. Solo propiedades baratas (`transform` / `opacity`); se respeta `prefers-reduced-motion` (sin scroll simulado ni parallax; la captura o la pantalla quedan estáticas).

### 7.4 Inventario de los 12 ítems

| # | Tipo | Ítem | Etiqueta | Fuente / origen | Notas |
|---|---|---|---|---|---|
| 1 | Video | Crispetas vs 5 IAs | Real | Video de Daniel. Candidato: `~/Downloads/Crispetas.mp4` | Archivo a confirmar (Pendientes). |
| 2 | Video | Serie Avengers/Doomsday, video 3 | Real | `~/Desktop/Audit code/videos-dic/video_marvel_03/video03_que_ver_v3.mp4` | Usa material de Marvel. Se presenta como contenido propio de marca personal de Daniel, no como trabajo para cliente. |
| 3 | Video | Comandos de Gemini | Real | Video de Daniel | Archivo a confirmar entre los entregados (Pendientes). |
| 4 | Video | The Lord of the Groom: reel de ~5M de vistas | Real | Video de cliente | Cifra respaldada por pantallazos que tiene Daniel. Daniel tiene permiso de la cliente. Enlaza al caso de cliente. |
| 5 | Video | The Lord of the Groom: groomer atendiendo un perro con su bebé al fondo | Real | Video de cliente | Con permiso de la cliente. Enlaza al caso de cliente. |
| 6 | Video | Velas de Liviana | Concepto, no publicado | Candidatos en `~/Desktop/Audit code/liviana-velas/final_v2/` | Daniel tiene permiso. La elección del video la hace otro agente (Pendientes). |
| 7 | Web | Piscinas | Demo | A construir | Negocio ficticio. Sitio estático. |
| 8 | Web | Roofing | Demo | A construir | Negocio ficticio. Sitio estático. |
| 9 | Web | Soul Candle | Real | Repo privado repo privado de Soul Candle | Proyecto real aún sin lanzar. Fotos de producto temporales generadas con Gemini; Daniel las reemplaza por reales. Stripe real: ver Pendientes. |
| 10 | App | C&G Casa (CRM/dashboard del hogar) | Demo | Versión estática nueva | **Solo datos inventados.** Nunca datos reales ni conexión a Supabase. |
| 11 | App | FloRide / plataforma DSP | Demo | Copia del repo repo privado original de la plataforma | Anonimizada (sección 9). Nunca se toca el original. |
| 12 | App | CG Audit (herramienta propia de auditoría web) | Real | Producto propio de Daniel | Usa el nombre consistente que se defina en Pendientes. Enlaza al caso de cliente Col Ventures/CG Audit. |

Los 4 archivos de video entregados por Daniel están en `~/Downloads/` con nombres que empiezan por `AQ...` (descargas de Instagram). Su asignación a los ítems 1, 3, 4 y 5 la está determinando otro agente y queda pendiente de confirmación.

**Excluidos del grid:** un proyecto personal ajeno al portafolio y cualquier contenido de clínicas.

### 7.5 Websites y apps demo: cómo se publican
- Todas son **versiones estáticas** (HTML/CSS/JS) dentro del mismo repo, en carpetas propias, por ejemplo `/trabajos/piscinas/`, `/trabajos/roofing/`, `/trabajos/cg-casa/`, `/trabajos/floride/`, `/trabajos/cg-audit/`. Motivo: el Static Site de Render no ejecuta servidor, y las apps con backend en el plan gratis se duermen.
- Los datos falsos van incrustados en el propio JS o en un JSON estático.
- Cada demo muestra un aviso discreto: "Demo con datos ficticios".
- Soul Candle: el detalle del grid enlaza al sitio real si ya está publicado y listo; si no, se muestran capturas y el enlace queda desactivado hasta el lanzamiento (ver Pendientes).
- CG Audit: el detalle enlaza a la herramienta real en producción y, si conviene, a una demo estática con un ejemplo de reporte ya generado (sin llamadas a la API de Claude desde el portfolio).

## 8. Reglas de rendimiento (regla número uno)

La página no puede atascarse en ningún proceso. Reglas duras:

1. **Carga inmediata del contenido:** Hero y texto se pintan sin esperar al 3D, a los videos ni a las fuentes secundarias. Sin pantallas de carga ("loaders") que bloqueen.
2. **Videos de tarjeta:** clips cortos (≈ 3–6 s), comprimidos (H.264/MP4 y opcionalmente WebM), sin sonido, en bucle, con `muted playsinline loop preload="none"` y una imagen póster ligera.
3. **Carga diferida:** el clip de una tarjeta no se descarga hasta que la tarjeta es visible (`IntersectionObserver`). Se pausa al salir de pantalla.
4. **Máximo 2 clips reproduciéndose a la vez.**
5. **Video completo:** solo se carga al abrir el detalle de la tarjeta, y se descarga del DOM al cerrarlo.
6. **Imágenes:** WebP o AVIF (con fallback), del tamaño justo con `srcset`/`sizes`, `loading="lazy"` y `decoding="async"` excepto en el Hero; `width` y `height` explícitos para evitar saltos de diseño.
7. **JavaScript:** GSAP + ScrollTrigger con `defer`; Three.js solo con import dinámico diferido; sin frameworks pesados; sin dependencias nuevas que no estén justificadas en este spec.
8. **Animaciones:** solo `transform` y `opacity`. `backdrop-filter` limitado a las tarjetas visibles; si en celular afecta la fluidez, se reemplaza por un fondo semitransparente sin desenfoque.
9. **Objetivo Lighthouse móvil**, medido en la vista previa publicada (nunca en local): Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95; LCP < 2,5 s, CLS < 0,1, TBT < 200 ms.
10. **Regla de recorte:** si un efecto impide cumplir el punto 9, se simplifica o se quita. El rendimiento manda sobre el efecto.
11. **Originales intactos:** los videos originales nunca se modifican; las copias optimizadas (clips de tarjeta, videos completos comprimidos y pósters) se generan en una carpeta del repo, por ejemplo `/media/`.
12. **Peso:** ningún video completo dentro del repo debe superar ~8 MB; si un video lo supera, se comprime más o se enlaza a su publicación en Instagram en lugar de alojarlo.

## 9. Anonimización y datos personales

### 9.1 C&G Casa
- La demo se construye **desde cero como versión estática** con datos 100 % inventados (nombres, montos, listas de mercado, eventos).
- Nunca se copian datos reales, credenciales, claves ni URLs de Supabase. No hay llamadas de red a Supabase.

### 9.2 FloRide / plataforma DSP
- Se trabaja sobre una **copia**; el repo original repo privado original de la plataforma y el sitio sitio original de la plataforma no se tocan.
- Se reemplazan **todos** los nombres de personas (las del equipo del cliente y todas las demás) por nombres ficticios.
- Se reemplazan todos los teléfonos, correos y direcciones por datos ficticios.
- Recomendación (a aplicar salvo que Daniel diga lo contrario): neutralizar el nombre de la empresa cliente real y el código de bodega (por ejemplo, "Demo Delivery Co." y "XYZ1").
- Se eliminan claves, tokens y variables de entorno de la copia.
- **Barrido final obligatorio:** búsqueda (`grep -ri`) en todos los archivos de la copia de cada nombre original, de patrones de teléfono, de correos, del nombre de la empresa y del código de bodega. El resultado debe ser cero coincidencias antes de publicar.

### 9.3 Revisión general (hito 6)
- Barrido de todo el sitio para confirmar que no hay datos personales de terceros. Los únicos datos de contacto visibles son los de Daniel (los actuales).
- Nada de contenido de clínicas ni de la rifa.

## 10. Hosting y flujo de vista previa

### 10.1 Situación
- El sitio sigue en **Render como Static Site** (confirmado por Daniel). No se apaga y el link de siempre no cambia.
- El link de siempre sigue mostrando el sitio viejo (rama `main`) hasta que Daniel apruebe.
- Copia de seguridad: tag `v1-original`. Para volver al sitio original en cualquier momento basta con regresar `main` a ese tag.

### 10.2 Crear la vista previa (Daniel lo hace en su cuenta de Render)
Requisito previo: Daniel sube la rama con `git push origin rediseno` en su Terminal.

Paso a paso:
1. Entrar a dashboard.render.com con su cuenta.
2. Clic en **New +** y elegir **Static Site**.
3. Conectar o seleccionar el repo `Decs2691/portfolio-daniel`.
4. Nombre: `portfolio-daniel-preview` (o similar).
5. **Branch:** `rediseno` (importante: no `main`).
6. **Build Command:** dejar vacío (el sitio es HTML/CSS/JS estático; si Render lo exige, poner `echo ok`).
7. **Publish Directory:** `.` (la raíz del repo, igual que el sitio actual).
8. Clic en **Create Static Site** y esperar a que termine el despliegue.
9. Copiar la URL nueva (`https://portfolio-daniel-preview-xxxx.onrender.com`) y compartirla en el chat.
10. Verificar que **Auto-Deploy** esté activo: cada `git push origin rediseno` actualiza la vista previa.
11. Opcional: en **Settings**, añadir una regla de encabezado `X-Robots-Tag: noindex` para que Google no indexe la vista previa.

### 10.3 Ciclo de cada hito
1. Un subagente hace el trabajo en la rama `rediseno` y deja el commit en local.
2. Daniel ejecuta `git push origin rediseno`.
3. Render actualiza la vista previa sola.
4. Se verifica en la URL publicada (visual, funcional, celular y, en el hito 6, Lighthouse).
5. Daniel revisa y pide correcciones; se repite hasta que lo apruebe.

### 10.4 Cambio final
- Si Daniel aprueba: se une `rediseno` a `main` (merge) y Daniel hace `git push origin main`; el link de siempre muestra el sitio nuevo.
- Si no le gusta: no se une; el sitio de siempre queda igual.
- Después del cambio, el Static Site de vista previa se puede borrar o dejar para futuros cambios (decisión de Daniel).

## 11. Hitos

Cada hito termina publicado en la vista previa y revisado por Daniel antes de seguir.

| # | Hito | Entregable | Criterio de aceptación |
|---|---|---|---|
| 1 | Base | Hero, paleta, tipografía, animaciones base, nav, fondo 3D opcional con fallback | Hero carga al instante; paleta sin terracota ni morado; reduced-motion respetado; Daniel aprueba el estilo. |
| 2 | Grid | Grid 4x3 con tarjetas de vidrio, tilt, filtros y detalle al clic, con contenido de ejemplo | Filtros y detalle funcionan con mouse, táctil y teclado; responsive 4/3/2/1 columnas. |
| 3 | Videos reales | Ítems 1–6 con clips de tarjeta y videos completos optimizados | Carga diferida, máximo 2 clips a la vez, video completo solo en detalle; originales intactos. |
| 4 | Websites y apps demo | Ítems 7–12: piscinas, roofing, Soul Candle, C&G Casa, FloRide anonimizada, CG Audit | Demos estáticas funcionando; barrido de anonimización de FloRide en cero; C&G Casa sin datos reales. |
| 5 | Secciones de siempre | Casos de cliente, About, Experience, Skills, Contact renovados | Todo el contenido actual presente (comparación contra `v1-original`); formulario Formspree envía; teléfono, correo y redes visibles. |
| 6 | Pulido | Lighthouse en la vista previa, ES/EN completo (incluidos meta tags y footer), revisión de datos personales, limpieza de archivos sin uso | Metas de la sección 8 cumplidas; ningún texto sin traducir; archivos sin uso eliminados. |
| 7 | Revisión final | Resolución de los Pendientes de contenido (sección 15.1) con Daniel | Daniel decide punto por punto; luego decide si se une a `main`. |

## 12. Idiomas (ES/EN)

- Todos los textos nuevos (grid, detalles, filtros, Casos de cliente, Contact) llevan versión ES y EN.
- El toggle cambia también el `lang` del documento, el `<title>`, la meta descripción y las etiquetas Open Graph (hito 6).
- El footer pasa a ser traducible (hoy no lo es).
- Español neutro colombiano: tú, nunca vos.

## 13. Accesibilidad mínima

- Contraste AA en texto sobre vidrio (se oscurece o aclara el fondo de la tarjeta si hace falta).
- Navegación completa con teclado en filtros, tarjetas y detalle.
- `alt` en todas las imágenes; videos de tarjeta decorativos con `aria-hidden`; videos completos con controles.
- El cursor personalizado actual, si se mantiene, no puede ocultar el cursor en elementos interactivos ni en táctil.

## 14. Fuera de alcance

- Proyecto un proyecto personal ajeno al portafolio.
- Cualquier contenido de clínicas.
- Dominio propio nuevo.
- Backend o servidor (todo es estático).
- Cambiar de hosting (se queda en Render).
- Modificar los repos originales de FloRide, CG Audit o C&G Casa.
- Modificar el repo de Soul Candle, con una sola excepción posible: desactivar el pago de Stripe hasta el lanzamiento, y solo si Daniel lo confirma (Pendientes 15.2, punto 5).

## 15. Pendientes conocidos

### 15.1 Contenido (no se tocan ahora; se resuelven en el hito 7)
1. "6+ años" de experiencia frente a la línea de tiempo 2018–2026.
2. C&G Audit aparece como "live" en la web y como "in development" en el CV.
3. Nombres mezclados: C&G Audit / Col Ventures Group (definir un nombre consistente; el ítem 12 lo usará).
4. Amazon en Experience.
5. The Lord of the Groom con nombre y logo (Daniel tiene permiso de la cliente; confirmar que se queda así).
6. Métricas sin respaldo (por ejemplo, "+25 % direct bookings"; la cifra de ~5M de vistas sí tiene respaldo).
7. Limpieza de ~1,3 MB de imágenes sin usar (`Gemini_Generated_Image...`, `download.png`, `n8n-logo...`); se ejecuta en el hito 6 tras confirmar que no se usan.
8. `sitemap.xml` con una sola URL.
9. Meta tags solo en inglés (se corrige en el hito 6).
10. Footer ES/EN no funcional (se corrige en el hito 6).

### 15.2 Material y confirmaciones
1. Asignación de los 4 archivos `AQ...` de `~/Downloads/` a los ítems 1, 3, 4 y 5 (la determina otro agente; Daniel confirma).
2. Confirmar que `~/Downloads/Crispetas.mp4` es la versión final del ítem 1.
3. Elección del video de Velas de Liviana entre los candidatos de `final_v2/` (la hace otro agente; Daniel confirma).
4. Soul Candle: Daniel reemplaza las fotos temporales de Gemini por fotos reales; se ajusta la tarjeta al final.
5. Soul Candle usa Stripe real: confirmar con Daniel si el sitio está listo para recibir pedidos; si no, desactivar el pago hasta el lanzamiento y mostrar el sitio sin checkout activo.
6. FloRide: confirmar con Daniel la neutralización del nombre de la empresa cliente y del código de bodega (recomendado sí).
7. Valores hexadecimales finales de la paleta (se proponen y aprueban en el hito 1).
8. URL de la vista previa de Render, una vez que Daniel la cree.
