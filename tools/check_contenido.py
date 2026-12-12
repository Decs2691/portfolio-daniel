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
