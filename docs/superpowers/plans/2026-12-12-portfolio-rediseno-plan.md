# Rediseño del Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Modernizar el portfolio de Daniel (mismo link, Static Site en Render) con un diseño elegante, sobrio y fluido, sin perder nada del contenido actual; este documento detalla el Hito 1 (Base) y esquematiza los hitos 2 a 7.

**Architecture:** Sitio estático HTML/CSS/JS sin framework ni paso de build. El `index.html` único (hoy con todo el CSS y el JS en línea) se separa en archivos CSS por responsabilidad (`css/`) y scripts clásicos con `defer` (`js/`); la paleta y las fuentes viven en variables CSS (`css/tokens.css`) y fuentes WOFF2 autoalojadas (`fonts/`). Las animaciones de entrada son CSS puro (no esperan a JavaScript); GSAP + ScrollTrigger solo hacen las animaciones de scroll, y la escena 3D (Three.js) es opcional, diferida y con fondo 2D de respaldo.

**Tech Stack:** HTML5, CSS (variables, `@font-face`, `backdrop-filter`), JavaScript clásico (sin módulos propios, sin bundler), GSAP 3.12.5 + ScrollTrigger (CDN cdnjs, ya en el sitio), Three.js 0.160.0 (CDN jsDelivr, import dinámico), Fraunces y DM Sans variables (WOFF2, SIL OFL), Formspree (endpoint actual). Verificación: Python 3 (stdlib) y bash, sin servidores.

## Global Constraints

Copiadas del spec aprobado (`docs/superpowers/specs/2026-12-12-portfolio-rediseno-design.md`). Todas las tareas las cumplen aunque no las repitan.

- **Mismo link:** "El link no cambia." El sitio de siempre es `portfolio-daniel-kxgb.onrender.com` y "no cambia hasta la aprobación final".
- **Static Site:** "El sitio sigue en **Render como Static Site** (confirmado por Daniel). No se apaga y el link de siempre no cambia." Todo es estático: "Backend o servidor (todo es estático)" está fuera de alcance.
- **Nada se elimina:** "**Nada se elimina.** Todo el contenido actual se conserva; solo cambia el diseño y se añade contenido nuevo."
- **Paleta:** Fondo claro Crema; Fondo oscuro / texto Negro (secciones oscuras: Hero y Trabajos); Acento 1 Turquesa; Acento 2 Durazno ("Sustituye al terracota actual"); Neón turquesa y durazno con resplandor "Solo en acentos puntuales". "Sin morado. El terracota actual desaparece por completo. Los valores hexadecimales exactos se fijan en el hito 1 como variables CSS (`--c-crema`, `--c-negro`, `--c-turquesa`, `--c-durazno`) y se validan con contraste AA para texto."
- **Reglas duras de rendimiento (sección 8 del spec):**
  1. "**Carga inmediata del contenido:** Hero y texto se pintan sin esperar al 3D, a los videos ni a las fuentes secundarias. Sin pantallas de carga ("loaders") que bloqueen."
  2. "**Videos de tarjeta:** clips cortos (≈ 3–6 s), comprimidos (H.264/MP4 y opcionalmente WebM), sin sonido, en bucle, con `muted playsinline loop preload="none"` y una imagen póster ligera."
  3. "**Carga diferida:** el clip de una tarjeta no se descarga hasta que la tarjeta es visible (`IntersectionObserver`). Se pausa al salir de pantalla."
  4. "**Máximo 2 clips reproduciéndose a la vez.**"
  5. "**Video completo:** solo se carga al abrir el detalle de la tarjeta, y se descarga del DOM al cerrarlo."
  6. "**Imágenes:** WebP o AVIF (con fallback), del tamaño justo con `srcset`/`sizes`, `loading="lazy"` y `decoding="async"` excepto en el Hero; `width` y `height` explícitos para evitar saltos de diseño."
  7. "**JavaScript:** GSAP + ScrollTrigger con `defer`; Three.js solo con import dinámico diferido; sin frameworks pesados; sin dependencias nuevas que no estén justificadas en este spec."
  8. "**Animaciones:** solo `transform` y `opacity`. `backdrop-filter` limitado a las tarjetas visibles; si en celular afecta la fluidez, se reemplaza por un fondo semitransparente sin desenfoque."
  9. "**Objetivo Lighthouse móvil**, medido en la vista previa publicada (nunca en local): Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95; LCP < 2,5 s, CLS < 0,1, TBT < 200 ms."
  10. "**Regla de recorte:** si un efecto impide cumplir el punto 9, se simplifica o se quita. El rendimiento manda sobre el efecto."
  11. "**Originales intactos:** los videos originales nunca se modifican; las copias optimizadas (clips de tarjeta, videos completos comprimidos y pósters) se generan en una carpeta del repo, por ejemplo `/media/`."
  12. "**Peso:** ningún video completo dentro del repo debe superar ~8 MB; si un video lo supera, se comprime más o se enlaza a su publicación en Instagram en lugar de alojarlo."
- **Sin servidores locales:** "**Prohibido correr servidores locales en el Mac de Daniel** (`npm run dev`, `python -m http.server`, previews locales, etc.): el equipo se congela. Toda verificación (visual, funcional y Lighthouse) se hace en la vista previa publicada en Render." (El archivo `.claude/launch.json` del repo define un `http.server`: no se usa nunca.)
- **Push solo de Daniel:** "**El `git push` lo hace siempre Daniel** manualmente en su Terminal. Los agentes dejan los commits listos en local."
- **Anonimización con grep en cero:** "**Barrido final obligatorio:** búsqueda (`grep -ri`) en todos los archivos de la copia de cada nombre original, de patrones de teléfono, de correos, del nombre de la empresa y del código de bodega. El resultado debe ser cero coincidencias antes de publicar." C&G Casa: "**Solo datos inventados.** Nunca datos reales ni conexión a Supabase."
- **Stripe de Soul Candle:** "Soul Candle usa Stripe real: confirmar con Daniel si el sitio está listo para recibir pedidos; si no, desactivar el pago hasta el lanzamiento y mostrar el sitio sin checkout activo." Modificar el repo de Soul Candle está fuera de alcance "con una sola excepción posible: desactivar el pago de Stripe hasta el lanzamiento, y solo si Daniel lo confirma".
- **Sin clínicas:** "Cualquier contenido de clínicas" está fuera de alcance. "Nada de contenido de clínicas ni de la rifa."
- **Sin Rifa:** "Proyecto Rifa Orlando" está fuera de alcance. "**Excluidos del grid:** Rifa Orlando y cualquier contenido de clínicas."
- **Verificación solo en la vista previa publicada:** "Se verifica en la URL publicada (visual, funcional, celular y, en el hito 6, Lighthouse)." "Cada hito se publica en la vista previa y Daniel lo revisa antes de pasar al siguiente."
- **Idioma:** "Español neutro colombiano: tú, nunca vos." Todo texto nuevo lleva versión ES y EN.
- **Rama:** todo se trabaja en `rediseno`; la copia de seguridad es el tag `v1-original` (commit `34ad0ad`).

## Proceso de ejecución (aplica a todo el plan)

- **Un subagente por tarea** (principio del proyecto de Daniel). La sesión principal coordina, revisa el entregable de cada tarea y no ejecuta el trabajo.
- **Modelos:** Opus 5.5 para edición, refactor y documentación (todas las tareas del Hito 1); Sonnet 5.5 para cualquier tarea de video (Hito 3, de a un agente a la vez); Haiku 4.5 para búsquedas e inventarios.
- **Antes de cada tarea:** `cd /Users/danielcantorsoto/Desktop/portfolio-daniel && git branch --show-current` debe imprimir `rediseno`. Si no, `git checkout rediseno`.
- **Nunca** `git push`, nunca `python3 -m http.server`, `npm run dev` ni la herramienta de vista previa local.
- **Aviso técnico del entorno:** el Mac de Daniel tiene un hook (claude-db) que bloquea cualquier comando de Bash cuyo texto o descripción contenga la palabra inglesa "update" sin "where" (la confunde con SQL). En comandos y descripciones de Bash usa palabras como "cambia", "aplica" o "actualiza" en español.
- **Cómo se verifica sin servidores ni tests:** no hay framework de pruebas y no se puede abrir el sitio en local, así que cada tarea se verifica con (a) `bash tools/verificar.sh` (HTML bien formado, contenido de `v1-original` presente, sin datos prohibidos, paleta, pesos), (b) comprobaciones puntuales con `grep`/`node` indicadas en la tarea y (c) la revisión visual en la vista previa publicada al cerrar el hito (tarea 9). No se inventan pruebas automáticas que no se puedan correr.
- **Commits:** cada tarea termina con un commit en `rediseno`. Mensaje en español, con la línea final `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- **Daniel no hace push hasta terminar la tarea 9** (los commits intermedios del hito pueden verse incompletos).

---

# PARTE A — Hito 1: Base (detallado)

Entregable del hito (spec, sección 11): "Hero, paleta, tipografía, animaciones base, nav, fondo 3D opcional con fallback". Criterio de aceptación: "Hero carga al instante; paleta sin terracota ni morado; reduced-motion respetado; Daniel aprueba el estilo."

## Mapa de archivos del Hito 1

| Archivo | Responsabilidad | Tarea |
|---|---|---|
| `tools/check_html.py` | Revisión estática: etiquetas balanceadas, ids únicos, archivos locales existentes | 1 |
| `tools/check_contenido.py` | Compara contra `v1-original`: textos, claves i18n, atributos, enlaces, diccionario, URLs del JS | 1 |
| `tools/verificar.sh` | Ejecuta todas las comprobaciones de línea de comandos | 1 |
| `css/base.css` | Reset, foco, cursor, rastro, fondo de secciones claras, grano, nav | 2 (se crea), 5 (se reescribe) |
| `css/hero.css` | Hero, botones `.pill-*`, indicador de scroll, fondo 2D, lienzo 3D | 2 (se crea), 6 (se reescribe) |
| `css/secciones.css` | About, Projects, Experience, Skills, Contact, footer, tooltip, títulos animados | 2 (se crea), 3, 4, 5, 7 |
| `css/responsive.css` | Media queries generales (va después de las secciones) | 2 |
| `css/tokens.css` | Variables de color, neón, fuentes y curvas | 3 |
| `css/fonts.css` | `@font-face` de las 3 fuentes autoalojadas | 4 |
| `css/movimiento.css` | `prefers-reduced-motion` (siempre el último CSS) | 7 |
| `fonts/fraunces-latin.woff2`, `fonts/fraunces-italic-latin.woff2`, `fonts/dmsans-latin.woff2`, `fonts/LICENCIAS.txt` | Fuentes WOFF2 latinas y su licencia | 4 |
| `js/i18n.js` | Diccionario ES/EN, `currentLang` y `setLang()` (globales: los usa `onclick`) | 2, 5, 6 |
| `js/main.js` | Reloj, rastro, cursor, nav sólida, revelados, contadores, tooltip, formulario | 2, 3, 5, 6 |
| `js/tipografia.js` | Peso tipográfico animado con el scroll en Hero y títulos | 7 |
| `js/hero-3d.js` | Escena Three.js opcional y diferida | 8 |
| `index.html` | Estructura y contenido; enlaza los CSS y JS | 2, 3, 4, 5, 6, 7, 8 |

Orden de carga final en `<head>`: preload de Fraunces → `fonts.css` → `tokens.css` → `base.css` → `hero.css` → `secciones.css` → `responsive.css` → `movimiento.css` → scripts con `defer`: GSAP → ScrollTrigger → `i18n.js` → `main.js` → `tipografia.js` → `hero-3d.js`.

---

### Task 1: Estructura de archivos y herramientas de verificación

**Modelo:** Opus 5.5

**Files:**
- Create: `tools/check_html.py`
- Create: `tools/check_contenido.py`
- Create: `tools/verificar.sh`
- Create (carpetas vacías con `.gitkeep`): `css/`, `js/`, `fonts/`

**Interfaces:**
- Consumes: el tag `v1-original` (debe existir: `git tag` lo lista).
- Produces: `bash tools/verificar.sh` (código de salida = número de bloques fallidos), `python3 tools/check_html.py [ruta]`, `python3 tools/check_contenido.py`. Todas las tareas siguientes los usan.

- [ ] **Step 1: Comprobar rama y tag**

Run:
```bash
cd /Users/danielcantorsoto/Desktop/portfolio-daniel && git branch --show-current && git tag --list v1-original
```
Expected: `rediseno` y `v1-original`.

- [ ] **Step 2: Crear las carpetas**

Run:
```bash
cd /Users/danielcantorsoto/Desktop/portfolio-daniel && mkdir -p css js fonts tools && touch css/.gitkeep js/.gitkeep fonts/.gitkeep
```

- [ ] **Step 3: Crear `tools/check_html.py`** con este contenido exacto:

```python
#!/usr/bin/env python3
"""Revision estatica de un HTML: etiquetas balanceadas, ids unicos y archivos locales existentes.

Uso: python3 tools/check_html.py [ruta]   (por defecto: index.html en la raiz del repo)
Sale con codigo 1 si encuentra errores. No levanta ningun servidor.
"""
import os
import re
import sys
from html.parser import HTMLParser

