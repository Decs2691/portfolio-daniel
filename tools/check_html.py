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
