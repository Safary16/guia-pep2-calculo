# -*- coding: utf-8 -*-
"""Verifica (sympy) e inyecta el MODO ESCUELA en index.html.

Uso:  python3 tools/escuela_build.py [--check-only]
- Corre TODAS las comprobaciones `chk` de tools/escuela_lecciones.py; si una falla, aborta.
- Comprueba que cada KC del pool tenga lección y viceversa (data-driven).
- Inyecta CSS/HTML/JS/datos entre los marcadores ESCUELA:BEGIN/END (idempotente).
"""
import json, os, re, sys
import sympy as sp
from sympy import Integral, Abs, nsimplify

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
import escuela_lecciones as EL  # noqa: E402

x, t, y = sp.symbols('x t y', real=True)
NS = {'x': x, 't': t, 'y': y, 'E': sp.E, 'pi': sp.pi, 'S': sp.S, 'Rational': sp.Rational}


def S(e):
    return sp.sympify(e, locals=NS)


def zero(e):
    e = sp.simplify(e)
    if e == 0:
        return True
    try:
        return abs(complex(sp.N(e, 30))) < 1e-12
    except Exception:
        return False


def num_equal_fn(a, b, var=x, pts=(0.3, 0.7, 1.3, 2.1, 2.9)):
    """igualdad numérica en varios puntos (fallback para expresiones con ln, raíces)"""
    for p in pts:
        va, vb = complex(sp.N(a.subs(var, p))), complex(sp.N(b.subs(var, p)))
        if abs(va - vb) > 1e-9 * max(1, abs(vb)):
            return False
    return True


def check(c):
    k = c[0]
    if k == 'd':
        a, b = sp.diff(S(c[1]), x), S(c[2])
        return zero(a - b) or num_equal_fn(a, b)
    if k == 'i':
        f, a, b, v = S(c[1]), S(c[2]), S(c[3]), S(c[4])
        return zero(sp.integrate(f, (x, a, b)) - v)
    if k == 'dy':
        f, a, b, v = S(c[1]), S(c[2]), S(c[3]), S(c[4])
        return zero(sp.integrate(f, (y, a, b)) - v)
    if k == 'F':
        a, b = sp.diff(S(c[1]), x), S(c[2])
        return zero(a - b) or num_equal_fn(a, b)
    if k == 'eq':
        a, b = S(c[1]), S(c[2])
        return zero(sp.expand(a - b))
    if k == 'dI':
        g, lo, hi, v = S(c[1]), S(c[2]), S(c[3]), S(c[4])
        d = sp.diff(Integral(g, (t, lo, hi)), x).doit()
        return zero(d - v) or num_equal_fn(d, v)
    if k == 'ab':
        f, a, b, v = S(c[1]), S(c[2]), S(c[3]), S(c[4])
        # exacto: partir en los ceros de f dentro de (a, b) y sumar |∫ tramo|
        ceros = sorted(set(r for r in sp.solveset(f, x, sp.Interval.open(a, b)) if r.is_real), key=lambda r: float(r))
        cortes = [a] + ceros + [b]
        tot = sum(Abs(sp.integrate(f, (x, cortes[i], cortes[i + 1]))) for i in range(len(cortes) - 1))
        return zero(tot - v)
    if k == 'bd':
        f, a, b, lo, hi = S(c[1]), float(sp.N(S(c[2]))), float(sp.N(S(c[3]))), S(c[4]), S(c[5])
        fl = sp.lambdify(x, f, 'math')
        n = 4000
        vals = [fl(a + (b - a) * i / n) for i in range(n + 1)]
        m, M = min(vals), max(vals)
        w = b - a
        val = float(sp.N(sp.Integral(f, (x, a, b)).evalf(20)))
        return (abs(m * w - float(sp.N(lo))) < 1e-6 and abs(M * w - float(sp.N(hi))) < 1e-6
                and m * w - 1e-12 <= val <= M * w + 1e-12)
    raise ValueError('chk desconocido ' + k)