VACIAS = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link',
          'meta', 'source', 'track', 'wbr'}
CIERRE_OPCIONAL = {'p', 'li', 'dt', 'dd', 'option', 'tr', 'td', 'th',
                   'thead', 'tbody', 'tfoot', 'html', 'head', 'body'}
EXTERNO = re.compile(r'^(https?:|mailto:|tel:|#|data:|javascript:)')


class Revisor(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.pila = []
        self.errores = []
        self.ids = {}
        self.recursos = []

    def _registrar(self, tag, attrs):
        a = dict(attrs)
        linea = self.getpos()[0]
        ident = a.get('id')
        if ident:
            if ident in self.ids:
                self.errores.append(
                    f"id duplicado '{ident}' (lineas {self.ids[ident]} y {linea})")
            else:
                self.ids[ident] = linea
        for attr in ('href', 'src'):
            valor = a.get(attr)
            if valor and not EXTERNO.match(valor):
                self.recursos.append((valor.split('#')[0].split('?')[0], linea))

    def handle_starttag(self, tag, attrs):
        self._registrar(tag, attrs)
        if tag not in VACIAS:
            self.pila.append((tag, self.getpos()[0]))

    def handle_startendtag(self, tag, attrs):
        self._registrar(tag, attrs)

    def handle_endtag(self, tag):
        if tag in VACIAS:
            return
        while self.pila and self.pila[-1][0] != tag and self.pila[-1][0] in CIERRE_OPCIONAL:
            self.pila.pop()
        if self.pila and self.pila[-1][0] == tag:
            self.pila.pop()
            return
        abierta = self.pila[-1] if self.pila else ('(ninguna)', 0)
        self.errores.append(
            f"linea {self.getpos()[0]}: </{tag}> no corresponde con <{abierta[0]}> "
            f"abierta en linea {abierta[1]}")
        for i in range(len(self.pila) - 1, -1, -1):
            if self.pila[i][0] == tag:
                del self.pila[i:]
                break


def main():
    raiz = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    ruta = sys.argv[1] if len(sys.argv) > 1 else os.path.join(raiz, 'index.html')
    with open(ruta, encoding='utf-8') as f:
        texto = f.read()
    r = Revisor()
    r.feed(texto)
    r.close()
    for tag, linea in r.pila:
        if tag not in CIERRE_OPCIONAL:
            r.errores.append(f"<{tag}> abierta en linea {linea} nunca se cierra")
    if not re.search(r'<html[^>]*\blang=', texto):
        r.errores.append('falta el atributo lang en <html>')
    base = os.path.dirname(os.path.abspath(ruta))
    for recurso, linea in r.recursos:
        if recurso and not os.path.exists(os.path.join(base, recurso)):
            r.errores.append(f"linea {linea}: el archivo local '{recurso}' no existe")
    if r.errores:
        print(f'FALLO: {len(r.errores)} problema(s) en {os.path.basename(ruta)}')
        for e in r.errores:
            print('  - ' + e)
        sys.exit(1)
    print(f'OK: {os.path.basename(ruta)} bien formado, {len(r.ids)} ids unicos, '
          f'{len(r.recursos)} referencias locales existen')


if __name__ == '__main__':
    main()
```

- [ ] **Step 4: Crear `tools/check_contenido.py`** con este contenido exacto:

```python
#!/usr/bin/env python3
"""Comprueba que el sitio actual conserva TODO el contenido del tag v1-original.

Compara: textos visibles, claves data-i18n, atributos de contenido (proyectos, cifras,
campos del formulario), enlaces e imagenes, lineas del diccionario de traducciones y
URLs usadas por el JavaScript (por ejemplo el endpoint de Formspree).

Uso (desde cualquier carpeta): python3 tools/check_contenido.py
Sale con codigo 1 si falta algo. No levanta ningun servidor.
"""
import glob
import os
import re
import subprocess
import sys
from html.parser import HTMLParser

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REF = 'v1-original'
ATRIBUTOS_CONTENIDO = ('data-proj-name', 'data-proj-pts', 'data-proj-pts-es',
                       'data-count', 'data-suffix', 'name', 'alt', 'placeholder')
IGNORAR_URL = ('fonts.googleapis.com', 'fonts.gstatic.com', 'cdnjs.cloudflare.com')


class Extractor(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.saltar = 0
        self.textos = set()
        self.claves = set()
        self.atributos = set()
        self.urls = set()
        self.scripts_inline = []
        self._en_script = False
        self._buffer = []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in ('script', 'style'):
            self.saltar += 1
            if tag == 'script' and 'src' not in a and a.get('type') != 'application/ld+json':
                self._en_script = True
                self._buffer = []
        if 'data-i18n' in a:
            self.claves.add(a['data-i18n'])
        for nombre in ATRIBUTOS_CONTENIDO:
            if a.get(nombre):
                self.atributos.add((nombre, a[nombre]))
        for nombre in ('href', 'src'):
            v = a.get(nombre)
            if v and not any(s in v for s in IGNORAR_URL):
                self.urls.add(v)

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag in ('script', 'style'):
            self.saltar -= 1

    def handle_endtag(self, tag):
        if tag in ('script', 'style') and self.saltar:
            self.saltar -= 1
        if tag == 'script' and self._en_script:
            self.scripts_inline.append(''.join(self._buffer))
            self._en_script = False

    def handle_data(self, data):
        if self._en_script:
            self._buffer.append(data)
        if self.saltar:
            return
        t = ' '.join(data.split())
        if len(t) >= 2:
            self.textos.add(t)


def extraer(html):
    e = Extractor()
    e.feed(html)
    e.close()
    return e


def lineas_diccionario(js):
    ini = js.find('const i18n = {')
    fin = js.find('let currentLang')
    if ini == -1 or fin == -1:
        return set()
    return {l.strip() for l in js[ini:fin].splitlines() if l.strip()}


def main():
    viejo = subprocess.run(['git', '-C', RAIZ, 'show', f'{REF}:index.html'],
                           capture_output=True, text=True, check=True).stdout
    with open(os.path.join(RAIZ, 'index.html'), encoding='utf-8') as f:
        nuevo = f.read()
    v, n = extraer(viejo), extraer(nuevo)

    js_viejo = '\n'.join(v.scripts_inline)
    js_nuevo = '\n'.join(n.scripts_inline)
    for ruta in sorted(glob.glob(os.path.join(RAIZ, 'js', '*.js'))):
        with open(ruta, encoding='utf-8') as f:
            js_nuevo += '\n' + f.read()

    faltas = []
    faltas += [f'texto visible: "{t[:90]}"' for t in sorted(v.textos - n.textos)]
    faltas += [f'clave data-i18n: {c}' for c in sorted(v.claves - n.claves)]
    faltas += [f'atributo {k}="{val[:70]}"' for k, val in sorted(v.atributos - n.atributos)]
    faltas += [f'enlace o recurso: {u}' for u in sorted(v.urls - n.urls)]
    faltas += [f'linea del diccionario i18n: {l[:90]}'
               for l in sorted(lineas_diccionario(js_viejo) - lineas_diccionario(js_nuevo))]
    for url in sorted(set(re.findall(r"https://[^'\"\s)]+", js_viejo))):
        if url not in js_nuevo:
            faltas.append(f'URL usada por el JavaScript: {url}')

    if faltas:
        print(f'FALLO: faltan {len(faltas)} elemento(s) de {REF}:')
        for f_ in faltas:
            print('  - ' + f_)
        sys.exit(1)
    print(f'OK: todo el contenido de {REF} sigue presente '
          f'({len(v.textos)} textos, {len(v.claves)} claves i18n, '
          f'{len(v.atributos)} atributos, {len(v.urls)} enlaces)')


if __name__ == '__main__':
    main()
```

- [ ] **Step 5: Crear `tools/verificar.sh`** con este contenido exacto:

```bash
#!/usr/bin/env bash
# Verificacion por linea de comandos del rediseno. NO levanta servidores.
# Uso (desde cualquier carpeta): bash tools/verificar.sh
# Sale con el numero de bloques que fallaron (0 = todo bien).
set -u
cd "$(dirname "$0")/.."
fallos=0
SITIO=(index.html)
[ -d css ] && SITIO+=(css)
[ -d js ] && SITIO+=(js)

echo "== 1. HTML bien formado =="
python3 tools/check_html.py index.html || fallos=$((fallos+1))

echo "== 2. Contenido de v1-original presente =="
python3 tools/check_contenido.py || fallos=$((fallos+1))

echo "== 3. Datos que no deben estar (clinicas, rifa, Supabase, claves) =="
if grep -rniwE "supabase|clinica|clínica|clinic|clinics|rifa" "${SITIO[@]}" \
   || grep -rnE "sk_live|pk_live|eyJhbGci|SUPABASE_|service_role" "${SITIO[@]}"; then
  echo "FALLO: hay coincidencias prohibidas (arriba)"; fallos=$((fallos+1))
else
  echo "OK: cero coincidencias"
fi

echo "== 4. Paleta: sin terracota, sin morado, sin Playfair =="
if grep -rniE "c0623a|192, ?98, ?58|224, ?112, ?72|200, ?130, ?180|200, ?140, ?160|6b21a8|d946ef|2e1065|playfair" "${SITIO[@]}"; then
  echo "FALLO: quedan colores o fuentes prohibidos (arriba)"; fallos=$((fallos+1))
else
  echo "OK: cero coincidencias"
fi

echo "== 5. Peso de archivos =="
peso_mal=0
for f in index.html css/*.css js/*.js fonts/*.woff2; do
  [ -f "$f" ] || continue
  kb=$(( $(wc -c < "$f") / 1024 ))
  limite=60
  case "$f" in
    index.html) limite=80 ;;
    fonts/*) limite=250 ;;
  esac
  estado="ok"
  if [ "$kb" -gt "$limite" ]; then estado="SUPERA ${limite} KB"; peso_mal=1; fi
  printf "  %-34s %5s KB  %s\n" "$f" "$kb" "$estado"
done
if [ "$peso_mal" -eq 1 ]; then echo "FALLO: hay archivos demasiado pesados"; fallos=$((fallos+1)); else echo "OK: pesos dentro del limite"; fi

echo "== Resultado: $fallos bloque(s) con fallos =="
exit "$fallos"
```

- [ ] **Step 6: Ejecutar la línea base sobre el sitio actual**

Run:
```bash
cd /Users/danielcantorsoto/Desktop/portfolio-daniel && bash tools/verificar.sh; echo "salida=$?"
```
Expected (comprobado en una copia del repo):
- Bloque 1: `OK: index.html bien formado, 23 ids unicos, 6 referencias locales existen`
- Bloque 2: `OK: todo el contenido de v1-original sigue presente (157 textos, 63 claves i18n, 30 atributos, 19 enlaces)`
- Bloque 3: `OK: cero coincidencias`
- Bloque 4: `FALLO` con la lista de líneas de `index.html` que tienen `#c0623a`, Playfair y los morados. **Es lo esperado en este punto**: se corrige en las tareas 3 y 4.
- `salida=1`

- [ ] **Step 7: Commit**

```bash
cd /Users/danielcantorsoto/Desktop/portfolio-daniel && git add tools css/.gitkeep js/.gitkeep fonts/.gitkeep && git commit -m "chore: estructura de carpetas y herramientas de verificación sin servidor" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

**Entregable verificable:** `bash tools/verificar.sh` corre y reporta solo el bloque 4 en fallo.

---

### Task 2: Separar el CSS y el JS del `index.html` (sin cambio visual)

**Modelo:** Opus 5.5

**Files:**
- Create: `css/base.css`, `css/hero.css`, `css/secciones.css`, `css/responsive.css`
- Create: `js/i18n.js`, `js/main.js`
- Modify: `index.html` (el bloque `<style>` de las líneas 42–998 y los scripts de las líneas 1433–1686 salen del archivo)
- Delete: `css/.gitkeep`, `js/.gitkeep`

**Interfaces:**
- Consumes: `tools/verificar.sh` (tarea 1).
- Produces: los 4 CSS conservan el orden original de la cascada (base → hero → secciones → responsive). `js/i18n.js` define en el ámbito global `const i18n`, `let currentLang` y `function setLang(lang)`; `js/main.js` usa `currentLang` (por eso se carga después) y define la global `function handleForm(e)` que usa el `onsubmit` del formulario. Los marcadores de comentario originales (`/* ─── HERO ─── */`, `/* ── Language toggle ── */`, etc.) se conservan y las tareas siguientes los usan como anclas.

- [ ] **Step 1: Ejecutar la extracción** (un solo script; corta por los comentarios de sección del CSS y del JS y quita 4 espacios de sangría)

Run:
```bash
cd /Users/danielcantorsoto/Desktop/portfolio-daniel && python3 - <<'PY'
import os, re
html = open('index.html', encoding='utf-8').read()

def dedent4(txt):
    return '\n'.join(l[4:] if l.startswith('    ') else l for l in txt.splitlines()).strip('\n') + '\n'

# ---------- CSS ----------
ini = html.index('  <style>\n')
fin = html.index('  </style>\n') + len('  </style>\n')
css = html[ini + len('  <style>\n'):html.index('  </style>\n')]
M = ['/* ─── HERO ─── */', '/* ─── Section wrapper ─── */', '/* ─── Responsive ─── */']
for m in M:
    assert css.count(m) == 1, m
a, b, c = (css.index('    ' + m) for m in M)
partes = {
    'css/base.css': css[:a],
    'css/hero.css': css[a:b],
    'css/secciones.css': css[b:c],
    'css/responsive.css': css[c:],
}
os.makedirs('css', exist_ok=True)
for ruta, txt in partes.items():
    open(ruta, 'w', encoding='utf-8').write(dedent4(txt))
links = ('  <link rel="stylesheet" href="css/base.css" />\n'
         '  <link rel="stylesheet" href="css/hero.css" />\n'
         '  <link rel="stylesheet" href="css/secciones.css" />\n'
         '  <link rel="stylesheet" href="css/responsive.css" />\n')
html = html[:ini] + links + html[fin:]

# ---------- JS ----------
GSAP = ('  <!-- GSAP -->\n'
        '  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>\n'
        '  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>\n\n')
assert html.count(GSAP) == 1
j_ini = html.index(GSAP)
j_abre = html.index('  <script>\n', j_ini)
j_cierra = html.index('  </script>\n', j_abre)
js = html[j_abre + len('  <script>\n'):j_cierra]
html = html[:j_ini] + html[j_cierra + len('  </script>\n'):]
I1, I2 = '    /* ── Language toggle ── */', '    /* ── Project tooltip ── */'
assert js.count(I1) == 1 and js.count(I2) == 1
p1, p2 = js.index(I1), js.index(I2)
os.makedirs('js', exist_ok=True)
open('js/i18n.js', 'w', encoding='utf-8').write(dedent4(js[p1:p2]))
open('js/main.js', 'w', encoding='utf-8').write(dedent4(js[:p1] + js[p2:]))
scripts = ('  <script defer src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>\n'
           '  <script defer src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>\n'
           '  <script defer src="js/i18n.js"></script>\n'
           '  <script defer src="js/main.js"></script>\n')
html = html.replace('</head>\n', scripts + '</head>\n', 1)
open('index.html', 'w', encoding='utf-8').write(html)
print('OK: CSS en 4 archivos, JS en 2 archivos, index.html actualizado')
PY
```
Expected: `OK: CSS en 4 archivos, JS en 2 archivos, index.html actualizado`

- [ ] **Step 2: Quitar los `.gitkeep` de css y js y revisar tamaños**

Run:
```bash
cd /Users/danielcantorsoto/Desktop/portfolio-daniel && rm -f css/.gitkeep js/.gitkeep && wc -l index.html css/*.css js/*.js
```
Expected (aprox.): `index.html` 485, `css/base.css` 180, `css/hero.css` 113, `css/secciones.css` 634, `css/responsive.css` 25, `js/i18n.js` 79, `js/main.js` 168.

- [ ] **Step 3: Comprobar la sintaxis de los JS sin ejecutarlos en un navegador**

Run:
```bash
cd /Users/danielcantorsoto/Desktop/portfolio-daniel && for f in js/*.js; do node -e "new Function(require('fs').readFileSync('$f','utf8'))" && echo "sintaxis OK $f"; done
```
Expected: `sintaxis OK js/i18n.js` y `sintaxis OK js/main.js`.

- [ ] **Step 4: Verificar**

Run:
```bash
cd /Users/danielcantorsoto/Desktop/portfolio-daniel && bash tools/verificar.sh; echo "salida=$?"
```
Expected: bloque 1 `OK ... 23 ids unicos, 12 referencias locales existen`; bloque 2 `OK`; bloque 3 `OK`; bloque 4 `FALLO` (ahora las líneas aparecen en `css/*.css`, `js/main.js` e `index.html` — esperado); bloque 5 `index.html` ≈ 25 KB y todo `ok`; `salida=1`.

Además:
```bash
cd /Users/danielcantorsoto/Desktop/portfolio-daniel && grep -c "<style" index.html; grep -n "<script" index.html
```
Expected: `0` estilos en línea; solo el `<script type="application/ld+json">` y los 4 `<script defer ...>` del `<head>`.

- [ ] **Step 5: Commit**

```bash
cd /Users/danielcantorsoto/Desktop/portfolio-daniel && git add -A index.html css js && git commit -m "refactor: separar CSS y JS de index.html en archivos propios sin cambio visual" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

**Entregable verificable:** `index.html` sin `<style>` ni JS en línea; `check_contenido.py` en OK.

---

### Task 3: Tokens de marca y paleta (sin terracota ni morado)

**Modelo:** Opus 5.5

**Files:**
- Create: `css/tokens.css`
- Modify: `css/base.css`, `css/hero.css`, `css/secciones.css`, `css/responsive.css` (colores a variables), `js/main.js` (colores del rastro del cursor), `index.html` (enlace a `tokens.css`)

**Interfaces:**
- Consumes: los archivos de la tarea 2.
- Produces: variables CSS que usan todas las tareas siguientes: `--c-crema`, `--c-crema-2`, `--c-negro`, `--c-negro-2`, `--c-turquesa`, `--c-turquesa-tinta`, `--c-durazno`, `--c-durazno-claro`, `--c-gris`, `--c-tinta-2`, `--c-gris-linea`, `--c-crema-suave`, `--neon-turquesa`, `--neon-durazno`, `--f-display`, `--f-texto`, `--ease-suave`.

Decisión de valores (propuesta para que Daniel apruebe en la revisión del hito, Pendiente 15.2.7): se conservan el crema `#EDE9E3` y el negro `#141414` actuales por continuidad. Turquesa `#3FD0C9` y durazno `#FFB38A` son los acentos; como ninguno de los dos llega a AA como texto sobre crema, el texto turquesa sobre fondo claro usa `--c-turquesa-tinta` `#0B6E69`, y el durazno se usa solo como fondo de botones (con texto negro) y en detalles. Los grises actuales `#888/#999/#aaa` no llegan a AA sobre crema (2,9:1) y pasan a `--c-gris` `#5E5A55` (5,7:1).

- [ ] **Step 1: Crear `css/tokens.css`** con este contenido exacto:

```css
/* ─── Tokens de marca (hito 1) ───
   Paleta aprobada en el spec: crema, negro, turquesa y durazno. Sin morado ni terracota.
   Contraste AA comprobado (ver tarea 3):
   - var(--c-negro) sobre var(--c-crema): 15.2:1
   - var(--c-turquesa-tinta) sobre var(--c-crema): 5.0:1 (texto turquesa sobre fondo claro)
   - var(--c-gris) sobre var(--c-crema): 5.7:1 (texto secundario)
   - var(--c-turquesa) sobre var(--c-negro): 9.7:1 (acento y neón sobre fondo oscuro)
   - var(--c-negro) sobre var(--c-durazno): 10.6:1 (botones de acción) */
:root {
  --c-crema: #EDE9E3;
  --c-crema-2: #F5F2ED;
  --c-negro: #141414;
  --c-negro-2: #1F1F1F;
  --c-turquesa: #3FD0C9;
  --c-turquesa-tinta: #0B6E69;
  --c-durazno: #FFB38A;
  --c-durazno-claro: #FFC9A8;
  --c-gris: #5E5A55;
  --c-tinta-2: #4A4641;
  --c-gris-linea: #BDB8B0;
  --c-crema-suave: rgba(237, 233, 227, 0.72);

  --neon-turquesa: 0 0 6px rgba(63, 208, 201, 0.55), 0 0 22px rgba(63, 208, 201, 0.35);
  --neon-durazno: 0 0 6px rgba(255, 179, 138, 0.55), 0 0 22px rgba(255, 179, 138, 0.35);

  --f-display: 'Fraunces', 'Iowan Old Style', 'Times New Roman', serif;
  --f-texto: 'DM Sans', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;

  --ease-suave: cubic-bezier(.43, .195, .02, 1);
}
```

- [ ] **Step 2: Comprobar el contraste AA de los pares de texto**

Run:
```bash
python3 - <<'PY'
def lum(h):
    c = [int(h[i:i+2], 16) / 255 for i in (1, 3, 5)]
    c = [x / 12.92 if x <= 0.03928 else ((x + 0.055) / 1.055) ** 2.4 for x in c]
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
def ratio(a, b):
    la, lb = lum(a), lum(b)
    return (max(la, lb) + 0.05) / (min(la, lb) + 0.05)
pares = [('#141414', '#EDE9E3'), ('#0B6E69', '#EDE9E3'), ('#5E5A55', '#EDE9E3'),
         ('#4A4641', '#EDE9E3'), ('#3FD0C9', '#141414'), ('#141414', '#FFB38A'), ('#0B6E69', '#F5F2ED')]
mal = 0
for a, b in pares:
    r = ratio(a, b)
    print(f'{a} sobre {b}: {r:.2f}:1', 'OK' if r >= 4.5 else 'NO CUMPLE AA')
    mal += r < 4.5
raise SystemExit(mal)
PY
```
Expected: 7 líneas `OK` (15.23, 5.04, 5.66, 7.74, 9.72, 10.59, 5.45) y salida 0.

- [ ] **Step 3: Enlazar `tokens.css` antes de `base.css`**

Run:
```bash
cd /Users/danielcantorsoto/Desktop/portfolio-daniel && python3 - <<'PY'
p = 'index.html'
s = open(p, encoding='utf-8').read()
a = '  <link rel="stylesheet" href="css/base.css" />\n'
assert s.count(a) == 1
s = s.replace(a, '  <link rel="stylesheet" href="css/tokens.css" />\n' + a)
open(p, 'w', encoding='utf-8').write(s)
print('OK: tokens.css enlazado')
PY
```

- [ ] **Step 4: Aplicar la paleta** (reemplazos exactos; el script falla si algún color esperado no aparece)

Run:
```bash
cd /Users/danielcantorsoto/Desktop/portfolio-daniel && python3 - <<'PY'
import re
LITERALES = [
    ('border-color: #c0623a', 'border-color: var(--c-turquesa-tinta)'),
    ('.cf-btn:hover { background: #c0623a;', '.cf-btn:hover { background: var(--c-durazno); color: var(--c-negro);'),
    ('linear-gradient(145deg, #1e3a5f, #c0623a)', 'linear-gradient(145deg, var(--c-turquesa-tinta), var(--c-durazno))'),
    ('background: #c0623a', 'background: var(--c-durazno)'),
    ('color: #c0623a', 'color: var(--c-turquesa-tinta)'),
    ('linear-gradient(145deg, #0f172a 0%, #1e3a5f 50%, #0ea5e9 100%)', 'linear-gradient(145deg, var(--c-negro) 0%, var(--c-turquesa-tinta) 55%, var(--c-turquesa) 100%)'),
    ('linear-gradient(145deg, #052e16 0%, #14532d 50%, #4ade80 100%)', 'linear-gradient(145deg, var(--c-negro) 0%, var(--c-negro-2) 50%, var(--c-turquesa) 100%)'),
    ('linear-gradient(145deg, #2e1065 0%, #6b21a8 50%, #d946ef 100%)', 'linear-gradient(145deg, var(--c-negro) 0%, var(--c-negro-2) 45%, var(--c-durazno) 100%)'),
    ('rgba(192,98,58,0.35)', 'rgba(255,179,138,0.6)'),
    ('rgba(100,160,220,0.35)', 'rgba(63,208,201,0.45)'),
    ('rgba(80,180,120,0.35)', 'rgba(20,20,20,0.25)'),
    ('rgba(240,160,120,0.55)', 'rgba(63,208,201,0.30)'),
    ('rgba(230,190,140,0.45)', 'rgba(255,179,138,0.40)'),
    ('rgba(200,140,160,0.35)', 'rgba(63,208,201,0.22)'),
    ('rgba(140,170,220,0.45)', 'rgba(63,208,201,0.22)'),
    ('rgba(160,200,230,0.35)', 'rgba(255,179,138,0.30)'),
]
LITERALES_JS = [
    ("'radial-gradient(circle, rgba(224,112,72,0.4) 0%, transparent 70%)',", "'radial-gradient(circle, rgba(63,208,201,0.32) 0%, transparent 70%)',"),
    ("'radial-gradient(circle, rgba(240,170,100,0.35) 0%, transparent 70%)',", "'radial-gradient(circle, rgba(255,179,138,0.38) 0%, transparent 70%)',"),
    ("'radial-gradient(circle, rgba(200,130,180,0.3) 0%, transparent 70%)',", "'radial-gradient(circle, rgba(63,208,201,0.22) 0%, transparent 70%)',"),
]
REGEX = [
    (r'#141414(?![0-9a-fA-F])', 'var(--c-negro)'),
    (r'#ede9e3(?![0-9a-fA-F])', 'var(--c-crema)'),
    (r'#(?:888|999|aaa|777|666)(?![0-9a-fA-F])', 'var(--c-gris)'),
    (r'#(?:555|444|333)(?![0-9a-fA-F])', 'var(--c-tinta-2)'),
    (r'#bbb(?![0-9a-fA-F])', 'var(--c-gris-linea)'),
]
CSS = ['css/base.css', 'css/hero.css', 'css/secciones.css', 'css/responsive.css']
textos = {p: open(p, encoding='utf-8').read() for p in CSS}
total = '\n'.join(textos.values())
for viejo, nuevo in LITERALES:
    assert viejo in total, f'No se encontró: {viejo}'
for p, s in textos.items():
    for viejo, nuevo in LITERALES:
        s = s.replace(viejo, nuevo)
    for patron, nuevo in REGEX:
        s = re.sub(patron, nuevo, s, flags=re.IGNORECASE)
    open(p, 'w', encoding='utf-8').write(s)
js = open('js/main.js', encoding='utf-8').read()
for viejo, nuevo in LITERALES_JS:
    assert js.count(viejo) == 1, f'No se encontró en main.js: {viejo}'
    js = js.replace(viejo, nuevo)
open('js/main.js', 'w', encoding='utf-8').write(js)
resto = '\n'.join(open(p, encoding='utf-8').read() for p in CSS)
assert '#c0623a' not in resto.lower(), 'Queda terracota'
print('OK: paleta aplicada en', len(CSS), 'archivos CSS y en js/main.js')
PY
```
Expected: `OK: paleta aplicada en 4 archivos CSS y en js/main.js`

- [ ] **Step 5: Verificar**

Run:
```bash
cd /Users/danielcantorsoto/Desktop/portfolio-daniel && bash tools/verificar.sh; echo "salida=$?"; grep -rniE "#c0623a|#1e3a5f|#6b21a8|#d946ef" css js index.html | wc -l
```
Expected: bloques 1, 2, 3 y 5 en `OK`; bloque 4 en `FALLO` **solo** con líneas que contienen `Playfair` (se corrige en la tarea 4); el `wc -l` final imprime `0`.

- [ ] **Step 6: Commit**

```bash
cd /Users/danielcantorsoto/Desktop/portfolio-daniel && git add css js index.html && git commit -m "style: tokens de marca crema/negro/turquesa/durazno y fin del terracota y el morado" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

**Entregable verificable:** cero apariciones de terracota y morado; contrastes AA impresos en OK.

---

### Task 4: Tipografía autoalojada (Fraunces + DM Sans en WOFF2)

**Modelo:** Opus 5.5

**Files:**
- Create: `fonts/fraunces-latin.woff2`, `fonts/fraunces-italic-latin.woff2`, `fonts/dmsans-latin.woff2`, `fonts/LICENCIAS.txt`, `css/fonts.css`
- Modify: `css/hero.css`, `css/secciones.css`, `css/base.css` (familias a variables), `index.html` (se quitan Google Fonts y se añade el preload)
- Delete: `fonts/.gitkeep`

**Interfaces:**
- Consumes: `--f-display` y `--f-texto` de `css/tokens.css` (tarea 3).
- Produces: familias `'Fraunces'` (normal e itálica, peso 100–900, eje `opsz`) y `'DM Sans'` (peso 100–1000) disponibles para todo el sitio. Solo `fonts/fraunces-latin.woff2` lleva `<link rel="preload">` (es la fuente del nombre del Hero, el elemento más grande de la primera pantalla).

> **Puerta previa:** este paso descarga 3 archivos de fuentes desde Google Fonts (fonts.gstatic.com, licencia SIL OFL, ~30–150 KB cada uno). La regla de descargas exige el OK explícito de Daniel en el chat antes de ejecutarlo. El coordinador lo pide antes de lanzar esta tarea.

- [ ] **Step 1: Descargar los 3 WOFF2 latinos** (pide a Google el CSS de las fuentes variables y toma solo el bloque `/* latin */` de cada una)

Run:
```bash
cd /Users/danielcantorsoto/Desktop/portfolio-daniel && rm -f fonts/.gitkeep && python3 - <<'PY'
import os, re, urllib.request
UA = ('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 '
      '(KHTML, like Gecko) Chrome/124.0 Safari/537.36')
URL = ('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,100..900;1,9..144,100..900'
       '&family=DM+Sans:opsz,wght@9..40,100..1000&display=swap')
def bajar(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA})).read()
css = bajar(URL).decode()
objetivo = {('Fraunces', 'normal'): 'fraunces-latin.woff2',
            ('Fraunces', 'italic'): 'fraunces-italic-latin.woff2',
            ('DM Sans', 'normal'): 'dmsans-latin.woff2'}
hechos = set()
for subset, cuerpo in re.findall(r'/\* (\S+) \*/\s*@font-face\s*{([^}]*)}', css):
    if subset != 'latin':
        continue
    clave = (re.search(r"font-family:\s*'([^']+)'", cuerpo).group(1),
             re.search(r'font-style:\s*(\w+)', cuerpo).group(1))
    if clave not in objetivo or clave in hechos:
        continue
    url = re.search(r'url\((https://[^)]+\.woff2)\)', cuerpo).group(1)
    rango = re.search(r'unicode-range:\s*([^;]+);', cuerpo).group(1)
    datos = bajar(url)
    with open(os.path.join('fonts', objetivo[clave]), 'wb') as f:
        f.write(datos)
    hechos.add(clave)
    print(f'{objetivo[clave]}: {len(datos) // 1024} KB | unicode-range: {rango}')
assert hechos == set(objetivo), f'Faltan: {set(objetivo) - hechos}'
PY
```
Expected: 3 líneas, una por archivo, cada una con `unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD` (el formato de la respuesta de Google se comprobó el 12 dic 2026). Si el `unicode-range` impreso es distinto, copia el impreso en los 3 bloques de `css/fonts.css` del paso 3.

- [ ] **Step 2: Comprobar que son WOFF2 reales y de peso razonable**

Run:
```bash
cd /Users/danielcantorsoto/Desktop/portfolio-daniel && for f in fonts/*.woff2; do printf "%s  %s  %s KB\n" "$f" "$(head -c 4 "$f")" "$(( $(wc -c < "$f") / 1024 ))"; done
```
Expected: cada línea muestra la firma `wOF2` y un peso entre 10 y 250 KB.

- [ ] **Step 3: Crear `css/fonts.css`** con este contenido exacto:

```css
/* ─── Fuentes autoalojadas ───
   WOFF2 variables, subconjunto latino (incluye tildes, ñ, ¿ y ¡). Licencia SIL Open Font License 1.1.
   Solo fraunces-latin.woff2 lleva <link rel="preload"> en index.html (es la fuente del nombre del Hero). */
@font-face {
  font-family: 'Fraunces';
  font-style: normal;
  font-weight: 100 900;
  font-display: swap;
  src: url('../fonts/fraunces-latin.woff2') format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'Fraunces';
  font-style: italic;
  font-weight: 100 900;
  font-display: swap;
  src: url('../fonts/fraunces-italic-latin.woff2') format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'DM Sans';
  font-style: normal;
  font-weight: 100 1000;
  font-display: swap;
  src: url('../fonts/dmsans-latin.woff2') format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
```

- [ ] **Step 4: Crear `fonts/LICENCIAS.txt`** con este contenido exacto:

```text
Fuentes autoalojadas del portfolio (subconjunto latino, formato WOFF2 variable).

- Fraunces (normal e itálica): Undercase Type. Licencia SIL Open Font License 1.1.
  https://github.com/undercasetype/Fraunces
- DM Sans: Colophon Foundry / Google. Licencia SIL Open Font License 1.1.
  https://github.com/googlefonts/dm-fonts

Texto de la licencia: https://openfontlicense.org
Origen de los archivos: Google Fonts (fonts.gstatic.com), descargados el día de la tarea 4 del hito 1.
```

- [ ] **Step 5: Cambiar las familias a variables y quitar Google Fonts**

Run:
```bash
cd /Users/danielcantorsoto/Desktop/portfolio-daniel && python3 - <<'PY'
CSS = ['css/base.css', 'css/hero.css', 'css/secciones.css', 'css/responsive.css']
n = 0
for p in CSS:
    s = open(p, encoding='utf-8').read()
    n += s.count("'Playfair Display', serif") + s.count("'DM Sans', sans-serif")
    s = s.replace("'Playfair Display', serif", 'var(--f-display)')
    s = s.replace("'DM Sans', sans-serif", 'var(--f-texto)')
    open(p, 'w', encoding='utf-8').write(s)
assert n == 10, f'Se esperaban 10 declaraciones de fuente y hubo {n}'
p = 'index.html'
s = open(p, encoding='utf-8').read()
viejo = ('  <link rel="preconnect" href="https://fonts.googleapis.com" />\n'
         '  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />\n'
         '  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,800;1,400;1,700&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet" />\n')
assert s.count(viejo) == 1, 'No se encontraron los enlaces de Google Fonts'
nuevo = ('  <link rel="preload" href="fonts/fraunces-latin.woff2" as="font" type="font/woff2" crossorigin />\n'
         '  <link rel="stylesheet" href="css/fonts.css" />\n')
s = s.replace(viejo, nuevo)
open(p, 'w', encoding='utf-8').write(s)
print('OK: 10 familias a variables; Google Fonts fuera; preload de Fraunces dentro')
PY
```
Expected: `OK: 10 familias a variables; Google Fonts fuera; preload de Fraunces dentro`

- [ ] **Step 6: Verificar**

Run:
```bash
cd /Users/danielcantorsoto/Desktop/portfolio-daniel && bash tools/verificar.sh; echo "salida=$?"; grep -rn "googleapis\|gstatic" index.html css js | wc -l; grep -c 'rel="preload"' index.html
```
Expected: los 5 bloques en `OK`, `salida=0`, luego `0` (ninguna referencia a Google Fonts) y `1` (un solo preload).

- [ ] **Step 7: Commit**

```bash
cd /Users/danielcantorsoto/Desktop/portfolio-daniel && git add -A fonts css index.html && git commit -m "feat: Fraunces y DM Sans autoalojadas en WOFF2 latino con preload solo para el Hero" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

**Entregable verificable:** 3 WOFF2 en `fonts/` (firma `wOF2`), cero referencias a Google Fonts, `verificar.sh` con salida 0.

---

### Task 5: Base global: nav, cursor accesible y fondo

**Modelo:** Opus 5.5

**Files:**
- Modify (reescritura completa): `css/base.css`, `js/main.js`
- Modify: `index.html` (nav y fondo), `js/i18n.js` (clave `nav-cv`), `css/secciones.css` (cursor del botón del formulario)

**Interfaces:**
- Consumes: tokens (tarea 3), fuentes (tarea 4), `#hero` existente en `index.html`.
- Produces:
  - Clase `nav--solida` en `<nav>`: la pone `js/main.js` cuando el Hero ya no está detrás de la nav (IntersectionObserver sobre `#hero`). Sin ella, la nav es transparente con texto crema (pensada para el Hero oscuro de la tarea 6).
  - Constantes globales en `js/main.js`: `prefiereMenosMovimiento` (boolean) y `punteroFino` (boolean). Ningún otro archivo depende de ellas (cada script nuevo calcula las suyas).
  - Botón `.nav-cv` con `data-i18n="nav-cv"`.
  - El bloque `/* ── Hero entrance ── */` de `js/main.js` se conserva tal cual; la tarea 6 lo quita buscando ese texto exacto.
  - Se eliminan los resplandores decorativos `#b1`, `#b2`, `#b3` del fondo global y su cambio por scroll (solo se veían detrás del Hero, que pasa a ser negro y opaco en la tarea 6); `#b4` y `#b5` quedan siempre visibles en las secciones claras. No es contenido: son capas decorativas.

- [ ] **Step 1: Reescribir `css/base.css`** con este contenido exacto (cursor oculto solo con puntero fino y nunca en elementos interactivos; cursor y rastro se mueven con `transform`; nav con vidrio en `::before` que solo anima `opacity`):

```css
/* ─── Reset ─── */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body {
  font-family: var(--f-texto);
  background: var(--c-crema);
  color: var(--c-negro);
  overflow-x: hidden;
}
a { color: inherit; text-decoration: none; }
button { font-family: inherit; }
:focus-visible { outline: 2px solid var(--c-turquesa-tinta); outline-offset: 3px; border-radius: 4px; }
#hero :focus-visible, nav:not(.nav--solida) :focus-visible { outline-color: var(--c-turquesa); }

/* Cursor personalizado: solo con puntero fino. Nunca se oculta en elementos interactivos ni en táctil. */
@media (hover: hover) and (pointer: fine) {
  body { cursor: none; }
  a, button, [role="button"], label, select, summary { cursor: pointer; }
  input, textarea { cursor: text; }
}
@media (hover: none), (pointer: coarse) {
  #cur-dot, #cur-ring, .m-trail { display: none; }
}

/* ─── Mouse trail ─── */
.m-trail {
  position: fixed;
  left: 0; top: 0;
  width: 110px; height: 110px;
  border-radius: 50%;
  pointer-events: none;
  z-index: 9990;
  animation: trailFade 0.9s ease forwards;
}
@keyframes trailFade {
  0%   { transform: translate(-50%,-50%) scale(0.36); opacity: 0.45; }
  100% { transform: translate(-50%,-50%) scale(1);    opacity: 0; }
}

/* ─── Custom cursor ─── */
#cur-dot, #cur-ring {
  position: fixed; top: 0; left: 0;
  border-radius: 50%;
  pointer-events: none;
  mix-blend-mode: difference;
  will-change: transform;
  transform: translate(-50%,-50%);
}
#cur-dot {
  width: 8px; height: 8px;
  background: var(--c-crema);
  z-index: 9999;
}
#cur-ring {
  width: 38px; height: 38px;
  border: 1px solid rgba(237,233,227,0.7);
  z-index: 9998;
}
body.on-link #cur-ring { background: rgba(237,233,227,0.12); }

/* ─── Animated gradient background (secciones claras) ─── */
#gradient-bg {
  position: fixed;
  inset: 0;
  z-index: -2;
  background: var(--c-crema);
  overflow: hidden;
}
.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(90px);
  opacity: 0;
  transition: opacity 1.2s ease;
}
.blob.show { opacity: 1; }
#b4 { width: 650px; height: 650px; background: radial-gradient(circle, rgba(63,208,201,0.22) 0%, transparent 70%); top: -100px; right: -100px; animation: b4 20s ease-in-out infinite; }
#b5 { width: 500px; height: 500px; background: radial-gradient(circle, rgba(255,179,138,0.30) 0%, transparent 70%); bottom: 0; left: -100px; animation: b5 15s ease-in-out infinite; }
@keyframes b4 {
  0%,100% { transform: translate(0,0) scale(1); }
  50%      { transform: translate(-80px, 100px) scale(1.1); }
}
@keyframes b5 {
  0%,100% { transform: translate(0,0); }
  50%      { transform: translate(60px, -80px) scale(1.15); }
}

/* grain */
body::after {
  content: '';
  position: fixed; inset: 0;
  z-index: -1;
  pointer-events: none;
  opacity: 0.04;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-size: 200px;
  animation: grain .4s steps(2) infinite;
}
@keyframes grain {
  0%   { transform: translate(0,0); }
  25%  { transform: translate(-2%,-3%); }
  50%  { transform: translate(3%,1%); }
  75%  { transform: translate(-1%,4%); }
  100% { transform: translate(2%,-2%); }
}

/* ─── Nav ───
   Sobre el Hero oscuro: transparente con texto crema.
   Fuera del Hero (clase .nav--solida, la pone js/main.js): vidrio crema con texto negro.
   El fondo vive en ::before y solo anima opacity. */
nav {
  position: fixed; top: 0; left: 0; right: 0;
  z-index: 500;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.3rem 2.5rem;
  color: var(--c-crema);
}
nav::before {
  content: '';
  position: absolute; inset: 0;
  z-index: -1;
  background: rgba(237,233,227,0.84);
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid rgba(20,20,20,0.08);
  opacity: 0;
  transition: opacity .4s var(--ease-suave);
}
nav.nav--solida { color: var(--c-negro); }
nav.nav--solida::before { opacity: 1; }
.nav-logo {
  font-size: 0.82rem;
  font-weight: 500;
  letter-spacing: 0.04em;
}
.nav-loc {
  font-size: 0.72rem;
  opacity: 0.75;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.nav-right {
  display: flex;
  align-items: center;
  gap: 2rem;
}
.nav-links-row {
  display: flex;
  gap: 1.5rem;
  list-style: none;
}
.nav-links-row a {
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  opacity: 0.8;
  position: relative;
  transition: opacity .3s;
}
.nav-links-row a::after {
  content: '';
  position: absolute; bottom: -2px; left: 0;
  width: 100%; height: 1px;
  background: currentColor;
  transform: scaleX(0);
  transform-origin: 100% 100%;
  transition: transform .5s var(--ease-suave);
}
.nav-links-row a:hover { opacity: 1; }
.nav-links-row a:hover::after { transform: scaleX(1); transform-origin: 0% 100%; }
.lang-toggle {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.72rem;
  letter-spacing: 0.1em;
}
.lang-btn {
  background: none;
  border: 0;
  color: inherit;
  font-size: inherit;
  letter-spacing: inherit;
  font-weight: 500;
  padding: 0.25rem 0.15rem;
  opacity: 0.7;
  transition: opacity .3s;
}
.lang-btn:hover { opacity: 1; }
.lang-btn.active { opacity: 1; color: var(--c-turquesa); text-shadow: var(--neon-turquesa); }
nav.nav--solida .lang-btn.active { color: var(--c-turquesa-tinta); text-shadow: none; }
.lang-sep { opacity: 0.4; }
.nav-cv {
  display: inline-flex;
  align-items: center;
  padding: 0.5rem 1rem;
  border-radius: 100px;
  background: var(--c-durazno);
  color: var(--c-negro);
  font-size: 0.68rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  transition: transform .35s var(--ease-suave);
}
.nav-cv:hover { transform: translateY(-2px); box-shadow: var(--neon-durazno); }
.nav-dot {
  width: 14px; height: 14px;
  background: currentColor;
  border-radius: 50%;
  transition: transform .3s;
}
.nav-dot:hover { transform: scale(1.3); }
@media (max-width: 560px) {
  .nav-right { gap: 0.9rem; }
  .nav-links-row { gap: 0.8rem; }
  .nav-links-row a { font-size: 0.62rem; letter-spacing: 0.06em; }
  .nav-cv { padding: 0.4rem 0.7rem; }
  .nav-dot { display: none; }
}
```

- [ ] **Step 2: Reescribir `js/main.js`** con este contenido exacto (cambios frente a la tarea 2: cursor con `transform` y solo con puntero fino, rastro desactivado con reduced-motion o táctil, nav sólida, revelados y contadores respetan reduced-motion, se quita el cambio de resplandores `b1–b5`):

```javascript
// Fuerza scroll al top siempre que carga la página
if (history.scrollRestoration) history.scrollRestoration = 'manual';
window.scrollTo(0, 0);

gsap.registerPlugin(ScrollTrigger);

const prefiereMenosMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const punteroFino = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ── Clock ── */
function updateClock() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2,'0');
  const m = String(now.getMinutes()).padStart(2,'0');
  document.getElementById('navTime').textContent = `KISSIMMEE, ${h}:${m} EST`;
}
updateClock();
setInterval(updateClock, 60000);

/* ── Mouse trail (solo puntero fino y sin reduced-motion) ── */
const trailColors = [
  'radial-gradient(circle, rgba(63,208,201,0.32) 0%, transparent 70%)',
  'radial-gradient(circle, rgba(255,179,138,0.38) 0%, transparent 70%)',
  'radial-gradient(circle, rgba(63,208,201,0.22) 0%, transparent 70%)',
];
let tColorIdx = 0;
let lastTrailTime = 0;
if (punteroFino && !prefiereMenosMovimiento) {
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
  }, { passive: true });
}

/* ── Custom cursor (solo puntero fino; se mueve con transform, no con left/top) ── */
const dot  = document.getElementById('cur-dot');
const ring = document.getElementById('cur-ring');
let mx = 0, my = 0, rx = 0, ry = 0, ringScale = 1, ringScaleObj = 1;
if (punteroFino) {
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
  (function animCur() {
    rx += (mx - rx) * 0.1;
    ry += (my - ry) * 0.1;
    ringScale += (ringScaleObj - ringScale) * 0.15;
    dot.style.transform  = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) scale(${ringScale.toFixed(3)})`;
    requestAnimationFrame(animCur);
  })();
  document.querySelectorAll('a,button,.proj-circle,.milestone-circle,.sk-pill').forEach(el => {
    el.addEventListener('mouseenter', () => { ringScaleObj = 1.6; document.body.classList.add('on-link'); });
    el.addEventListener('mouseleave', () => { ringScaleObj = 1; document.body.classList.remove('on-link'); });
  });
}

