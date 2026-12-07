#!/usr/bin/env python3
"""Inyecta KaTeX (CDN con SRI) y el conversor tools/mathrender.js + .css en index.html.

Bloques con marcadores (idempotente: cada corrida reemplaza los suyos y no toca los demás):
  <!-- MATHRENDER-HEAD:BEGIN --> … <!-- MATHRENDER-HEAD:END -->   (antes de </head>)
  <!-- MATHRENDER:BEGIN -->      … <!-- MATHRENDER:END -->        (antes de </body>)
Uso: python3 tools/mathrender_build.py [--html RUTA]   (por defecto: index.html del repo)
"""
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)

KATEX = 'https://cdn.jsdelivr.net/npm/katex@0.16.11/dist'
CSS_SRI = 'sha384-nB0miv6/jRmo5UMMR1wu3Gz6NLsoTkbqJghGIsx//Rlm+ZU03BU6SQNC66uf4l5+'
JS_SRI = 'sha384-7zkQWkzuo3B5mTepMUcHkMB5jZaolc2xDwL6VFqjFALcbeS9Ggm/Yr2r3Dy4lfFg'
TAG = '(generado por tools/mathrender_build.py — no editar a mano)'


def main():
    html_path = os.path.join(ROOT, 'index.html')
    if '--html' in sys.argv:
        html_path = sys.argv[sys.argv.index('--html') + 1]
    html = open(html_path, encoding='utf-8').read()
    css = open(os.path.join(HERE, 'mathrender.css'), encoding='utf-8').read()
    js = open(os.path.join(HERE, 'mathrender.js'), encoding='utf-8').read()
    for name, src in (('css', css), ('js', js)):
        for bad in ('</script', '</style', '<!--'):
            if bad in src:
                sys.exit(f'mathrender: {name} contiene {bad!r}; rompería el HTML embebido')
    head = (f'<!-- MATHRENDER-HEAD:BEGIN {TAG} -->\n'
            f'<link rel="stylesheet" href="{KATEX}/katex.min.css" integrity="{CSS_SRI}" crossorigin="anonymous">\n'
            f'<script src="{KATEX}/katex.min.js" integrity="{JS_SRI}" crossorigin="anonymous"></script>\n'
            '<!-- MATHRENDER-HEAD:END -->\n')
    body = (f'<!-- MATHRENDER:BEGIN {TAG} -->\n<style>\n{css}\n</style>\n<script>\n{js}\n</script>\n'
            '<!-- MATHRENDER:END -->\n')
    html = re.sub(r'<!-- MATHRENDER-HEAD:BEGIN.*?<!-- MATHRENDER-HEAD:END -->\n', '', html, flags=re.S)
    html = re.sub(r'<!-- MATHRENDER:BEGIN.*?<!-- MATHRENDER:END -->\n', '', html, flags=re.S)
    if html.count('</head>') != 1 or html.count('</body>') != 1:
        sys.exit('mathrender: se esperaba exactamente un </head> y un </body>')
    html = html.replace('</head>', head + '</head>', 1)
    html = html.replace('</body>', body + '</body>', 1)
    open(html_path, 'w', encoding='utf-8').write(html)
    print(f'mathrender: OK -> {html_path} (js {len(js)} B, css {len(css)} B)')


if __name__ == '__main__':
    main()