BRACES = [(re.compile(r'_\{([^{}]*)\}\^\{([^{}]*)\}'), r'<sub>\1</sub><sup>\2</sup>'),
          (re.compile(r'\^\{([^{}]*)\}'), r'<sup>\1</sup>'),
          (re.compile(r'_\{([^{}]*)\}'), r'<sub>\1</sub>')]


def fmt(s):
    if not isinstance(s, str):
        return s
    for rx, rp in BRACES:
        s = rx.sub(rp, s)
    if '$' in s or '\\frac' in s:
        raise ValueError('LaTeX prohibido: ' + s)
    return s


def deep_fmt(o):
    if isinstance(o, str):
        return fmt(o)
    if isinstance(o, list):
        return [deep_fmt(v) for v in o]
    if isinstance(o, tuple):
        return [deep_fmt(v) for v in o]
    if isinstance(o, dict):
        return {k: (v if k == 'chk' else deep_fmt(v)) for k, v in o.items()}
    return o


def main():
    html_path = os.path.join(ROOT, 'index.html')
    html = open(html_path, encoding='utf-8').read()
    # --- KCs reales del pool (data-driven)
    m = re.search(r'^window\.DATOSV2=(.*?);?\s*$', html, re.M)
    pool = json.loads(m.group(1).rstrip(';'))['pool']
    kcs_pool = sorted({k for p in pool for k in p['kcs']})
    kcs_lec = [l['kc'] for l in EL.L]
    falt = set(kcs_pool) - set(kcs_lec)
    sobr = set(kcs_lec) - set(kcs_pool)
    assert not falt, f'KC sin lección: {falt}'
    assert not sobr, f'lección sin KC en el pool: {sobr}'
    assert len(kcs_lec) == len(set(kcs_lec)), 'lección duplicada'
    # --- verificación sympy
    n_ok = n_ex = 0
    fails = []
    for l in EL.L:
        assert 3 <= len(l['ejemplos']), l['kc'] + ': menos de 3 ejemplos'
        for e in l['ejemplos']:
            n_ex += 1
            for c in (e.get('chk') or []):
                try:
                    ok = check(c)
                except Exception as ex:  # noqa
                    ok = False
                    c = tuple(c) + (repr(ex),)
                if ok:
                    n_ok += 1
                else:
                    fails.append((l['kc'], e['tit'], c))
    sin_chk = [(l['kc'], e['tit']) for l in EL.L for e in l['ejemplos'] if not e.get('chk')]
    print(f'lecciones={len(EL.L)} ejemplos={n_ex} comprobaciones_ok={n_ok} fallas={len(fails)}')
    print('ejemplos conceptuales sin chk (sin cálculo que verificar):', sin_chk)
    for f in fails:
        print('  ✗', f)
    if fails:
        sys.exit(1)
    if '--check-only' in sys.argv:
        return
    # --- datos para el cliente
    conteo = {}
    for p in pool:
        for k in p['kcs']:
            conteo[k] = conteo.get(k, 0) + 1
    data = {'temas': {str(k): v for k, v in EL.TEMAS.items()}, 'lecciones': []}
    for l in EL.L:
        d = deep_fmt({k: v for k, v in l.items()})
        for e in d['ejemplos']:
            e['ok'] = bool(e.pop('chk', None))
        d['n_items'] = conteo.get(l['kc'], 0)
        data['lecciones'].append(d)
    js_data = 'window.ESCUELA=' + json.dumps(data, ensure_ascii=False).replace('</', '<\\/') + ';'
    css = open(os.path.join(HERE, 'escuela.css'), encoding='utf-8').read()
    js = open(os.path.join(HERE, 'escuela.js'), encoding='utf-8').read()
    sec = open(os.path.join(HERE, 'escuela_section.html'), encoding='utf-8').read()
    bloque = ('<!-- ESCUELA:BEGIN (generado por tools/escuela_build.py — no editar a mano) -->\n'
              '<style>\n' + css + '\n</style>\n' + '<script>\n' + js_data + '\n' + js + '\n</script>\n'
              '<!-- ESCUELA:END -->\n')
    html = re.sub(r'<!-- ESCUELA:BEGIN.*?<!-- ESCUELA:END -->\n', '', html, flags=re.S)
    html = html.replace('</body>', bloque + '</body>', 1)
    # sección (dentro de .wrap, justo antes de cerrarlo)
    html = re.sub(r'<!-- ESCUELA-SEC:BEGIN -->.*?<!-- ESCUELA-SEC:END -->\n', '', html, flags=re.S)
    assert html.count('</div>\n<footer>') == 1
    html = html.replace('</div>\n<footer>', '<!-- ESCUELA-SEC:BEGIN -->\n' + sec + '<!-- ESCUELA-SEC:END -->\n</div>\n<footer>', 1)
    # enganches de navegación (una sola vez; idempotente)
    once = [
        ('<button data-p="pizarra" class="on">⚓ Pizarra</button>',
         '<button data-p="pizarra" class="on">⚓ Pizarra</button>\n  <button data-p="escuela" id="tabEscuela">🎓 Escuela</button>', 'id="tabEscuela"'),
        ('<label class="c10toggle small"><input type="checkbox" onchange="c10SetMostrar(this.checked)"> 👁️ Mostrar respuestas siempre <span class="mut">(Biblioteca y taller)</span></label>',
         '<div class="esc-pizcta"><button class="btn sec" data-go="escuela" onclick="go(\'escuela\')">🎓 ESCUELA <span class="small">¿no lo entiendes aún? apréndelo desde cero</span></button></div>\n    '
         '<label class="c10toggle small"><input type="checkbox" onchange="c10SetMostrar(this.checked)"> 👁️ Mostrar respuestas siempre <span class="mut">(Biblioteca y taller)</span></label>', 'class="esc-pizcta"'),
        ('<button class="biblio-card" data-go="t1">',
         '<button class="biblio-card" data-go="escuela"><span class="bi">🎓</span><b>Escuela (lecciones)</b><span class="small mut">Teoría desde cero + ejemplos resueltos paso a paso</span></button>\n    <button class="biblio-card" data-go="t1">', 'data-go="escuela"><span class="bi">'),
        ('<section class="pg" id="pg-t5">',
         '<section class="pg" id="pg-t5">\n  <button class="esc-link" onclick="escAbrir(\'K17\')">🎓 ¿Primera vez con la cadena? <b>Lección completa en la Escuela</b>: intuición, método y las 10 variantes resueltas paso a paso →</button>', 'escAbrir(\'K17\')">🎓 ¿Primera'),
        ('<section class="pg" id="pg-t6">',
         '<section class="pg" id="pg-t6">\n  <button class="esc-link" onclick="escAbrir(\'K19\')">🎓 <b>Lección de máx/mín</b> (P2 resuelta en 9 pasos) y <span onclick="event.stopPropagation();escAbrir(\'K20\')" style="text-decoration:underline">gráfico de f′ + integrar (P3)</span> en la Escuela →</button>', 'escAbrir(\'K19\')">🎓'),
    ]
    for old, new, marca in once:
        if marca not in html:
            assert html.count(old) == 1, old[:60]
            html = html.replace(old, new, 1)
    # versión visible
    html = html.replace('· USACH · v11 · integrales + derivadas (pauta Control 2) · 🎯 refuerzo acotación + cadena</footer>',
                        '· USACH · v12 · integrales + derivadas (pauta Control 2) · 🎯 refuerzo acotación + cadena · 🎓 Modo Escuela: 20 lecciones, 90 ejemplos resueltos</footer>')
    html = html.replace('tu arma hasta el miércoles 09-12</small>', 'tu arma hasta el miércoles 09-12 · v12 🎓</small>') if '09-12 · v12' not in html else html
    open(html_path, 'w', encoding='utf-8').write(html)
    print('inyectado en', html_path, len(html), 'bytes')


if __name__ == '__main__':
    main()