/* ── Nav sólida fuera del Hero ── */
(function () {
  const nav = document.querySelector('nav');
  const hero = document.getElementById('hero');
  if (!nav || !hero) return;
  if (!('IntersectionObserver' in window)) { nav.classList.add('nav--solida'); return; }
  const io = new IntersectionObserver(([entrada]) => {
    nav.classList.toggle('nav--solida', !entrada.isIntersecting);
  }, { rootMargin: `-${Math.round(nav.offsetHeight)}px 0px 0px 0px`, threshold: 0 });
  io.observe(hero);
})();

/* ── Hero entrance ── */
const tl = gsap.timeline({ delay: 0.3 });
tl.to('.hero-tag', { opacity: 1, duration: 0.7, ease: 'power3.out' })
  .from('.row-1', { yPercent: 105, duration: 1.1, ease: 'power4.out' }, '-=0.3')
  .from('.row-2', { yPercent: 105, duration: 1.1, ease: 'power4.out' }, '-=0.85')
  .to('.hero-bottom, .hero-bio-float, .scroll-indicator', { opacity: 1, duration: 0.9, stagger: 0.12, ease: 'power3.out' }, '-=0.4');

/* ── Scroll reveals ── */
if (prefiereMenosMovimiento) {
  gsap.set('.g-up, .g-fade', { opacity: 1, y: 0 });
} else {
  gsap.utils.toArray('.g-up').forEach(el => {
    gsap.to(el, {
      opacity: 1, y: 0,
      duration: 0.55,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 98%', once: true }
    });
  });
}

/* ── Counter animation ── */
document.querySelectorAll('[data-count]').forEach(el => {
  const target = parseInt(el.dataset.count, 10);
  const suffix = el.dataset.suffix || '';
  if (prefiereMenosMovimiento) { el.textContent = target + suffix; return; }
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
```

- [ ] **Step 3: Cambiar la nav, el fondo, la clave `nav-cv` y el cursor del formulario**

Run:
```bash
cd /Users/danielcantorsoto/Desktop/portfolio-daniel && python3 - <<'PY'
p = 'index.html'
s = open(p, encoding='utf-8').read()

VIEJO_FONDO = '''  <div id="gradient-bg">
    <div class="blob show" id="b1"></div>
    <div class="blob show" id="b2"></div>
    <div class="blob show" id="b3"></div>
    <div class="blob" id="b4"></div>
    <div class="blob" id="b5"></div>
  </div>
'''
NUEVO_FONDO = '''  <div id="gradient-bg" aria-hidden="true">
    <div class="blob show" id="b4"></div>
    <div class="blob show" id="b5"></div>
  </div>
'''
VIEJO_NAV = '''  <nav>
    <div class="nav-logo">D&thinsp;/&thinsp;C</div>
    <div class="nav-loc" id="navTime">KISSIMMEE, FL</div>
    <div class="nav-right">
      <div class="lang-toggle">
        <button class="lang-btn active" id="btn-en" onclick="setLang('en')">EN</button>
        <span class="lang-sep">|</span>
        <button class="lang-btn" id="btn-es" onclick="setLang('es')">ES</button>
      </div>
      <ul class="nav-links-row">
        <li><a href="#about" data-i18n="nav-about">About</a></li>
        <li><a href="#projects" data-i18n="nav-projects">Projects</a></li>
        <li><a href="#contact" data-i18n="nav-contact">Contact</a></li>
      </ul>
      <div class="nav-dot"></div>
    </div>
  </nav>
'''
NUEVO_NAV = '''  <nav>
    <a href="#hero" class="nav-logo" aria-label="Daniel Cantor">D&thinsp;/&thinsp;C</a>
    <div class="nav-loc" id="navTime">KISSIMMEE, FL</div>
    <div class="nav-right">
      <div class="lang-toggle">
        <button type="button" class="lang-btn active" id="btn-en" onclick="setLang('en')">EN</button>
        <span class="lang-sep" aria-hidden="true">|</span>
        <button type="button" class="lang-btn" id="btn-es" onclick="setLang('es')">ES</button>
      </div>
      <ul class="nav-links-row">
        <li><a href="#about" data-i18n="nav-about">About</a></li>
        <li><a href="#projects" data-i18n="nav-projects">Projects</a></li>
        <li><a href="#contact" data-i18n="nav-contact">Contact</a></li>
      </ul>
      <a href="CV_Daniel_Cantor_2026.pdf" download class="nav-cv" data-i18n="nav-cv">CV &darr;</a>
      <div class="nav-dot" aria-hidden="true"></div>
    </div>
  </nav>
'''
for viejo, nuevo in ((VIEJO_FONDO, NUEVO_FONDO), (VIEJO_NAV, NUEVO_NAV)):
    assert s.count(viejo) == 1, 'Bloque no encontrado:\n' + viejo[:80]
    s = s.replace(viejo, nuevo)
open(p, 'w', encoding='utf-8').write(s)

# Nueva clave i18n en línea propia (las líneas existentes no se tocan)
p = 'js/i18n.js'
s = open(p, encoding='utf-8').read()
for ancla in ("'nav-about':'About','nav-projects':'Projects','nav-contact':'Contact',",
              "'nav-about':'Sobre m&iacute;','nav-projects':'Proyectos','nav-contact':'Contacto',"):
    assert s.count(ancla) == 1, ancla
    s = s.replace(ancla, ancla + "\n    'nav-cv':'CV &darr;',")
open(p, 'w', encoding='utf-8').write(s)

# El botón del formulario no puede ocultar el cursor
p = 'css/secciones.css'
s = open(p, encoding='utf-8').read()
assert s.count('cursor: none;') == 1
s = s.replace('cursor: none;', 'cursor: pointer;')
open(p, 'w', encoding='utf-8').write(s)
print('OK: nav, fondo, i18n y cursor del formulario actualizados')
PY
```
Expected: `OK: nav, fondo, i18n y cursor del formulario actualizados`

- [ ] **Step 4: Verificar**

Run:
```bash
cd /Users/danielcantorsoto/Desktop/portfolio-daniel && bash tools/verificar.sh; echo "salida=$?"; for f in js/*.js; do node -e "new Function(require('fs').readFileSync('$f','utf8'))" && echo "sintaxis OK $f"; done; grep -n "cursor: none" css/*.css; grep -c "nav-cv" index.html js/i18n.js
```
Expected: 5 bloques en `OK` (bloque 1 con `20 ids unicos`), `salida=0`; `sintaxis OK` para los 2 JS; `cursor: none` aparece solo en `css/base.css` dentro de `@media (hover: hover) and (pointer: fine)`; `index.html:1` y `js/i18n.js:2`.

- [ ] **Step 5: Commit**

```bash
cd /Users/danielcantorsoto/Desktop/portfolio-daniel && git add css js index.html && git commit -m "feat: nav de vidrio con botón CV, cursor accesible y fondo de marca" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

**Entregable verificable:** nav con CV y `nav--solida`; cursor oculto solo con puntero fino; `verificar.sh` con salida 0.

---

### Task 6: Hero renovado (negro, tipografía grande animada y línea de IA)

**Modelo:** Opus 5.5

**Files:**
- Modify (reescritura completa): `css/hero.css`
- Modify: `index.html` (sección `#hero`), `js/i18n.js` (clave `hero-ai`), `js/main.js` (se quita la entrada del Hero con GSAP)

**Interfaces:**
- Consumes: tokens, fuentes y `nav--solida` (tareas 3–5).
- Produces (los usan las tareas 7 y 8):
  - `<canvas id="hero-3d" class="hero-3d">` dentro de `#hero`, con `opacity: 0` hasta que `#hero` recibe la clase `hero--3d`.
  - `.hero-fondo` con `.hero-glow--t` y `.hero-glow--d` (fondo 2D, fallback del 3D).
  - `.hero-name .row-1` (Fraunces normal) y `.hero-name .row-2` (Fraunces itálica), cada una dentro de un `.hero-linea`; su peso se lee de `--hero-wght-1` (por defecto 800) y `--hero-wght-2` (por defecto 300).
  - `.hero-inner` (contenedor que la tarea 7 desplaza y atenúa con el scroll).
  - `.hero-ai` con `data-i18n="hero-ai"` y `<span class="neon">` en la palabra clave.
  - Clases de botón `.pill-btn`, `.pill-dark`, `.pill-light`, `.pill-ghost` (versión clara general y variantes oscuras dentro de `#hero`).

Texto nuevo (propuesta para que Daniel la apruebe en la revisión del hito): EN "**AI** & automation for marketing that scales." / ES "**IA** y automatización para un marketing que escala." El resto del Hero conserva exactamente los textos actuales.

- [ ] **Step 1: Reescribir `css/hero.css`** con este contenido exacto (entrada en CSS puro con solo `transform`/`opacity`, sin esperar a GSAP; el nombre empieza ya parcialmente visible para no retrasar el LCP):

```css
/* ─── HERO ───
   Fondo negro, texto crema. La entrada es CSS puro (no espera a GSAP ni al 3D) y solo anima
   transform/opacity. El nombre usa clip por línea y empieza ya parcialmente visible
   (translateY 60 %) para que el navegador pinte el texto desde el primer cuadro. */
#hero {
  min-height: 100vh;
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 0 2.5rem 5rem;
  position: relative;
  overflow: hidden;
  isolation: isolate;
  background: var(--c-negro);
  color: var(--c-crema);
}

/* Fondo 2D (es el fallback del 3D): dos resplandores de marca que solo se mueven con transform */
.hero-fondo {
  position: absolute;
  inset: 0;
  z-index: -2;
  pointer-events: none;
  transition: opacity 1.2s ease;
}
.hero-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(70px);
  will-change: transform;
}
.hero-glow--t {
  width: min(62vw, 820px); height: min(62vw, 820px);
  top: -18%; right: -12%;
  background: radial-gradient(circle, rgba(63,208,201,0.36) 0%, transparent 68%);
  animation: heroGlowT 22s ease-in-out infinite;
}
.hero-glow--d {
  width: min(54vw, 700px); height: min(54vw, 700px);
  bottom: -24%; left: -10%;
  background: radial-gradient(circle, rgba(255,179,138,0.30) 0%, transparent 68%);
  animation: heroGlowD 26s ease-in-out infinite;
}
@keyframes heroGlowT {
  0%,100% { transform: translate3d(0,0,0) scale(1); }
  50%     { transform: translate3d(-8vw,6vh,0) scale(1.12); }
}
@keyframes heroGlowD {
  0%,100% { transform: translate3d(0,0,0) scale(1); }
  50%     { transform: translate3d(9vw,-5vh,0) scale(0.92); }
}

/* Lienzo de la escena 3D opcional (js/hero-3d.js añade .hero--3d cuando la escena arranca) */
.hero-3d {
  position: absolute;
  inset: 0;
  width: 100%; height: 100%;
  z-index: -1;
  pointer-events: none;
  opacity: 0;
  transition: opacity 1.2s ease;
}
#hero.hero--3d .hero-3d { opacity: 1; }
#hero.hero--3d .hero-fondo { opacity: 0.5; }

.hero-inner { max-width: 1280px; margin: 0 auto; width: 100%; position: relative; }
.hero-tag {
  font-size: 0.68rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--c-crema-suave);
  margin-bottom: 1.5rem;
  animation: heroAparecer .7s .1s both ease-out;
}
.hero-name {
  font-family: var(--f-display);
  font-optical-sizing: auto;
  font-size: clamp(4.5rem, 13vw, 14rem);
  line-height: 0.9;
  letter-spacing: -0.035em;
  margin-bottom: 2rem;
}
.hero-linea { display: block; overflow: hidden; padding-bottom: 0.08em; margin-bottom: -0.08em; }
.hero-name .row-1 {
  display: block;
  font-weight: 800;
  font-variation-settings: 'wght' var(--hero-wght-1, 800);
  animation: heroSubir 1.1s .15s both cubic-bezier(.16,1,.3,1);
}
.hero-name .row-2 {
  display: block;
  font-style: italic;
  font-weight: 300;
  font-variation-settings: 'wght' var(--hero-wght-2, 300);
  animation: heroSubir 1.1s .3s both cubic-bezier(.16,1,.3,1);
}
@keyframes heroSubir {
  from { transform: translateY(60%); }
  to   { transform: translateY(0); }
}
@keyframes heroAparecer {
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: none; }
}

/* Línea de IA y automatización: la palabra clave lleva el neón turquesa */
.hero-ai {
  font-size: clamp(1rem, 1.6vw, 1.35rem);
  font-weight: 300;
  line-height: 1.5;
  max-width: 34ch;
  margin-bottom: 2.75rem;
  animation: heroAparecer .8s .5s both ease-out;
}
.hero-ai .neon { color: var(--c-turquesa); text-shadow: var(--neon-turquesa); font-weight: 500; }

.hero-bottom {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 2rem;
  animation: heroAparecer .9s .65s both ease-out;
}
.hero-desc {
  max-width: 360px;
  font-size: 0.92rem;
  font-weight: 300;
  line-height: 1.8;
  color: var(--c-crema-suave);
}
.hero-actions { display: flex; gap: 0.75rem; align-items: center; flex-wrap: wrap; }

/* Botones (versión clara; las variantes del Hero oscuro van abajo) */
.pill-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.7rem 1.4rem;
  border-radius: 100px;
  font-size: 0.7rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  transition: transform .4s var(--ease-suave);
}
.pill-btn:hover { transform: translateY(-3px); }
.pill-dark { background: var(--c-negro); color: var(--c-crema); }
.pill-light { border: 1px solid rgba(20,20,20,0.2); color: var(--c-negro); }
.pill-ghost { border: 1px solid rgba(20,20,20,0.12); color: var(--c-gris); }
#hero .pill-dark { background: var(--c-durazno); color: var(--c-negro); }
#hero .pill-dark:hover { box-shadow: var(--neon-durazno); }
#hero .pill-light { border-color: rgba(237,233,227,0.35); color: var(--c-crema); }
#hero .pill-light:hover { border-color: var(--c-turquesa); }
#hero .pill-ghost { border-color: rgba(237,233,227,0.18); color: var(--c-crema-suave); }
#hero .pill-ghost:hover { color: var(--c-crema); }

/* Scroll indicator */
.scroll-indicator {
  position: absolute;
  right: 2.5rem; bottom: 5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.6rem;
  animation: heroAparecer .9s .8s both ease-out;
}
.scroll-word {
  font-size: 0.62rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--c-crema-suave);
  writing-mode: vertical-rl;
}
.scroll-bar {
  width: 1px; height: 55px;
  background: rgba(237,233,227,0.25);
  overflow: hidden;
  position: relative;
}
.scroll-bar::after {
  content: '';
  position: absolute; top: 0; left: 0;
  width: 100%; height: 100%;
  background: var(--c-turquesa);
  transform: translateY(-100%);
  animation: scrollBar 2s ease-in-out infinite;
}
@keyframes scrollBar {
  0%   { transform: translateY(-100%); }
  100% { transform: translateY(200%); }
}

/* Floating bio snippet */
.hero-bio-float {
  position: absolute;
  left: 2.5rem;
  bottom: 5rem;
  font-size: 0.72rem;
  color: var(--c-crema-suave);
  line-height: 1.6;
  max-width: 220px;
  letter-spacing: 0.01em;
  animation: heroAparecer .9s .8s both ease-out;
}
```

- [ ] **Step 2: Cambiar el HTML del Hero, añadir `hero-ai` y quitar la entrada con GSAP**

Run:
```bash
cd /Users/danielcantorsoto/Desktop/portfolio-daniel && python3 - <<'PY'
p = 'index.html'
s = open(p, encoding='utf-8').read()
VIEJO = '''  <section id="hero">
    <div class="hero-inner">
      <p class="hero-tag g-fade" data-i18n="hero-tag">Portfolio 2026</p>
      <h1 class="hero-name">
        <span class="row-1 g-up">Daniel</span>
        <span class="row-2 g-up" style="animation-delay:.1s">Cantor</span>
      </h1>
      <div class="hero-bottom g-fade">
'''
NUEVO = '''  <section id="hero">
    <div class="hero-fondo" aria-hidden="true">
      <span class="hero-glow hero-glow--t"></span>
      <span class="hero-glow hero-glow--d"></span>
    </div>
    <canvas id="hero-3d" class="hero-3d" aria-hidden="true"></canvas>
    <div class="hero-inner">
      <p class="hero-tag" data-i18n="hero-tag">Portfolio 2026</p>
      <h1 class="hero-name">
        <span class="hero-linea"><span class="row-1">Daniel</span></span>
        <span class="hero-linea"><span class="row-2">Cantor</span></span>
      </h1>
      <p class="hero-ai" data-i18n="hero-ai"><span class="neon">AI</span> &amp; automation for marketing that scales.</p>
      <div class="hero-bottom">
'''
VIEJO_2 = '''    <div class="hero-bio-float g-fade" data-i18n="hero-float">'''
NUEVO_2 = '''    <div class="hero-bio-float" data-i18n="hero-float">'''
VIEJO_3 = '''    <div class="scroll-indicator g-fade">'''
NUEVO_3 = '''    <div class="scroll-indicator" aria-hidden="true">'''
for viejo, nuevo in ((VIEJO, NUEVO), (VIEJO_2, NUEVO_2), (VIEJO_3, NUEVO_3)):
    assert s.count(viejo) == 1, 'Bloque no encontrado:\n' + viejo[:80]
    s = s.replace(viejo, nuevo)
open(p, 'w', encoding='utf-8').write(s)

p = 'js/i18n.js'
s = open(p, encoding='utf-8').read()
EN = "'nav-cv':'CV &darr;',\n    'hero-tag':'Portfolio 2026',"
assert s.count(EN) == 2, 'Se esperaban 2 bloques (EN y ES) con nav-cv seguido de hero-tag'
partes = s.split(EN)
s = (partes[0]
     + EN + "\n    'hero-ai':'<span class=\"neon\">AI</span> &amp; automation for marketing that scales.',"
     + partes[1]
     + EN + "\n    'hero-ai':'<span class=\"neon\">IA</span> y automatizaci&oacute;n para un marketing que escala.',"
     + partes[2])
open(p, 'w', encoding='utf-8').write(s)

p = 'js/main.js'
s = open(p, encoding='utf-8').read()
ENTRADA = '''/* ── Hero entrance ── */
const tl = gsap.timeline({ delay: 0.3 });
tl.to('.hero-tag', { opacity: 1, duration: 0.7, ease: 'power3.out' })
  .from('.row-1', { yPercent: 105, duration: 1.1, ease: 'power4.out' }, '-=0.3')
  .from('.row-2', { yPercent: 105, duration: 1.1, ease: 'power4.out' }, '-=0.85')
  .to('.hero-bottom, .hero-bio-float, .scroll-indicator', { opacity: 1, duration: 0.9, stagger: 0.12, ease: 'power3.out' }, '-=0.4');

'''
assert s.count(ENTRADA) == 1, 'No se encontró el bloque Hero entrance'
s = s.replace(ENTRADA, '/* ── Hero entrance: ahora es CSS puro en css/hero.css (no espera a GSAP) ── */\n\n')
open(p, 'w', encoding='utf-8').write(s)
print('OK: Hero renovado (HTML, i18n y entrada sin GSAP)')
PY
```
Expected: `OK: Hero renovado (HTML, i18n y entrada sin GSAP)`

- [ ] **Step 3: Verificar**

Run:
```bash
cd /Users/danielcantorsoto/Desktop/portfolio-daniel && bash tools/verificar.sh; echo "salida=$?"; for f in js/*.js; do node -e "new Function(require('fs').readFileSync('$f','utf8'))" && echo "sintaxis OK $f"; done; grep -c "hero-ai" index.html js/i18n.js; grep -n "g-up\|g-fade" index.html | grep -c "hero"
```
Expected: 5 bloques en `OK` (bloque 1 con `21 ids unicos`), `salida=0`; `sintaxis OK` para los 2 JS; `index.html:1`, `js/i18n.js:2`; el último número es `0` (el Hero ya no depende de clases que esperan a GSAP).

Comprobación de reglas duras sobre las animaciones del Hero (no se anima nada que no sea `transform` u `opacity`):
```bash
cd /Users/danielcantorsoto/Desktop/portfolio-daniel && awk '/@keyframes/,/^}/' css/hero.css | grep -oE "^\s+[0-9%,]+ *\{[^}]*\}|^\s+(from|to) *\{[^}]*\}" | grep -vE "transform|opacity" | wc -l
```
Expected: `0`.

- [ ] **Step 4: Commit**

```bash
cd /Users/danielcantorsoto/Desktop/portfolio-daniel && git add css js index.html && git commit -m "feat: Hero negro con Fraunces grande animada en CSS y línea de IA y automatización" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

**Entregable verificable:** Hero con fondo negro, nombre en Fraunces, línea de IA con neón, entrada sin JavaScript; contenido de `v1-original` presente.

---

### Task 7: Animaciones base de scroll y `prefers-reduced-motion`

**Modelo:** Opus 5.5

**Files:**
- Create: `js/tipografia.js`, `css/movimiento.css`
- Modify: `css/secciones.css` (regla de títulos animados al final), `index.html` (enlaces a los dos archivos nuevos)

**Interfaces:**
- Consumes: `--hero-wght-1`, `--hero-wght-2`, `.row-1`, `.row-2`, `.hero-inner` (tarea 6); `.sec h2 em` existentes (About, Projects, Skills, Contact); GSAP + ScrollTrigger globales.
- Produces: variable `--titulo-wght` animada en cada `.sec h2` (se anima en el `h2` y no en el `em` porque `setLang()` reemplaza el `innerHTML` del `h2`). `css/movimiento.css` es siempre el último CSS.

Nota sobre la regla 8 ("solo `transform` y `opacity`"): el spec pide expresamente animar el peso de Fraunces con el scroll (sección 5.5, efecto Mat Voyce), lo que repinta el texto. Se limita a 2 palabras del Hero y a la palabra en itálica de 4 títulos, con `scrub` (sin bucles). Si en el hito 6 afecta la fluidez, se quita por la regla 10 (borrar `js/tipografia.js` y su `<script>`).

- [ ] **Step 1: Crear `js/tipografia.js`** con este contenido exacto:

```javascript
/* Tipografía animada con el scroll (efecto Mat Voyce moderado): solo en el Hero y en los títulos
   de sección. El peso de Fraunces se anima con variables CSS (--hero-wght-1, --hero-wght-2,
   --titulo-wght) que css/hero.css y css/secciones.css leen en font-variation-settings.
   No corre con prefers-reduced-motion ni si GSAP no cargó. */
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  const hero = document.getElementById('hero');
  if (hero) {
    const fila1 = hero.querySelector('.row-1');
    const fila2 = hero.querySelector('.row-2');
    const interior = hero.querySelector('.hero-inner');
    const tlHero = gsap.timeline({
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.6 }
    });
    tlHero
      .fromTo(fila1, { '--hero-wght-1': 800 }, { '--hero-wght-1': 300, ease: 'none' }, 0)
      .fromTo(fila2, { '--hero-wght-2': 300 }, { '--hero-wght-2': 800, ease: 'none' }, 0)
      .fromTo(interior, { yPercent: 0, scale: 1, opacity: 1 },
                        { yPercent: -12, scale: 0.94, opacity: 0.35, ease: 'none' }, 0);
  }

  // La variable se anima en el h2 (no en el <em>) porque setLang() reemplaza el innerHTML del h2.
  gsap.utils.toArray('.sec h2').forEach(titulo => {
    if (!titulo.querySelector('em')) return;
    gsap.fromTo(titulo, { '--titulo-wght': 250 }, {
      '--titulo-wght': 650,
      ease: 'none',
      scrollTrigger: { trigger: titulo, start: 'top 90%', end: 'top 40%', scrub: 0.6 }
    });
  });
})();
```

- [ ] **Step 2: Crear `css/movimiento.css`** con este contenido exacto:

```css
/* ─── prefers-reduced-motion ───
   Desactiva tilt, flotación, animación tipográfica, rastro del cursor y 3D.
   Deja solo transiciones cortas. Este archivo va SIEMPRE de último en index.html. */
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    animation-delay: 0s !important;
    transition-duration: 0.2s !important;
  }
  .g-up, .g-fade { opacity: 1 !important; transform: none !important; }
  .hero-glow, body::after, .scroll-bar::after { animation: none !important; }
  .m-trail, #cur-ring, .hero-3d { display: none !important; }
}
```

- [ ] **Step 3: Añadir la regla de títulos y enlazar los archivos**

Run:
```bash
cd /Users/danielcantorsoto/Desktop/portfolio-daniel && python3 - <<'PY'
p = 'css/secciones.css'
s = open(p, encoding='utf-8').read()
assert '--titulo-wght' not in s
s = (s.rstrip('\n') + "\n\n/* ─── Títulos animados (Mat Voyce moderado): js/tipografia.js anima --titulo-wght en el h2 ─── */\n"
     ".sec h2 em { font-variation-settings: 'wght' var(--titulo-wght, 400); }\n")
open(p, 'w', encoding='utf-8').write(s)
p = 'index.html'
s = open(p, encoding='utf-8').read()
a = '  <link rel="stylesheet" href="css/responsive.css" />\n'
b = '  <script defer src="js/main.js"></script>\n'
assert s.count(a) == 1 and s.count(b) == 1
s = s.replace(a, a + '  <link rel="stylesheet" href="css/movimiento.css" />\n')
s = s.replace(b, b + '  <script defer src="js/tipografia.js"></script>\n')
open(p, 'w', encoding='utf-8').write(s)
print('OK: títulos animados, movimiento.css y tipografia.js enlazados')
PY
```
Expected: `OK: títulos animados, movimiento.css y tipografia.js enlazados`

- [ ] **Step 4: Verificar**

Run:
```bash
cd /Users/danielcantorsoto/Desktop/portfolio-daniel && bash tools/verificar.sh; echo "salida=$?"; node -e "new Function(require('fs').readFileSync('js/tipografia.js','utf8'))" && echo "sintaxis OK"; grep -n 'rel="stylesheet"' index.html | tail -1; grep -c "prefers-reduced-motion" js/main.js js/tipografia.js css/movimiento.css
```
Expected: 5 bloques en `OK`, `salida=0`, `sintaxis OK`; el último stylesheet es `css/movimiento.css`; cada archivo con al menos `1` coincidencia.

- [ ] **Step 5: Commit**

```bash
cd /Users/danielcantorsoto/Desktop/portfolio-daniel && git add css js index.html && git commit -m "feat: peso tipográfico animado con el scroll y soporte de reduced-motion" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

**Entregable verificable:** `js/tipografia.js` y `css/movimiento.css` enlazados en el orden correcto; reduced-motion cubierto en CSS y JS.

---

### Task 8: Escena 3D opcional del Hero (diferida, con fallback 2D)

**Modelo:** Opus 5.5

**Files:**
- Create: `js/hero-3d.js`
- Modify: `index.html` (script con `defer`)

**Interfaces:**
- Consumes: `#hero`, `<canvas id="hero-3d">`, clase `hero--3d` y `.hero-fondo` (tarea 6).
- Produces: `#hero.hero--3d` cuando la escena arranca (el CSS de la tarea 6 muestra el lienzo y atenúa el fondo 2D). Si no arranca, no cambia nada.

Three.js 0.160.0 se carga desde `https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js` (comprobado: responde 200 con `access-control-allow-origin: *` y caché inmutable). Es la única dependencia nueva del hito y está justificada en el spec (5.4).

- [ ] **Step 1: Crear `js/hero-3d.js`** con este contenido exacto:

```javascript
/* Escena 3D opcional del Hero: bloques de hielo translúcidos y partículas (Three.js).
   Reglas del spec (sección 5.4):
   - Se carga diferida (después de load + requestIdleCallback) con import dinámico.
   - No se carga con prefers-reduced-motion, en equipos lentos (<= 4 núcleos, <= 4 GB, saveData)
     ni en pantallas de celular (< 768 px). En esos casos queda el fondo 2D de css/hero.css.
   - Se pausa cuando el Hero sale de pantalla o la pestaña está oculta.
   - Si falla la descarga, no pasa nada: queda el fondo 2D. */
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
  if (document.readyState === 'complete') cuandoInactivo(arrancar);
  else window.addEventListener('load', function () { cuandoInactivo(arrancar); }, { once: true });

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

    function ajustar() {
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
      if (!visible || document.hidden) { corriendo = false; return; }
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
    function reanudar() {
      if (!corriendo && visible && !document.hidden) {
        corriendo = true;
        requestAnimationFrame(cuadro);
      }
    }

    new IntersectionObserver(function (entradas) {
      visible = entradas[0].isIntersecting;
      reanudar();
    }, { threshold: 0 }).observe(hero);
    document.addEventListener('visibilitychange', reanudar);

    hero.classList.add('hero--3d');
    reanudar();
  }
})();
```

- [ ] **Step 2: Enlazar el script al final de los scripts**

Run:
```bash
cd /Users/danielcantorsoto/Desktop/portfolio-daniel && python3 - <<'PY'
p = 'index.html'
s = open(p, encoding='utf-8').read()
a = '  <script defer src="js/tipografia.js"></script>\n'
assert s.count(a) == 1 and 'hero-3d.js' not in s
s = s.replace(a, a + '  <script defer src="js/hero-3d.js"></script>\n')
open(p, 'w', encoding='utf-8').write(s)
print('OK: hero-3d.js enlazado')
PY
```

- [ ] **Step 3: Verificar**

Run:
```bash
cd /Users/danielcantorsoto/Desktop/portfolio-daniel && bash tools/verificar.sh; echo "salida=$?"; node -e "new Function(require('fs').readFileSync('js/hero-3d.js','utf8'))" && echo "sintaxis OK"; grep -n "three" index.html | wc -l; grep -c "import(THREE_URL)" js/hero-3d.js
```
Expected: 5 bloques en `OK`, `salida=0`, `sintaxis OK`; `0` (Three.js no aparece en `index.html`: solo se importa de forma dinámica); `1`.

- [ ] **Step 4: Commit**

```bash
cd /Users/danielcantorsoto/Desktop/portfolio-daniel && git add js index.html && git commit -m "feat: escena 3D opcional de hielo en el Hero, diferida y con fondo 2D de respaldo" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

**Entregable verificable:** `js/hero-3d.js` cargado con `defer`, Three.js solo por import dinámico, `verificar.sh` en 0.

---

### Task 9: Verificación del Hito 1 y entrega a Daniel

**Modelo:** Opus 5.5 (pasos 1–3); la revisión visual del paso 5 la hace el coordinador con Daniel.

**Files:** ninguno se modifica salvo que una comprobación falle (en ese caso se corrige en la tarea dueña del archivo y se repite esta tarea).

**Interfaces:**
- Consumes: todo lo anterior.
- Produces: la rama `rediseno` lista para que Daniel haga push y la lista de revisión de la vista previa.

- [ ] **Step 1: Verificación completa por línea de comandos**

Run:
```bash
cd /Users/danielcantorsoto/Desktop/portfolio-daniel && bash tools/verificar.sh; echo "salida=$?"
```
Expected: 5 bloques en `OK` y `salida=0`.

- [ ] **Step 2: Comprobaciones puntuales del hito**

Run:
```bash
cd /Users/danielcantorsoto/Desktop/portfolio-daniel && \
echo "-- JS sin errores de sintaxis --"; for f in js/*.js; do node -e "new Function(require('fs').readFileSync('$f','utf8'))" && echo "OK $f"; done; \
echo "-- Animaciones con propiedades caras en keyframes (debe ser 0) --"; awk '/@keyframes/,/^}/' css/*.css | grep -E "^\s+([0-9%,]+|from|to) *\{" | grep -vE "transform|opacity" | wc -l; \
echo "-- Scripts del head (todos con defer) --"; grep -n "<script" index.html; \
echo "-- Formspree intacto --"; grep -c "formspree.io/f/mbdwegvg" js/main.js; \
echo "-- CV enlazado en nav y Hero --"; grep -c "CV_Daniel_Cantor_2026.pdf" index.html; \
echo "-- Archivos del hito --"; git diff --stat v1-original -- index.html css js fonts tools | tail -1; \
echo "-- Commits del hito --"; git log --oneline v1-original..HEAD
```
Expected: `OK` para los 4 JS; `0`; todas las etiquetas `<script` con `defer` salvo la de `application/ld+json`; `1`; `2` (nav y Hero; Contact lo vuelve a mostrar en el hito 5); el resumen de cambios; los commits de las tareas 1–8 sobre los 3 de documentación (spec, adición al spec y este plan).

- [ ] **Step 3: Confirmar que no hay nada sin commitear y que no se hizo push**

Run:
```bash
cd /Users/danielcantorsoto/Desktop/portfolio-daniel && git status --short && git status -sb | head -1
```
Expected: sin archivos modificados del sitio (puede aparecer `docs/superpowers/.DS_Store` sin seguimiento: no se añade); la primera línea indica `rediseno` por delante del remoto o sin remoto.

- [ ] **Step 4: Daniel publica la rama** (lo hace Daniel en su Terminal, nunca un agente)

```bash
cd ~/Desktop/portfolio-daniel && git push origin rediseno
```
Si la vista previa aún no existe, Daniel la crea con el paso a paso de la sección 10.2 del spec y comparte la URL (Pendiente 15.2.8).

- [ ] **Step 5: Revisión en la vista previa publicada** (coordinador + Daniel, en la URL de Render; nunca en local)

Lista de comprobación (cada punto es sí/no):
1. El Hero aparece negro con "Daniel / Cantor" en Fraunces al instante, sin pantalla de carga.
2. La línea "AI & automation…" se ve con la palabra AI en neón turquesa; al cambiar a ES dice "IA y automatización…".
3. ES/EN cambia todos los textos que cambiaba antes, más `CV ↓` y la línea de IA; nada desaparece.
4. La nav es transparente sobre el Hero y pasa a vidrio crema al bajar; se lee bien en ambos estados; el botón CV descarga el PDF.
5. En escritorio el cursor personalizado se ve sobre fondo negro y crema; sobre enlaces y botones aparece la mano del sistema.
6. En celular (o con la vista de dispositivo del navegador sobre la URL publicada) no hay cursor personalizado ni rastro, el Hero se ve completo y la nav cabe en 375 px.
7. Al bajar, el nombre del Hero cambia de peso suavemente y los títulos de sección ganan peso en la palabra en itálica.
8. En escritorio con equipo capaz, a los pocos segundos aparecen los bloques de hielo y partículas detrás del Hero; en celular no se cargan (en la pestaña Red no aparece `three.module.min.js`).
9. Con "Reducir movimiento" activado en el sistema (o emulado en DevTools sobre la URL publicada): sin 3D, sin rastro, sin animación del nombre; todo el contenido visible.
10. No queda nada terracota ni morado en ninguna sección; About, Projects, Experience, Skills y Contact muestran el mismo contenido de siempre.
11. La consola del navegador no muestra errores.
12. El formulario de Contact sigue enviando (prueba real con un mensaje de Daniel).
13. Daniel aprueba los valores de la paleta (`css/tokens.css`) y la frase de la línea de IA, o pide cambios.

Opcional en este hito (obligatorio en el hito 6): PageSpeed Insights sobre la URL publicada para tener una primera referencia de Lighthouse móvil.

- [ ] **Step 6: Cierre**

Si Daniel pide cambios: se anotan como tareas nuevas sobre el archivo dueño (tabla "Mapa de archivos"), se ejecutan con un subagente cada una, se repiten los pasos 1–5. Cuando Daniel aprueba el estilo, el Hito 1 queda cerrado y se escribe el plan detallado del Hito 2.

**Entregable verificable:** `verificar.sh` en 0, rama publicada por Daniel y lista de revisión respondida por Daniel en la vista previa.

---

# PARTE B — Hitos 2 a 7 (esquema)

Cada hito recibirá su **plan detallado** (mismo formato que la Parte A: archivos exactos, código completo, comandos y commits) **después de que Daniel revise y apruebe el hito anterior en la vista previa**. Lo de abajo fija alcance, archivos, entregable y dependencias; no es para ejecutarse tal cual.

## Hito 2 — Grid de trabajos (con contenido de ejemplo)

- **Archivos que se crean:** `css/grid.css` (grid 4/3/2/1 columnas, tarjetas de vidrio, marcos de navegador y de celular), `css/detalle.css` (vista de detalle y modal en celular), `js/trabajos-datos.js` (los 12 ítems con textos ES/EN de ejemplo, tipo, etiqueta Real/Demo/Concepto, herramientas y hash `#trabajo-…`), `js/grid.js` (render de tarjetas, filtros Todo/Video/Web/Apps con transición FLIP), `js/tilt.js` (inclinación con `requestAnimationFrame`, solo puntero fino), `js/tarjetas-movimiento.js` (dinámica por tipo del spec: scroll simulado de la captura en Websites; parallax por capas en Apps; animación única al entrar en pantalla en celular), `js/detalle.js` (expansión FLIP, foco atrapado, Enter/Esc, hash compartible, iframe diferido de uno en uno con interruptor Escritorio/Celular y botón "Abrir en pestaña nueva"), `media/ejemplo/` (imágenes WebP livianas de relleno).
- **Archivos que se modifican:** `index.html` (sección `#trabajos` justo después del Hero, enlace "Trabajos/Work" en la nav, invitación a Instagram @soydandandan debajo del grid), `js/i18n.js` (claves nuevas en líneas nuevas), `css/movimiento.css` (reduced-motion de tilt, scroll simulado y parallax), `tools/check_contenido.py` no cambia (sigue exigiendo todo lo de `v1-original`).
- **Entregable:** grid 4x3 funcional con filtros y detalle, con contenido de ejemplo. Criterio del spec: "Filtros y detalle funcionan con mouse, táctil y teclado; responsive 4/3/2/1 columnas."
- **Dependencias:** Hito 1 aprobado (tokens, fuentes, nav, `movimiento.css`).

## Hito 3 — Videos reales (ítems 1–6)

- **Archivos que se crean:** `media/video/<item>-clip.mp4` (+ `.webm` opcional, 3–6 s, sin audio), `media/video/<item>-completo.mp4` (≤ ~8 MB, o enlace a Instagram si no cabe), `media/poster/<item>.webp`, `js/videos.js` (IntersectionObserver, `preload="none"`, máximo 2 clips a la vez, pausa fuera de pantalla, video completo solo en el detalle y retirado del DOM al cerrar).
- **Archivos que se modifican:** `js/trabajos-datos.js` (rutas reales de los ítems 1–6), `js/detalle.js` (reproductor del video completo con controles), `index.html` (script `defer`).
- **Proceso:** cada video lo procesa un subagente Sonnet 5.5, **de a uno a la vez**; los originales de `~/Downloads/` y `~/Desktop/Audit code/...` nunca se modifican (solo se leen con ffmpeg).
- **Entregable:** ítems 1–6 con clip de tarjeta, póster y video completo. Criterio: "Carga diferida, máximo 2 clips a la vez, video completo solo en detalle; originales intactos."
- **Dependencias:** Hito 2; Pendientes 15.2.1 (asignación de los archivos `AQ...`), 15.2.2 (Crispetas final) y 15.2.3 (video de Velas de Liviana) confirmados por Daniel.

## Hito 4 — Websites y apps demo (ítems 7–12)

- **Archivos que se crean:** `trabajos/piscinas/` y `trabajos/roofing/` (sitios estáticos de negocios ficticios), `trabajos/cg-casa/` (app estática con datos 100 % inventados en JSON/JS local, sin Supabase), `trabajos/floride/` (copia anonimizada; el repo original no se toca), `trabajos/cg-audit/` (reporte de ejemplo estático, sin llamadas a la API de Claude), `media/capturas/<item>-larga.webp` (capturas largas para la tarjeta de Websites) y capas WebP para las tarjetas de Apps. Cada demo muestra "Demo con datos ficticios".
- **Archivos que se modifican:** `js/trabajos-datos.js` (URLs de demos, capturas y capas), `tools/verificar.sh` (bloque nuevo de barrido de anonimización de `trabajos/floride/` y de `trabajos/cg-casa/`, que debe dar cero coincidencias).
- **Capturas:** se toman de la vista previa publicada o de los sitios reales publicados con el navegador de Claude, nunca con un servidor local.
- **Entregable:** demos estáticas funcionando dentro del detalle (iframe diferido) y en pestaña nueva. Criterio: "Demos estáticas funcionando; barrido de anonimización de FloRide en cero; C&G Casa sin datos reales."
- **Dependencias:** Hito 2 (detalle con iframe); Pendientes 15.2.4 (fotos de Soul Candle), 15.2.5 (Stripe: Daniel decide si se desactiva el pago) y 15.2.6 (neutralizar nombre de empresa y código de bodega de FloRide). El nombre del ítem 12 depende del Pendiente 15.1.3.

## Hito 5 — Secciones de siempre

- **Archivos que se crean:** `css/casos.css`, `css/about.css`, `css/experiencia.css`, `css/skills.css`, `css/contacto.css` (se reparte `css/secciones.css` por sección; al final `secciones.css` desaparece y se quita su `<link>`).
- **Archivos que se modifican:** `index.html` (Projects pasa a "Casos de cliente"/"Client cases" entre Trabajos y Experience con 3 tarjetas de vidrio que conservan literalmente nombre, `data-proj-pts`, `data-proj-pts-es`, logo y enlace; enlaces cruzados con las tarjetas 4, 5 y 12; Skills con IA y automatización primero; Contact con correo, teléfono, LinkedIn, Instagram, TikTok, formulario Formspree y CV), `js/i18n.js` (claves nuevas en líneas nuevas), `js/main.js` (tooltip de proyectos adaptado a las tarjetas nuevas).
- **Entregable:** las 5 secciones renovadas. Criterio: "Todo el contenido actual presente (comparación contra `v1-original`); formulario Formspree envía; teléfono, correo y redes visibles." La comparación es `python3 tools/check_contenido.py` en OK.
- **Dependencias:** Hito 1 (estilo) y Hito 2 (hash de las tarjetas para los enlaces cruzados).

## Hito 6 — Pulido

- **Archivos que se modifican:** `js/i18n.js` y `index.html` (`lang` del documento, `<title>`, meta descripción, Open Graph y footer traducibles), `sitemap.xml`, posibles ajustes en cualquier CSS/JS por la regla de recorte; se eliminan solo tras confirmar que no se usan: `Gemini_Generated_Image_stjrncstjrncstjr.png`, `download.png`, `n8n-logo-png-white-background-2-2.png` y demás imágenes sin uso. Se decide si `tools/` se queda en el repo publicado.
- **Medición:** Lighthouse móvil con PageSpeed Insights sobre la URL de la vista previa (nunca local): Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95; LCP < 2,5 s, CLS < 0,1, TBT < 200 ms. Si el 3D o el peso tipográfico animado bajan el puntaje, se quitan.
- **Entregable:** metas de la sección 8 cumplidas, ningún texto sin traducir, revisión de datos personales en cero, archivos sin uso eliminados.
- **Dependencias:** Hitos 1–5.

## Hito 7 — Revisión final

- **Archivos que se modifican:** los que correspondan a cada decisión de Daniel sobre los Pendientes 15.1 (cifras como "6+ años", estado de C&G Audit, nombre consistente C&G Audit / Col Ventures Group, Amazon en Experience, The Lord of the Groom, métricas sin respaldo, etc.).
- **Entregable:** Pendientes resueltos punto por punto con Daniel; luego Daniel decide si se une `rediseno` a `main` y hace él mismo `git push origin main`.
- **Dependencias:** Hito 6.
