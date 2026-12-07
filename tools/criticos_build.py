# -*- coding: utf-8 -*-
"""v13 · Lecciones CÓMO de la Escuela: criterios de máx/mín (1.ª y 2.ª derivada) y lectura
gráfica de t′ (pauta Control 2 · P2 y P3, prof. Añazco).

Uso:  python3 tools/criticos_build.py [--check-only]
- Cada número, derivada, primitiva, cero, signo de tabla, respuesta de práctica (chkN) y
  respuesta correcta de quiz se comprueba con sympy ANTES de inyectar. Si algo falla, aborta.
- Las tablas de signos se GENERAN evaluando con sympy en un valor de prueba por intervalo.
- Inyecta 3 secciones (pg-cm1, pg-cm2, pg-cm3) entre CRITICOS-SEC:BEGIN/END y el CSS/JS entre
  CRITICOS:BEGIN/END (idempotente). No toca ningún otro bloque.
"""
import json, os, re, sys
import sympy as sp

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
x = sp.symbols('x', real=True)
NS = {'x': x, 'E': sp.E, 'exp': sp.exp, 'sqrt': sp.sqrt}
CHECKS = []


def P(s):
    return sp.sympify(s, locals=NS)


def ck(desc, cond):
    CHECKS.append((desc, bool(cond)))


def eq(a, b):
    return sp.simplify(P(a) - P(b)) == 0 if isinstance(a, str) or isinstance(b, str) else sp.simplify(a - b) == 0


def ck_deriv(f, d, desc=''):
    ck(f"d/dx[{f}] = {d} {desc}", sp.simplify(sp.diff(P(f), x) - P(d)) == 0)


def ck_eq(a, b, desc=''):
    ck(f"{a} == {b} {desc}", sp.simplify(sp.expand(P(a) - P(b))) == 0)


def ck_val(f, x0, v, desc=''):
    ck(f"{f} en x={x0} vale {v} {desc}", sp.simplify(P(f).subs(x, P(str(x0))) - P(str(v))) == 0)


def ck_crit(fp, crit, desc=''):
    sol = sorted(sp.solve(sp.Eq(P(fp), 0), x), key=lambda r: float(r))
    ck(f"ceros de {fp} = {crit} {desc} (sympy: {sol})", [sp.nsimplify(s) for s in sol] == [P(str(c)) for c in crit])


def U(v):
    """número sympy → texto Unicode (− y fracción a/b)"""
    s = str(sp.nsimplify(v))
    return s.replace('-', '−')


# ------------------------------------------------------------------ tablas de signos
def test_points(cortes):
    cs = [P(str(c)) for c in cortes]
    tp = [cs[0] - 1]
    for a, b in zip(cs, cs[1:]):
        ent = [k for k in range(int(sp.floor(a)) + 1, int(sp.ceiling(b))) if a < k < b]
        if ent:
            tp.append(sp.Integer(0) if 0 in ent else sp.Integer(ent[len(ent) // 2]))
        else:
            tp.append((a + b) / 2)
    tp.append(cs[-1] + 1)
    return tp


def tabla(cortes, filas, deriv, fname='f', excl=(), mostrar_valor=True, ext=True, desc=''):
    """filas: [(etiqueta_html, expr_str)] factores; deriv: (etiqueta_html, expr_str) la derivada.
    Devuelve (html, signos_de_la_derivada). Todo evaluado con sympy."""
    cs = [P(str(c)) for c in cortes]
    tps = test_points(cortes)
    pts = ['−∞'] + [U(c) for c in cs] + ['+∞']
    ints = [f']{pts[i]}, {pts[i + 1]}[' for i in range(len(pts) - 1)]
    h = '<div class="cm-tbl-wrap"><table class="tsig"><tr><th></th>' + ''.join(f'<th>{s}</th>' for s in ints) + '</tr>'
    h += '<tr><td class="lab prueba">valor de prueba x</td>' + ''.join(f'<td class="prueba">{U(t)}</td>' for t in tps) + '</tr>'

    def sg(e, t):
        v = P(e).subs(x, t)
        v = sp.nsimplify(v)
        return 1 if v > 0 else (-1 if v < 0 else 0)
    for lab, e in filas:
        h += f'<tr><td class="lab">{lab}</td>' + ''.join(
            f'<td class="{"pos" if sg(e, t) > 0 else "neg"}">{"+" if sg(e, t) > 0 else "−"}</td>' for t in tps) + '</tr>'
    dl, de = deriv
    sig = [sg(de, t) for t in tps]
    # producto de signos de los factores == signo de la derivada (consistencia de la tabla)
    if filas:
        for i, t in enumerate(tps):
            prod = 1
            for _, e in filas:
                prod *= sg(e, t)
            ck(f"tabla {desc}: producto de signos = signo de la derivada en x={t}", prod == sig[i])
    cel = []
    for s, t in zip(sig, tps):
        val = sp.nsimplify(P(de).subs(x, t))
        vs = f' <span class="small">({U(val)})</span>' if mostrar_valor and val.is_Rational else ''
        cel.append(f'<td class="{"pos" if s > 0 else "neg"}">{"+" if s > 0 else "−"}{vs}</td>')
    h += f'<tr><td class="lab">{dl}</td>' + ''.join(cel) + '</tr>'
    h += f'<tr><td class="lab">{fname}(x)</td>' + ''.join(
        f'<td class="{"pos" if s > 0 else "neg"}">{"crece ↗" if s > 0 else "decrece ↘"}</td>' for s in sig) + '</tr>'
    h += '</table></div>'
    clas = []
    for i, c in enumerate(cs):
        a, b = sig[i], sig[i + 1]
        if c in [P(str(e)) for e in excl]:
            clas.append('fuera')
        elif a > 0 and b < 0:
            clas.append('máx')
        elif a < 0 and b > 0:
            clas.append('mín')
        else:
            clas.append('nada')
    return h, sig, clas


# ------------------------------------------------------------------ helpers HTML
def gp(i, enun, val, tol, expl, sym_val, ph='tu resultado (número)'):
    ck(f"práctica {i}: {val} ≈ {sym_val}", abs(float(sp.N(P(str(sym_val)))) - val) <= tol / 2)
    assert "'" not in expl and '"' not in expl, expl
    return (f'<div class="quiz-q"><span class="fm">{enun}</span> <input class="ginput" id="{i}" placeholder="{ph}"> '
            f'<button class="btn sec" onclick="chkN(\'{i}\',{val},{tol},\'{expl}\')">Verificar</button><div class="fb" id="fb-{i}"></div></div>')


def quiz(n, enun, opts, right, exp, ok=True):
    """ok: resultado de la comprobación sympy de la opción correcta"""
    ck(f"quiz {n}: opción correcta verificada", ok)
    assert '"' not in exp
    b = ''
    for j, o in enumerate(opts):
        if j == right:
            b += f'\n      <button class="opt" data-right="1" data-exp="{exp}" onclick="opt(this,6)">{o}</button>'
        else:
            b += f'\n      <button class="opt" onclick="opt(this,6)">{o}</button>'
    return f'<div class="quiz-q">{n}. {enun}{b}\n      <div class="fb"></div></div>'


def paso(txt, why=''):
    return f'<li>{txt}' + (f'<span class="cm-why">💬 {why}</span>' if why else '') + '</li>'


def top(n, pep):
    return (f'<div class="cm-top"><button class="btn sec" onclick="cmEscuela()">← Escuela</button>'
            f'<span class="cm-chip">🎓 Lección CÓMO {n} de 3</span><span class="cm-chip pep">⭐ pauta Control 2 · {pep}</span></div>')


def nav(n):
    prev = {1: None, 2: 'cm1', 3: 'cm2'}[n]
    nxt = {1: 'cm2', 2: 'cm3', 3: None}[n]
    nomb = {'cm1': '1.ª derivada', 'cm2': '2.ª derivada', 'cm3': 'gráfico de t′'}
    h = '<div class="card esc-cta"><div class="cm-nav">'
    if prev:
        h += f'<button class="btn sec" onclick="cmAbrir(\'{prev}\')">← {nomb[prev]}</button>'
    h += f'<button class="btn sec" id="cmLeida{n}" onclick="cmMarcar(\'cm{n}\',this)">✓ Marcar como leída</button>'
    h += '<button class="btn sec" onclick="cmEscuela()">🎓 Índice de la Escuela</button>'
    if nxt:
        h += f'<button class="btn" onclick="cmAbrir(\'{nxt}\')">Siguiente: {nomb[nxt]} →</button>'
    else:
        h += '<button class="btn warn" onclick="escAbrir(\'K20\')">🎯 Practicar en la Escuela (K20) →</button>'
    h += '</div><p class="small mut" style="margin-top:8px">Para practicar con el motor (cuenta para tu dominio): Escuela → K19 «Máx/mín» y K20 «Gráfico de f′» → 🎯 Practicar.</p></div>'
    return h


# =================================================================== L1 · 1.ª DERIVADA
def L1():
    f = '2*x**3 - 3*x**2 - 36*x'
    fp = '6*x**2 - 6*x - 36'
    ck_deriv(f, fp, '(pauta P2)')
    ck_eq(fp, '6*(x - 3)*(x + 2)', 'factorización pauta')
    ck_eq('x**2 - x - 6', '(x - 3)*(x + 2)')
    ck_crit(fp, [-2, 3], 'pauta')
    ck_val(f, -2, 44)
    ck_val(f, 3, -81)
    ck('2(−8) − 3(4) − 36(−2) = 44', 2 * (-8) - 3 * 4 - 36 * (-2) == 44)
    ck('2(27) − 3(9) − 36(3) = −81', 2 * 27 - 3 * 9 - 36 * 3 == -81)
    tb, sig, cl = tabla([-2, 3], [('(x + 2)', 'x + 2'), ('(x − 3)', 'x - 3')], ('f′(x) = 6(x − 3)(x + 2)', fp), desc='pauta P2')
    ck('pauta P2: signos + − +', sig == [1, -1, 1])
    ck('pauta P2: máx en −2, mín en 3', cl == ['máx', 'mín'])

    # variantes
    v1f, v1d = 'x**3 - 12*x + 1', '3*x**2 - 12'
    ck_deriv(v1f, v1d); ck_eq(v1d, '3*(x - 2)*(x + 2)'); ck_crit(v1d, [-2, 2])
    ck_val(v1f, -2, 17); ck_val(v1f, 2, -15)
    tb1, s1, c1 = tabla([-2, 2], [('(x + 2)', 'x + 2'), ('(x − 2)', 'x - 2')], ('f′(x) = 3(x − 2)(x + 2)', v1d), desc='V1')
    ck('V1 clasificación', c1 == ['máx', 'mín'])

    v2f, v2d = '-x**3 + 3*x**2 + 9*x', '-3*x**2 + 6*x + 9'
    ck_deriv(v2f, v2d); ck_eq(v2d, '-3*(x - 3)*(x + 1)'); ck_crit(v2d, [-1, 3])
    ck_val(v2f, -1, -5); ck_val(v2f, 3, 27)
    tb2, s2, c2 = tabla([-1, 3], [('−3', '-3'), ('(x + 1)', 'x + 1'), ('(x − 3)', 'x - 3')], ('f′(x) = −3(x − 3)(x + 1)', v2d), desc='V2')
    ck('V2 clasificación (líder negativo: se invierte)', c2 == ['mín', 'máx'] and s2 == [-1, 1, -1])

    v3f, v3d = '3*x**4 - 4*x**3', '12*x**3 - 12*x**2'
    ck_deriv(v3f, v3d); ck_eq(v3d, '12*x**2*(x - 1)'); ck_crit(v3d, [0, 1])
    ck_val(v3f, 1, -1); ck_val(v3f, 0, 0)
    tb3, s3, c3 = tabla([0, 1], [('12x²', '12*x**2'), ('(x − 1)', 'x - 1')], ('f′(x) = 12x²(x − 1)', v3d), desc='V3')
    ck('V3: x=0 NO es extremo, x=1 mínimo', c3 == ['nada', 'mín'] and s3 == [-1, -1, 1])

    v4f, v4d = 'x + 4/x', '1 - 4/x**2'
    ck_deriv(v4f, v4d); ck_eq(v4d, '(x - 2)*(x + 2)/x**2'); ck_crit(v4d, [-2, 2])
    ck_val(v4f, -2, -4); ck_val(v4f, 2, 4)
    tb4, s4, c4 = tabla([-2, 0, 2], [('(x + 2)', 'x + 2'), ('(x − 2)', 'x - 2'), ('x² (denominador)', 'x**2')],
                        ('f′(x) = (x − 2)(x + 2)/x²', v4d), excl=[0], desc='V4')
    ck('V4: máx en −2, 0 fuera del dominio, mín en 2', c4 == ['máx', 'fuera', 'mín'])

    # práctica
    p5f, p5d = 'x**3 - 6*x**2 + 9*x + 2', '3*x**2 - 12*x + 9'
    ck_deriv(p5f, p5d); ck_eq(p5d, '3*(x - 1)*(x - 3)'); ck_crit(p5d, [1, 3]); ck_val(p5f, 1, 6); ck_val(p5f, 3, 2)
    _, _, c5 = tabla([1, 3], [('(x − 1)', 'x - 1'), ('(x − 3)', 'x - 3')], ('f′', p5d), desc='práctica p5')
    ck('práctica p5: máx en 1', c5 == ['máx', 'mín'])
    # quiz: f = 2x³ − 3x² − 36x en ]−2, 3[ decrece (f′(0) = −36)
    q4ok = P(fp).subs(x, 0) == -36
    q3ok = sp.diff(P('(x - 1)**3'), x).equals(P('3*(x - 1)**2'))

    return f'''<section class="pg" id="pg-cm1">
  {top(1, 'P2')}
  <div class="story"><span class="emoji">📈</span> <b>La vigía de la marea.</b> f′ es el sensor: si marca <b>+</b> la marea sube, si marca <b>−</b> baja. Una <b>cumbre</b> (máximo) está justo donde el sensor pasa de + a −; un <b>valle</b> (mínimo), donde pasa de − a +. El criterio de la 1.ª derivada consiste en leer ese sensor <b>a ambos lados</b> de cada punto donde marca cero. Es el <b>Problema 2</b> de la pauta del Control 2.</div>
  <div class="card">
    <h2>🧭 CÓMO ENCONTRAR MÁX/MÍN: criterio de la primera derivada</h2>
    <ol class="pasos">
      <li><b>Dominio de f.</b> Polinomio ⇒ ℝ. Si hay denominador, raíz de índice par o logaritmo, sácalo: esos puntos NO pueden ser extremos, pero <b>sí van a la tabla</b> como cortes.</li>
      <li><b>Deriva: f′(x)</b>, término a término, y <b>factoriza</b> (saca factor común; trinomio = dos números que multiplican c y suman b).</li>
      <li><b>Resuelve f′(x) = 0</b> ⇒ <b>puntos críticos</b> (candidatos). Si f′ no existe en un punto del dominio, también es crítico.</li>
      <li><b>Tabla de signos de f′</b>: los críticos (y los puntos fuera del dominio) parten la recta en intervalos; en cada uno elige un <b>valor de prueba</b> y mira el signo de cada factor ⇒ signo de f′ ⇒ f crece (+) o decrece (−).</li>
      <li><b>Clasifica por el CAMBIO de signo</b> al cruzar cada crítico: <b>+ → −</b> ⇒ máximo local; <b>− → +</b> ⇒ mínimo local; <b>sin cambio</b> ⇒ NO hay extremo.</li>
      <li><b>Evalúa f</b> en cada extremo (en la f ORIGINAL, no en f′) y entrégalo como punto (c, f(c)).</li>
    </ol>
  </div>
  <div class="card">
    <h2>📐 Teoría compacta</h2>
    <div class="f fm">f′(x) &gt; 0 en un intervalo ⇒ f es creciente ahí &nbsp;·&nbsp; f′(x) &lt; 0 ⇒ f es decreciente</div>
    <div class="f fm">c es punto crítico ⇔ c ∈ Dom(f) y [ f′(c) = 0 ∨ f′(c) no existe ]</div>
    <div class="f fm">Criterio 1.ª derivada: f′ pasa de + a − en c ⇒ máximo local f(c) &nbsp;·&nbsp; de − a + ⇒ mínimo local f(c)</div>
    <div class="f fm">f′(c) = 0 NO basta: f(x) = x³ tiene f′(0) = 0 y no tiene extremo (f′ = 3x² ≥ 0 a ambos lados)</div>
    <p class="small mut">¿Por qué funciona? Si f sube hasta c y después baja, f(c) es más alto que todo lo que tiene cerca: es una cumbre. La tabla de signos es solo la forma ordenada de ver si sube o baja.</p>
  </div>
  <div class="card">
    <h2>🧮 Ejemplo maestro (REAL, Control 2 · P2): <span class="fm">f(x) = 2x³ − 3x² − 36x</span></h2>
    <ol class="pasos">
      {paso('<b>(1) Dominio:</b> f es polinómica: no tiene denominadores, raíces de índice par ni logaritmos ⇒ <b class="fm">Dom(f) = ℝ</b>.', 'no hay puntos prohibidos, así que en la tabla solo entran los críticos.')}
      {paso('<b>(2) Derivada y factorizar:</b> <span class="fm">f′(x) = 6x² − 6x − 36 = 6(x² − x − 6) = 6(x − 3)(x + 2)</span>.', '(2x³)′ = 6x², (−3x²)′ = −6x, (−36x)′ = −36 (potencia término a término); luego factor común 6 y dos números que multiplican −6 y suman −1: −3 y +2.')}
      {paso('<b>(3) Puntos críticos:</b> <span class="fm">f′(x) = 0 ⇔ 6(x − 3)(x + 2) = 0 ⇔ x = −2 ∨ x = 3</span>.', 'un producto es cero solo si algún factor es cero. Ordénalos: −2 &lt; 3.')}
      {paso('<b>(4) Tabla de signos</b> en ]−∞, −2[, ]−2, 3[ y ]3, +∞[ (entre paréntesis, el valor de f′ en el valor de prueba):', 'el 6 es siempre positivo y no cambia ningún signo.')}
    </ol>
    {tb}
    <ol class="pasos" start="5">
      {paso('<b>(5) Clasificar:</b> en <b>x = −2</b> f′ pasa de <b>+ a −</b> (crece y luego decrece) ⇒ <b>máximo local</b>. En <b>x = 3</b> pasa de <b>− a +</b> ⇒ <b>mínimo local</b>.')}
      {paso('<b>(6) Evaluar en f:</b> <span class="fm">f(−2) = 2(−8) − 3(4) − 36(−2) = −16 − 12 + 72 = 44</span>; <span class="fm">f(3) = 2(27) − 3(9) − 36(3) = 54 − 27 − 108 = −81</span>.', 'en f, NO en f′ (f′ vale 0 en ambos).')}
    </ol>
    <div class="cm-modelo"><b class="t">✍️ Así se escribe en la prueba</b>Dom(f) = ℝ. f′(x) = 6(x − 3)(x + 2) = 0 ⇔ x = −2 ∨ x = 3. Por la tabla, f crece en ]−∞, −2[ ∪ ]3, +∞[ y decrece en ]−2, 3[. Por el criterio de la 1.ª derivada, f tiene un <b>máximo local en (−2, 44)</b> y un <b>mínimo local en (3, −81)</b>. <span class="esc-sympy">✔ verificado sympy</span></div>
  </div>
  <div class="card">
    <h2>🧪 Variantes resueltas (intenta ANTES de destapar)</h2>
    <details><summary>Variante 1 · <span class="fm">f(x) = x³ − 12x + 1</span> — el gemelo</summary><div class="inner">
      <ol class="pasos">
        {paso('Dom(f) = ℝ (polinomio).')}
        {paso('<span class="fm">f′(x) = 3x² − 12 = 3(x² − 4) = 3(x − 2)(x + 2)</span>.', 'diferencia de cuadrados.')}
        {paso('Críticos: <span class="fm">x = −2 ∨ x = 2</span>.')}
        {paso('Tabla:')}
      </ol>{tb1}
      <ol class="pasos" start="5">
        {paso('x = −2: + → − ⇒ <b>máximo local</b>; x = 2: − → + ⇒ <b>mínimo local</b>.')}
        {paso('<span class="fm">f(−2) = −8 + 24 + 1 = 17</span>; <span class="fm">f(2) = 8 − 24 + 1 = −15</span>. <b class="k">Máx (−2, 17) · Mín (2, −15)</b> <span class="esc-sympy">✔ sympy</span>')}
      </ol></div></details>
    <details><summary>Variante 2 · <span class="fm">f(x) = −x³ + 3x² + 9x</span> — coeficiente líder NEGATIVO</summary><div class="inner">
      <ol class="pasos">
        {paso('Dom(f) = ℝ.')}
        {paso('<span class="fm">f′(x) = −3x² + 6x + 9 = −3(x² − 2x − 3) = −3(x − 3)(x + 1)</span>.', 'saca el −3 completo: así el trinomio queda con x² positivo y es fácil factorizar.')}
        {paso('Críticos: <span class="fm">x = −1 ∨ x = 3</span>.')}
        {paso('Tabla — el factor <b>−3</b> es una fila más, ¡siempre negativa! Ella da vuelta todos los signos:')}
      </ol>{tb2}
      <ol class="pasos" start="5">
        {paso('x = −1: − → + ⇒ <b>mínimo local</b>; x = 3: + → − ⇒ <b>máximo local</b>.', 'al revés que en la pauta: por eso hay que HACER la tabla y no memorizar «el primero es máximo».')}
        {paso('<span class="fm">f(−1) = 1 + 3 − 9 = −5</span>; <span class="fm">f(3) = −27 + 27 + 27 = 27</span>. <b class="k">Mín (−1, −5) · Máx (3, 27)</b> <span class="esc-sympy">✔ sympy</span>')}
      </ol></div></details>
    <details><summary>Variante 3 · <span class="fm">f(x) = 3x⁴ − 4x³</span> — un crítico que NO es extremo</summary><div class="inner">
      <ol class="pasos">
        {paso('Dom(f) = ℝ.')}
        {paso('<span class="fm">f′(x) = 12x³ − 12x² = 12x²(x − 1)</span>.', 'factor común 12x².')}
        {paso('Críticos: <span class="fm">12x² = 0 ⇒ x = 0</span>; <span class="fm">x − 1 = 0 ⇒ x = 1</span>.')}
        {paso('Tabla — <b>12x² nunca es negativo</b>: no cambia de signo en x = 0:')}
      </ol>{tb3}
      <ol class="pasos" start="5">
        {paso('x = 0: − → − ⇒ <b>sin cambio de signo ⇒ NO hay extremo</b> (f sigue bajando; tiene tangente horizontal pero «pasa de largo»).', 'esta es la trampa: f′(0) = 0 no garantiza nada. Un factor al CUADRADO no cambia de signo.')}
        {paso('x = 1: − → + ⇒ <b>mínimo local</b>, <span class="fm">f(1) = 3 − 4 = −1</span>. <b class="k">Único extremo: mín (1, −1)</b> <span class="esc-sympy">✔ sympy</span>')}
      </ol></div></details>
    <details><summary>Variante 4 · <span class="fm">f(x) = x + 4/x</span> — cuando el dominio importa</summary><div class="inner">
      <ol class="pasos">
        {paso('<b>Dominio:</b> hay denominador x ⇒ <span class="fm">Dom(f) = ℝ ∖ {0}</span>.', 'este es el paso que la gente se salta: aquí sí importa.')}
        {paso('<span class="fm">f′(x) = 1 − 4/x² = (x² − 4)/x² = (x − 2)(x + 2)/x²</span>.')}
        {paso('Críticos: <span class="fm">x = −2 ∨ x = 2</span>. En x = 0, f′ no existe, pero <b>0 ∉ Dom(f)</b> ⇒ no es crítico; igual entra a la tabla como corte.')}
        {paso('Tabla:')}
      </ol>{tb4}
      <ol class="pasos" start="5">
        {paso('x = −2: + → − ⇒ <b>máximo local</b>, <span class="fm">f(−2) = −2 − 2 = −4</span>. x = 2: − → + ⇒ <b>mínimo local</b>, <span class="fm">f(2) = 2 + 2 = 4</span>. En x = 0 no hay nada (f no existe).')}
        {paso('<b class="k">Máx (−2, −4) · Mín (2, 4)</b> <span class="esc-sympy">✔ sympy</span> — curiosidad: el máximo local (−4) es MENOR que el mínimo local (4). «Local» significa «comparado con sus vecinos», no con toda la función.')}
      </ol></div></details>
  </div>
  <div class="card">
    <h2>⚠️ Errores que cuestan puntos</h2>
    <ul class="pasos">
      <li><b>M15 · Criterio invertido:</b> + → − es MÁXIMO (sube y baja). Con líder negativo todo se invierte (Variante 2).</li>
      <li><b>Evaluar en f′:</b> el valor del extremo es f(c), no f′(c) (que siempre es 0).</li>
      <li><b>«f′(c) = 0 ⇒ extremo»:</b> falso. Hay que ver el CAMBIO de signo (Variante 3).</li>
      <li><b>Olvidar el dominio:</b> un punto fuera del dominio no es extremo, pero sí parte la tabla (Variante 4).</li>
    </ul>
  </div>
  <div class="card">
    <h2>✍️ Práctica guiada</h2>
    <p class="small mut">Sigue los 6 pasos en papel y escribe solo el número pedido. Si fallas, el feedback te dice dónde estaba la clave.</p>
    {gp('gp6a1', 'f(x) = x³ − 12x + 1. ¿En qué x está el MÁXIMO local?', -2, 0.01, 'f′ = 3(x − 2)(x + 2): + | − | + ⇒ + → − en x = −2', -2)}
    {gp('gp6a2', 'f(x) = x³ − 12x + 1. VALOR del mínimo local =', -15, 0.01, 'mínimo en x = 2: f(2) = 8 − 24 + 1 = −15 (evalúa en f, no en f′)', v1f.replace('x', '(2)'))}
    {gp('gp6a3', 'f(x) = −x³ + 3x² + 9x. VALOR del máximo local =', 27, 0.01, 'f′ = −3(x − 3)(x + 1): − | + | − ⇒ máximo en x = 3; f(3) = −27 + 27 + 27 = 27', v2f.replace('x', '(3)'))}
    {gp('gp6a4', 'f(x) = x³ − 6x² + 9x + 2. VALOR del máximo local =', 6, 0.01, 'f′ = 3(x − 1)(x − 3): + | − | + ⇒ máximo en x = 1; f(1) = 1 − 6 + 9 + 2 = 6', p5f.replace('x', '(1)'))}
    {gp('gp6a5', 'f(x) = 3x⁴ − 4x³. ¿Cuántos extremos locales tiene?', 1, 0.01, 'f′ = 12x²(x − 1): − | − | + ⇒ x = 0 no cambia de signo; solo el mínimo en x = 1', 1)}
  </div>
  <div class="card">
    <h2>🎯 Quiz de la vigía</h2>
    {quiz(1, 'El PRIMER paso del método es…', ['derivar', 'el dominio de f', 'igualar f a cero', 'evaluar f(0)'], 1, 'Paso 1: dominio. Los puntos fuera del dominio no pueden ser extremos y además parten la tabla de signos.')}
    {quiz(2, 'Si f′ pasa de − a + al cruzar x = c, en c hay…', ['un máximo local', 'un mínimo local', 'un punto de inflexión seguro', 'nada'], 1, 'Baja y después sube: es un valle ⇒ mínimo local (como x = 3 en la pauta P2).')}
    {quiz(3, 'f(x) = (x − 1)³, con f′(x) = 3(x − 1)². En x = 1…', ['hay un máximo', 'hay un mínimo', 'no hay extremo: f′ no cambia de signo', 'f no es derivable'], 2, 'f′ = 3(x − 1)² ≥ 0 a ambos lados: + → +. Punto crítico sin extremo.', q3ok)}
    {quiz(4, 'Pauta P2, f(x) = 2x³ − 3x² − 36x: en ]−2, 3[ la función…', ['crece', 'decrece', 'es constante', 'tiene un máximo'], 1, 'Valor de prueba x = 0: f′(0) = −36 &lt; 0 ⇒ f decrece en ]−2, 3[.', q4ok)}
    {quiz(5, 'Para f(x) = x + 4/x, ¿qué pasa en x = 0?', ['es un máximo local', 'es un mínimo local', 'no es crítico (0 ∉ Dom), pero parte la tabla', 'es un punto crítico'], 2, '0 no está en el dominio: no puede ser extremo; igual se usa como corte de los intervalos de la tabla.')}
    {quiz(6, 'En la pauta P2, el mínimo local se informa como…', ['x = 3', 'f′(3) = 0', 'el punto (3, −81)', '−81 en x = −2'], 2, 'El extremo es el punto (c, f(c)) = (3, −81): ubicación Y valor.', bool(P(f).subs(x, 3) == -81))}
  </div>
  {nav(1)}
</section>
'''


# =================================================================== L2 · 2.ª DERIVADA
def L2():
    f = '2*x**3 - 3*x**2 - 36*x'
    fpp = '12*x - 6'
    ck_deriv('6*x**2 - 6*x - 36', fpp, '(f″ pauta)')
    ck_val(fpp, -2, -30); ck_val(fpp, 3, 30)
    # V1
    ck_deriv('3*x**2 - 12', '6*x'); ck_val('6*x', -2, -12); ck_val('6*x', 2, 12)
    # V2
    v2f = 'x**4 - 2*x**2'
    ck_deriv(v2f, '4*x**3 - 4*x'); ck_eq('4*x**3 - 4*x', '4*x*(x - 1)*(x + 1)'); ck_crit('4*x**3 - 4*x', [-1, 0, 1])
    ck_deriv('4*x**3 - 4*x', '12*x**2 - 4')
    ck_val('12*x**2 - 4', -1, 8); ck_val('12*x**2 - 4', 0, -4); ck_val('12*x**2 - 4', 1, 8)
    ck_val(v2f, -1, -1); ck_val(v2f, 0, 0); ck_val(v2f, 1, -1)
    # V3: f″(0) = 0 en x⁴, −x⁴, x³
    for g, kind in [('x**4', 'mín'), ('-x**4', 'máx'), ('x**3', 'nada')]:
        d1, d2 = sp.diff(P(g), x), sp.diff(P(g), x, 2)
        ck(f"{g}: f′(0)=0 y f″(0)=0", d1.subs(x, 0) == 0 and d2.subs(x, 0) == 0)
        a, b = d1.subs(x, sp.Rational(-1, 2)), d1.subs(x, sp.Rational(1, 2))
        real = 'mín' if (a < 0 < b) else 'máx' if (a > 0 > b) else 'nada'
        ck(f"{g}: por 1.ª derivada es {kind}", real == kind)
    # V4: x·e^(−x)
    v4f = 'x*exp(-x)'
    ck_deriv(v4f, '(1 - x)*exp(-x)'); ck_crit('(1 - x)*exp(-x)', [1])
    ck_deriv('(1 - x)*exp(-x)', '(x - 2)*exp(-x)')
    ck_val('(x - 2)*exp(-x)', 1, '-exp(-1)'); ck_val(v4f, 1, 'exp(-1)')
    # V5: x + 4/x con 2.ª derivada
    ck_deriv('1 - 4/x**2', '8/x**3'); ck_val('8/x**3', -2, -1); ck_val('8/x**3', 2, 1)
    # práctica
    ck_deriv('x**3 - 3*x', '3*x**2 - 3'); ck_deriv('3*x**2 - 3', '6*x'); ck_val('6*x', -1, -6)
    ck_crit('3*x**2 - 3', [-1, 1])

    concav = ('<svg viewBox="0 0 420 130" class="gfp" style="max-width:420px" role="img" aria-label="Curva ∪ con mínimo (f″ &gt; 0) y curva ∩ con máximo (f″ &lt; 0)">'
              '<path d="M20 30 Q105 170 190 30" fill="none" stroke="#34d399" stroke-width="3"/><line x1="70" y1="100" x2="140" y2="100" stroke="#fbbf24" stroke-width="2"/><circle cx="105" cy="100" r="5" fill="#34d399"/>'
              '<text x="105" y="122" fill="#34d399" font-size="13" font-weight="700" text-anchor="middle">f″ &gt; 0 · ∪ · MÍNIMO</text>'
              '<path d="M230 110 Q315 -30 400 110" fill="none" stroke="#f472b6" stroke-width="3"/><line x1="280" y1="40" x2="350" y2="40" stroke="#fbbf24" stroke-width="2"/><circle cx="315" cy="40" r="5" fill="#f472b6"/>'
              '<text x="315" y="22" fill="#f472b6" font-size="13" font-weight="700" text-anchor="middle">f″ &lt; 0 · ∩ · MÁXIMO</text></svg>')

    return f'''<section class="pg" id="pg-cm2">
  {top(2, 'P2')}
  <div class="story"><span class="emoji">⚡</span> <b>El atajo del vigía.</b> En vez de leer el sensor a ambos lados de cada crítico (tabla de signos), miras la <b>forma</b> de la curva justo ahí: si en c la curva es una <b>copa ∪</b>, estás en el fondo de un valle (mínimo); si es una <b>tapa ∩</b>, estás en una cumbre (máximo). La 2.ª derivada mide esa forma.</div>
  <div class="card">
    <h2>🧭 CÓMO USAR el criterio de la segunda derivada</h2>
    <ol class="pasos">
      <li><b>Dominio, f′ y puntos críticos</b> (f′(c) = 0), igual que en la lección 1.</li>
      <li><b>Deriva otra vez: f″(x)</b>.</li>
      <li><b>Evalúa f″ en CADA punto crítico</b> y mira solo el signo:
        <ul><li><b>f″(c) &lt; 0</b> ⇒ curva ∩ (cóncava hacia abajo) ⇒ <b>máximo local</b>.</li>
        <li><b>f″(c) &gt; 0</b> ⇒ curva ∪ (cóncava hacia arriba) ⇒ <b>mínimo local</b>.</li>
        <li><b>f″(c) = 0</b> ⇒ <b>NO concluye</b> ⇒ vuelve al criterio de la 1.ª derivada (tabla de signos).</li></ul></li>
      <li><b>Evalúa f(c)</b> para dar el punto (c, f(c)).</li>
    </ol>
  </div>
  <div class="card">
    <h2>📐 Teoría compacta</h2>
    {concav}
    <div class="f fm">f′(c) = 0 ∧ f″(c) &lt; 0 ⇒ máximo local en c &nbsp;·&nbsp; f′(c) = 0 ∧ f″(c) &gt; 0 ⇒ mínimo local en c</div>
    <div class="f fm">f″(c) = 0 ⇒ el criterio no dice nada: puede ser mínimo (x⁴), máximo (−x⁴) o nada (x³)</div>
    <p class="small mut">¿Por qué funciona? f″ &gt; 0 significa que f′ es CRECIENTE cerca de c. Como f′(c) = 0, f′ es negativa justo antes y positiva justo después: − → +, o sea un mínimo. Es el criterio de la 1.ª derivada en versión abreviada.</p>
  </div>
  <div class="card">
    <h2>🧮 Ejemplo maestro (REAL, Control 2 · P2): <span class="fm">f(x) = 2x³ − 3x² − 36x</span></h2>
    <ol class="pasos">
      {paso('Ya sabemos (lección 1): <span class="fm">f′(x) = 6(x − 3)(x + 2)</span>, críticos <span class="fm">x = −2</span> y <span class="fm">x = 3</span>.')}
      {paso('<b>Segunda derivada:</b> <span class="fm">f″(x) = (6x² − 6x − 36)′ = 12x − 6</span>.', 'regla de la potencia otra vez: (6x²)′ = 12x, (−6x)′ = −6, (−36)′ = 0.')}
      {paso('<b>En x = −2:</b> <span class="fm">f″(−2) = 12(−2) − 6 = −24 − 6 = −30 &lt; 0</span> ⇒ ∩ ⇒ <b>máximo local</b>.')}
      {paso('<b>En x = 3:</b> <span class="fm">f″(3) = 12(3) − 6 = 36 − 6 = 30 &gt; 0</span> ⇒ ∪ ⇒ <b>mínimo local</b>.')}
      {paso('<b>Valores:</b> <span class="fm">f(−2) = 44</span>, <span class="fm">f(3) = −81</span>. <b class="k">Máx (−2, 44) · Mín (3, −81)</b> — el mismo resultado que la tabla de signos. <span class="esc-sympy">✔ verificado sympy</span>')}
    </ol>
    <div class="cm-modelo"><b class="t">✍️ En la pauta aparece como verificación</b>«iv. f″(x) = 12x − 6: f″(−2) = −30 &lt; 0 ⇒ máximo; f″(3) = 30 &gt; 0 ⇒ mínimo.» Si te piden el <b>criterio de la 1.ª derivada</b>, haz la tabla igual: la 2.ª sirve para confirmar, no para reemplazar lo que se pide.</div>
  </div>
  <div class="card">
    <h2>🧪 Variantes resueltas</h2>
    <details><summary>Variante 1 · <span class="fm">f(x) = x³ − 12x + 1</span> — atajo puro</summary><div class="inner">
      <ol class="pasos">
        {paso('<span class="fm">f′(x) = 3x² − 12 = 3(x − 2)(x + 2)</span>, críticos ±2.')}
        {paso('<span class="fm">f″(x) = 6x</span>.')}
        {paso('<span class="fm">f″(−2) = −12 &lt; 0</span> ⇒ máximo; <span class="fm">f″(2) = 12 &gt; 0</span> ⇒ mínimo.')}
        {paso('<b class="k">Máx (−2, 17) · Mín (2, −15)</b> <span class="esc-sympy">✔ sympy</span>', 'dos evaluaciones y listo: sin tabla.')}
      </ol></div></details>
    <details><summary>Variante 2 · <span class="fm">f(x) = x⁴ − 2x²</span> — tres críticos de una</summary><div class="inner">
      <ol class="pasos">
        {paso('<span class="fm">f′(x) = 4x³ − 4x = 4x(x − 1)(x + 1)</span> ⇒ críticos <span class="fm">x = −1, 0, 1</span>.')}
        {paso('<span class="fm">f″(x) = 12x² − 4</span>.')}
        {paso('<span class="fm">f″(−1) = 12 − 4 = 8 &gt; 0</span> ⇒ mín; <span class="fm">f″(0) = −4 &lt; 0</span> ⇒ máx; <span class="fm">f″(1) = 8 &gt; 0</span> ⇒ mín.')}
        {paso('<span class="fm">f(−1) = 1 − 2 = −1</span>, <span class="fm">f(0) = 0</span>, <span class="fm">f(1) = −1</span>. <b class="k">Mín (−1, −1) · Máx (0, 0) · Mín (1, −1)</b> <span class="esc-sympy">✔ sympy</span>')}
      </ol></div></details>
    <details><summary>Variante 3 · <span class="fm">x⁴, −x⁴ y x³</span> en x = 0 — cuando f″ = 0 NO concluye</summary><div class="inner">
      <ol class="pasos">
        {paso('Las tres tienen <span class="fm">f′(0) = 0</span> y <span class="fm">f″(0) = 0</span>: el atajo no dice nada.', 'f″ = 12x², −12x² y 6x: las tres valen 0 en x = 0.')}
        {paso('<b>Volver a la 1.ª derivada</b> (valores de prueba x = −½ y x = ½):')}
        {paso('<span class="fm">x⁴</span>: f′ = 4x³: − → + ⇒ <b>mínimo</b>. &nbsp; <span class="fm">−x⁴</span>: f′ = −4x³: + → − ⇒ <b>máximo</b>. &nbsp; <span class="fm">x³</span>: f′ = 3x²: + → + ⇒ <b>nada</b>.')}
        {paso('<b class="k">Conclusión: f″(c) = 0 puede ser mínimo, máximo o nada.</b> Nunca escribas «f″ = 0 ⇒ no hay extremo». <span class="esc-sympy">✔ sympy</span>')}
      </ol></div></details>
    <details><summary>Variante 4 · <span class="fm">f(x) = x·e⁻ˣ</span> — con exponencial</summary><div class="inner">
      <ol class="pasos">
        {paso('Producto: <span class="fm">f′(x) = 1·e⁻ˣ + x·(−e⁻ˣ) = (1 − x)e⁻ˣ</span>. Como e⁻ˣ &gt; 0 siempre, el crítico es <span class="fm">x = 1</span>.')}
        {paso('Producto otra vez: <span class="fm">f″(x) = −e⁻ˣ − (1 − x)e⁻ˣ = (x − 2)e⁻ˣ</span>.')}
        {paso('<span class="fm">f″(1) = (1 − 2)e⁻¹ = −1/e &lt; 0</span> ⇒ <b>máximo local</b>.')}
        {paso('<span class="fm">f(1) = 1·e⁻¹ = 1/e ≈ 0,368</span>. <b class="k">Máx (1, 1/e)</b> <span class="esc-sympy">✔ sympy</span>')}
      </ol></div></details>
    <details><summary>Variante 5 · <span class="fm">f(x) = x + 4/x</span> — la de la lección 1, ahora con f″</summary><div class="inner">
      <ol class="pasos">
        {paso('<span class="fm">f′(x) = 1 − 4/x² = 1 − 4x⁻²</span>, críticos ±2.')}
        {paso('<span class="fm">f″(x) = 8x⁻³ = 8/x³</span>.')}
        {paso('<span class="fm">f″(−2) = 8/(−8) = −1 &lt; 0</span> ⇒ máx; <span class="fm">f″(2) = 8/8 = 1 &gt; 0</span> ⇒ mín.')}
        {paso('<b class="k">Máx (−2, −4) · Mín (2, 4)</b> — igual que con la tabla. <span class="esc-sympy">✔ sympy</span>')}
      </ol></div></details>
  </div>
  <div class="card">
    <h2>⚖️ ¿Cuándo conviene cada criterio?</h2>
    <div class="cm-tbl-wrap"><table class="cm-cmp">
      <tr><th></th><th>1.ª derivada (tabla de signos)</th><th>2.ª derivada (atajo)</th></tr>
      <tr><td><b>¿Falla alguna vez?</b></td><td>✅ Nunca: siempre clasifica.</td><td>⚠️ Si f″(c) = 0 no concluye.</td></tr>
      <tr><td><b>¿Da dónde crece/decrece?</b></td><td>✅ Sí: la tabla lo entrega (la pauta lo pide).</td><td>❌ No: solo clasifica el punto.</td></tr>
      <tr><td><b>Trabajo</b></td><td>Factorizar f′ y armar la tabla.</td><td>Derivar una vez más y evaluar.</td></tr>
      <tr><td><b>Úsalo cuando…</b></td><td>te piden intervalos de crecimiento, f″ es engorrosa, o f″(c) = 0.</td><td>f″ es fácil (polinomios) y solo te piden clasificar, o como verificación.</td></tr>
    </table></div>
    <p class="small"><b>Regla de bolsillo para la PEP:</b> haz la tabla (1.ª), y usa f″ para comprobar en 20 segundos. Si las dos coinciden, vas bien.</p>
  </div>
  <div class="card">
    <h2>✍️ Práctica guiada</h2>
    {gp('gp6b1', 'Pauta P2: f″(−2) para f(x) = 2x³ − 3x² − 36x =', -30, 0.01, 'f″(x) = 12x − 6 ⇒ f″(−2) = −24 − 6 = −30 &lt; 0 (máximo)'.replace('&lt;', 'menor que'), '12*(-2) - 6')}
    {gp('gp6b2', 'f(x) = x³ − 12x + 1: f″(2) =', 12, 0.01, 'f″(x) = 6x ⇒ f″(2) = 12 mayor que 0 (mínimo)', '6*2')}
    {gp('gp6b3', 'f(x) = x³ − 3x: f″ en el crítico NEGATIVO =', -6, 0.01, 'f′ = 3x² − 3 = 0 ⇒ x = ±1; f″ = 6x ⇒ f″(−1) = −6 (máximo)', '6*(-1)')}
    {gp('gp6b4', 'f(x) = x⁴ − 2x²: f″(1) =', 8, 0.01, 'f″(x) = 12x² − 4 ⇒ f″(1) = 8 mayor que 0 (mínimo)', '12 - 4')}
    {gp('gp6b5', 'f(x) = x·e⁻ˣ: VALOR del máximo local (decimal) =', round(float(sp.N(sp.exp(-1))), 4), 0.005, 'crítico x = 1, f″(1) = −1/e menor que 0; f(1) = 1/e ≈ 0,368', 'exp(-1)', ph='tu resultado (decimal o 1/e)')}
  </div>
  <div class="card">
    <h2>🎯 Quiz del atajo</h2>
    {quiz(1, 'f′(c) = 0 y f″(c) = 12. En x = c hay…', ['un máximo local', 'un mínimo local', 'nada', 'no se puede saber'], 1, 'f″(c) &gt; 0 ⇒ curva ∪ ⇒ mínimo local (como x = 3 en la pauta, f″(3) = 30).')}
    {quiz(2, 'f′(c) = 0 y f″(c) = 0. ¿Qué haces?', ['concluyo que no hay extremo', 'concluyo que es inflexión', 'vuelvo al criterio de la 1.ª derivada (tabla de signos)', 'evalúo f″(0)'], 2, 'f″(c) = 0 no concluye: puede ser mínimo, máximo o nada. La 1.ª derivada decide.')}
    {quiz(3, 'Para f(x) = x⁴, f″(0) = 0. Entonces en x = 0…', ['no hay extremo', 'hay un mínimo (f′ pasa de − a +)', 'hay un máximo', 'f no es derivable'], 1, 'f′ = 4x³ es negativa antes de 0 y positiva después: mínimo. f″ = 0 no significa «no hay extremo».', bool(sp.diff(P('x**4'), x).subs(x, -1) < 0 < sp.diff(P('x**4'), x).subs(x, 1)))}
    {quiz(4, '«Cóncava hacia abajo» (∩) en un crítico significa…', ['f″ &gt; 0 y mínimo', 'f″ &lt; 0 y máximo', 'f′ &lt; 0', 'f &lt; 0'], 1, '∩ es una tapa: estás en la cumbre. f″ &lt; 0 ⇒ máximo local.')}
    {quiz(5, 'Te piden «intervalos de crecimiento y extremos». ¿Qué criterio NO puedes saltarte?', ['el de la 2.ª derivada', 'el de la 1.ª derivada (tabla)', 'ninguno', 'el de la integral'], 1, 'Solo la tabla de signos de f′ entrega dónde crece y decrece. La 2.ª derivada solo clasifica puntos.')}
    {quiz(6, 'Pauta P2: ¿qué valor tiene f″(3) y qué indica?', ['−30, máximo', '30, mínimo', '0, no concluye', '30, máximo'], 1, 'f″(x) = 12x − 6 ⇒ f″(3) = 30 &gt; 0 ⇒ ∪ ⇒ mínimo local en (3, −81).', bool(P(fpp).subs(x, 3) == 30))}
  </div>
  {nav(2)}
</section>
'''


# =================================================================== L3 · GRÁFICO DE t′
def graf_box(gid, coef, ceros, xr, etq=None, punto=None, zoom=None, y=None, ystep=None, nom='t'):
    cfg = {'c': [float(c) for c in coef], 'ceros': [float(r) for r in ceros], 'x': xr, 'nom': nom}
    if etq: cfg['etq'] = etq
    if punto: cfg['punto'] = punto
    if zoom: cfg['zoom'] = zoom
    if y: cfg['y'] = y
    if ystep: cfg['ystep'] = ystep
    cj = json.dumps(cfg, ensure_ascii=False).replace("'", '&#39;')
    zb = '<button type="button" data-t="zoom" aria-pressed="false">🔍 Zoom vertical</button>' if zoom else ''
    return (f'<div class="cmg-box" id="{gid}" data-cfg=\'{cj}\'>'
            '<div class="cmg-tg" role="group" aria-label="Capas del gráfico">'
            '<button type="button" data-t="pos" aria-pressed="true">🟩 ' + nom + '′ &gt; 0 (crece)</button>'
            '<button type="button" data-t="neg" aria-pressed="true">🟥 ' + nom + '′ &lt; 0 (decrece)</button>'
            '<button type="button" data-t="ext" aria-pressed="false">⭐ Marcar extremos de ' + nom + '</button>'
            '<button type="button" data-t="t" aria-pressed="true">📉 Ver ' + nom + '(x) abajo</button>' + zb +
            '</div>'
            f'<svg class="cmg-svg d" viewBox="0 0 560 250" role="img" aria-label="Gráfico interactivo de {nom}′(x)"></svg>'
            f'<svg class="cmg-svg t" viewBox="0 0 560 190" role="img" aria-label="Gráfico de {nom}(x) con C = 0"></svg>'
            '<div class="cmg-read" aria-live="polite"></div>'
            f'<label class="cmg-sl">x <input type="range" aria-label="mover x sobre el gráfico de {nom}′"></label>'
            '</div>')


def poly_info(tp_str, ceros, desc):
    """verifica t′ (expandido), sus ceros, y entrega coeficientes y la primitiva"""
    e = sp.expand(P(tp_str))
    sol = sorted(set(sp.solve(e, x)), key=lambda r: float(r))
    ck(f"{desc}: ceros de t′ = {ceros}", [sp.nsimplify(s) for s in sol] == [P(str(c)) for c in ceros])
    coef = sp.Poly(e, x).all_coeffs()
    T = sp.integrate(e, x)
    ck(f"{desc}: (∫t′)′ = t′", sp.simplify(sp.diff(T, x) - e) == 0)
    return e, coef, T


def L3():
    # --- pauta P3
    tp = '(x + 2)*(x + 1)*(x - 3)'
    ck_eq(tp, 'x**3 - 7*x - 6', '(pauta P3)')
    ck_val(tp, 0, -6)
    e, coef, T = poly_info(tp, [-2, -1, 3], 'pauta P3')
    ck_eq(str(T), 'x**4/4 - 7*x**2/2 - 6*x', 'primitiva pauta')
    ck_val('x**4/4 - 7*x**2/2 - 6*x', -2, 2)
    ck_val('x**4/4 - 7*x**2/2 - 6*x', -1, sp.Rational(11, 4))
    ck_val('x**4/4 - 7*x**2/2 - 6*x', 3, sp.Rational(-117, 4))
    ck('t(3) − t(−2) = −125/4 = ∫₋₂³ t′', sp.integrate(e, (x, -2, 3)) == sp.Rational(-125, 4))
    ck('t(−1) − t(−2) = 3/4', sp.integrate(e, (x, -2, -1)) == sp.Rational(3, 4))
    ck('t(3) − t(−1) = −32', sp.integrate(e, (x, -1, 3)) == -32)
    ck('cálculo t(−2): 4 − 14 + 12 = 2', sp.Rational(16, 4) - sp.Rational(7 * 4, 2) + 12 == 2)
    ck('cálculo t(−1): 1/4 − 7/2 + 6 = 11/4', sp.Rational(1, 4) - sp.Rational(7, 2) + 6 == sp.Rational(11, 4))
    ck('cálculo t(3): 81/4 − 63/2 − 18 = −117/4', sp.Rational(81, 4) - sp.Rational(63, 2) - 18 == sp.Rational(-117, 4))
    ck('t → +∞ en ±∞ (líder 1/4 > 0, grado par)', sp.limit(T, x, sp.oo) == sp.oo and sp.limit(T, x, -sp.oo) == sp.oo)
    # cumbre de t′ = inflexión de t (M16)
    tpp = sp.diff(e, x)
    infl = sorted(sp.solve(tpp, x), key=lambda r: float(r))
    ck('t″ = 3x² − 7 ⇒ inflexiones ±√(7/3); la cumbre de t′ en x ≈ −1,53', abs(float(infl[0]) + 1.5275) < 1e-3)
    ck('t′(−√(7/3)) ≈ 1,13 (lomo positivo pequeño entre A y B)', abs(float(e.subs(x, infl[0])) - 1.128) < 0.01)
    tb, sig, cl = tabla([-2, -1, 3], [], ('t′(x) (leído del gráfico)', tp), fname='t', mostrar_valor=True, desc='pauta P3')
    ck('pauta P3 signos − + − +', sig == [-1, 1, -1, 1])
    ck('pauta P3: mín −2, máx −1, mín 3', cl == ['mín', 'máx', 'mín'])
    g0 = graf_box('cmg-pauta', coef, [-2, -1, 3], [-3.2, 4.0], etq=['A', 'B', 'C'], punto=[0, -6], zoom=[-3.5, 3.5], y=[-18, 31])

    # --- V1: t′ = (x + 3)(x − 1)(x − 2) = x³ − 7x + 6
    v1 = '(x + 3)*(x - 1)*(x - 2)'
    ck_eq(v1, 'x**3 - 7*x + 6')
    e1, c1, T1 = poly_info(v1, [-3, 1, 2], 'V1')
    ck_eq(str(T1), 'x**4/4 - 7*x**2/2 + 6*x')
    ck_val(str(T1), -3, sp.Rational(-117, 4)); ck_val(str(T1), 1, sp.Rational(11, 4)); ck_val(str(T1), 2, 2)
    tb1, s1, k1 = tabla([-3, 1, 2], [], ('t′(x)', v1), fname='t', desc='V1')
    ck('V1: mín −3, máx 1, mín 2', k1 == ['mín', 'máx', 'mín'])
    ck('V1: mínimo absoluto en x = −3 (−117/4 < 2)', sp.Rational(-117, 4) < 2)
    g1 = graf_box('cmg-v1', c1, [-3, 1, 2], [-4.0, 3.2], y=[-32, 24], zoom=[-3.5, 3.5])

    # --- V2: t′ = −(x + 1)(x − 2)(x − 4), líder negativo
    v2 = '-(x + 1)*(x - 2)*(x - 4)'
    ck_eq(v2, '-x**3 + 5*x**2 - 2*x - 8')
    ck_val(v2, 0, -8)
    e2, c2, T2 = poly_info(v2, [-1, 2, 4], 'V2')
    ck_eq(str(T2), '-x**4/4 + 5*x**3/3 - x**2 - 8*x')
    ck_val(str(T2), -1, sp.Rational(61, 12)); ck_val(str(T2), 2, sp.Rational(-32, 3)); ck_val(str(T2), 4, sp.Rational(-16, 3))
    tb2, s2, k2 = tabla([-1, 2, 4], [], ('t′(x)', v2), fname='t', desc='V2')
    ck('V2: máx −1, mín 2, máx 4', k2 == ['máx', 'mín', 'máx'] and s2 == [1, -1, 1, -1])
    ck('V2: t → −∞ en ±∞; máximo absoluto en x = −1 (61/12 > −16/3)', sp.limit(T2, x, sp.oo) == -sp.oo and sp.limit(T2, x, -sp.oo) == -sp.oo and sp.Rational(61, 12) > sp.Rational(-16, 3))
    ck('V2: t(4) − t(−1) = −125/12', sp.integrate(e2, (x, -1, 4)) == sp.Rational(-125, 12))
    g2 = graf_box('cmg-v2', c2, [-1, 2, 4], [-2.0, 5.0], y=[-20, 26])

    # --- V3: t′ = (x + 2)²(x − 1), raíz doble
    v3 = '(x + 2)**2*(x - 1)'
    ck_eq(v3, 'x**3 + 3*x**2 - 4')
    ck_val(v3, 0, -4)
    e3, c3, T3 = poly_info(v3, [-2, 1], 'V3')
    ck_eq(str(T3), 'x**4/4 + x**3 - 4*x')
    ck_val(str(T3), 1, sp.Rational(-11, 4)); ck_val(str(T3), -2, 4)
    tb3, s3, k3 = tabla([-2, 1], [], ('t′(x)', v3), fname='t', desc='V3')
    ck('V3: x = −2 NO es extremo (− → −), mín en 1', k3 == ['nada', 'mín'] and s3 == [-1, -1, 1])
    g3 = graf_box('cmg-v3', c3, [-2, 1], [-3.5, 2.0], y=[-12, 17])

    return f'''<section class="pg" id="pg-cm3">
  {top(3, 'P3')}
  <div class="story"><span class="emoji">👁️</span> <b>El radar de la marea.</b> En la P3 no te dan t: te dan el <b>gráfico de su derivada t′</b>. Es como mirar el sensor de la marea en vez de la marea misma: <b>sobre el eje</b> = la marea sube, <b>bajo el eje</b> = baja, <b>donde corta el eje</b> = la marea se detiene (cumbre, valle, o solo una pausa). Leer ese gráfico es leer la tabla de signos ya dibujada.</div>
  <div class="card">
    <h2>🧭 CÓMO LEER EL GRÁFICO DE LA DERIVADA</h2>
    <ol class="pasos">
      <li><b>Los CEROS del gráfico</b> (donde la curva corta o toca el eje X) son los <b>puntos críticos de t</b>: ahí t′ = 0 ⇒ la recta tangente a t es <b>horizontal</b>. Son candidatos, todavía no extremos.</li>
      <li><b>Dónde está la curva:</b> <b>sobre el eje X</b> (t′ &gt; 0) ⇒ t <b>crece</b>; <b>bajo el eje</b> (t′ &lt; 0) ⇒ t <b>decrece</b>. La altura no importa, solo el lado.</li>
      <li><b>Escribe la tabla de signos</b> reconstruida del gráfico (intervalos entre ceros ⇒ signo ⇒ crece/decrece).</li>
      <li><b>Clasifica cada crítico por el CAMBIO de signo</b> de t′ al cruzarlo: <b>− → +</b> (pasa de abajo a arriba) ⇒ <b>mínimo</b> de t; <b>+ → −</b> ⇒ <b>máximo</b>; si solo <b>toca</b> el eje y vuelve al mismo lado ⇒ <b>no es extremo</b>.</li>
      <li><b>Si te piden t o el extremo absoluto:</b> arma t′ con sus ceros y un punto conocido, integra (t = ∫t′ dx + C) y <b>compara valores</b>: la C se cancela.</li>
    </ol>
  </div>
  <div class="card">
    <h2>📐 Teoría compacta: qué significa cada cosa del gráfico de t′</h2>
    <div class="cm-tbl-wrap"><table class="cm-cmp">
      <tr><th>Lo que VES en el gráfico de t′</th><th>Lo que SIGNIFICA para t</th></tr>
      <tr><td>La curva corta el eje X en x = c</td><td>t′(c) = 0: tangente horizontal ⇒ punto crítico de t</td></tr>
      <tr><td>La curva está sobre el eje en ]a, b[</td><td>t′ &gt; 0 ⇒ t es creciente en ]a, b[</td></tr>
      <tr><td>La curva está bajo el eje en ]a, b[</td><td>t′ &lt; 0 ⇒ t es decreciente en ]a, b[</td></tr>
      <tr><td>Cruza de abajo hacia arriba (− → +)</td><td>mínimo local de t</td></tr>
      <tr><td>Cruza de arriba hacia abajo (+ → −)</td><td>máximo local de t</td></tr>
      <tr><td>Toca el eje sin cruzar (raíz doble)</td><td>punto crítico SIN extremo</td></tr>
      <tr><td>Una cumbre o un valle de la curva t′</td><td><b>NO</b> es extremo de t: es donde t cambia de concavidad (inflexión)</td></tr>
    </table></div>
  </div>
  <div class="card">
    <h2>🧮 Ejemplo maestro (REAL, Control 2 · P3): el gráfico de <span class="fm">t′(x)</span></h2>
    <p class="small">t(x) es polinómica de grado 4. El gráfico es de <b>t′(x)</b> (¡no de t!): corta el eje X en A, B, C y pasa por (0, −6). <b>Juega con él:</b> pasa el cursor o el dedo, enciende y apaga capas, y mira cómo la <b>recta tangente</b> a t (abajo) se inclina según el signo de t′. Usa el 🔍 para ver el tramo positivo entre A y B, que es pequeño pero existe.</p>
    {g0}
    <ol class="pasos">
      {paso('<b>(1) Ceros:</b> <span class="fm">A = −2, B = −1, C = 3</span>. Ahí <span class="fm">t′ = 0</span> ⇒ la tangente a t es <b>horizontal</b> ⇒ son los <b>puntos críticos</b> de t.', 'los ceros se leen en el eje X; el (0, −6) no es un cero, es dónde corta el eje Y.')}
      {paso('<b>(2) Signo por tramos:</b> bajo el eje en ]−∞, −2[ y ]−1, 3[; sobre el eje en ]−2, −1[ y ]3, +∞[.', 'el lomo entre −2 y −1 llega solo a t′ ≈ 1,13, pero es positivo: eso es lo que cuenta.')}
      {paso('<b>(3) Tabla reconstruida</b> (los valores entre paréntesis son t′ en cada valor de prueba):')}
    </ol>
    {tb}
    <ol class="pasos" start="4">
      {paso('<b>t creciente</b> en <span class="fm">]−2, −1[ ∪ ]3, +∞[</span>; <b>t decreciente</b> en <span class="fm">]−∞, −2[ ∪ ]−1, 3[</span>.')}
      {paso('<b>(4) Clasificar</b> por el cambio de signo: x = −2: − → + ⇒ <b>mínimo local</b>; x = −1: + → − ⇒ <b>máximo local</b>; x = 3: − → + ⇒ <b>mínimo local</b>.')}
    </ol>
    <div class="cm-modelo"><b class="t">✍️ Así se escribe en la prueba</b>Los ceros de t′ son x = −2, −1 y 3: ahí la recta tangente a t es horizontal (puntos críticos). Como t′ &gt; 0 en ]−2, −1[ ∪ ]3, +∞[, t crece ahí; como t′ &lt; 0 en ]−∞, −2[ ∪ ]−1, 3[, t decrece. Por el criterio de la 1.ª derivada: <b>mínimos locales en x = −2 y x = 3, máximo local en x = −1</b>.</div>
  </div>
  <div class="card" style="border-color:var(--t6)">
    <h2>🔗 Complemento de la pauta: integrar t′ y hallar el mínimo ABSOLUTO</h2>
    <ol class="pasos">
      {paso('<b>Reconstruir t′:</b> es polinomio de grado 3 con ceros −2, −1, 3 ⇒ <span class="fm">t′(x) = a(x + 2)(x + 1)(x − 3)</span>. Con <span class="fm">t′(0) = a·(2)(1)(−3) = −6a = −6</span> ⇒ <span class="fm">a = 1</span>.', 'cada cero c aporta un factor (x − c); el punto (0, −6) fija la constante a.')}
      {paso('<b>Expandir:</b> <span class="fm">(x + 2)(x + 1) = x² + 3x + 2</span>; <span class="fm">(x² + 3x + 2)(x − 3) = x³ − 7x − 6</span>.')}
      {paso('<b>Integrar:</b> <span class="fm">t(x) = ∫ (x³ − 7x − 6) dx = x⁴/4 − 7x²/2 − 6x + C</span>.')}
      {paso('<b>Evaluar en los críticos:</b> <span class="fm">t(−2) = 16/4 − 28/2 + 12 + C = 2 + C</span>; <span class="fm">t(−1) = 1/4 − 7/2 + 6 + C = 11/4 + C</span>; <span class="fm">t(3) = 81/4 − 63/2 − 18 + C = −117/4 + C</span>.')}
      {paso('<b>Comparar los dos mínimos:</b> <span class="fm">t(3) − t(−2) = (−117/4 + C) − (2 + C) = −125/4 &lt; 0</span> ⇒ <span class="fm">t(3) &lt; t(−2)</span>.')}
      {paso('<b>Comportamiento en los extremos:</b> el término líder es x⁴/4 (positivo, grado par) ⇒ <span class="fm">t(x) → +∞</span> cuando <span class="fm">x → ±∞</span>. La función no baja de su mínimo local más bajo ⇒ <b class="k">x = 3 es además el MÍNIMO ABSOLUTO de t</b>. <span class="esc-sympy">✔ verificado sympy</span>')}
    </ol>
    <div class="cm-modelo"><b class="t">🤔 ¿Por qué la constante C se cancela?</b>t es <b>una sola</b> función: t(x) = F(x) + C con el <b>mismo</b> C para todos los x (C no depende de x). Al comparar dos valores, <span class="fm">t(3) − t(−2) = [F(3) + C] − [F(−2) + C] = F(3) − F(−2)</span>: la C aparece una vez sumando y otra restando. Por eso se puede decidir cuál es menor <b>sin conocer C</b>. Además es exactamente el TFC: <span class="fm">t(3) − t(−2) = ∫₋₂³ t′(x) dx = −125/4</span>. Lo que no se puede saber sin un dato extra es el VALOR del mínimo (−117/4 + C): la posición x = 3 sí.</div>
  </div>
  <div class="card">
    <h2>🧪 Variantes con su gráfico (intenta ANTES de leer los pasos)</h2>
    <details><summary>Variante 1 · ceros −3, 1, 2 y <span class="fm">t′(0) = 6</span> — el espejo de la pauta</summary><div class="inner">
      {g1}
      <ol class="pasos">
        {paso('Ceros: <span class="fm">x = −3, 1, 2</span> ⇒ críticos.')}
        {paso('Signos leídos: − | + | − | + :')}
      </ol>{tb1}
      <ol class="pasos" start="3">
        {paso('x = −3: − → + ⇒ mínimo; x = 1: + → − ⇒ máximo; x = 2: − → + ⇒ mínimo.')}
        {paso('t′ = (x + 3)(x − 1)(x − 2) = x³ − 7x + 6 (comprueba: t′(0) = 3·(−1)·(−2) = 6 ✓) ⇒ <span class="fm">t = x⁴/4 − 7x²/2 + 6x + C</span>.')}
        {paso('<span class="fm">t(−3) = −117/4 + C</span>, <span class="fm">t(2) = 2 + C</span> ⇒ t(−3) &lt; t(2), y t → +∞ en ±∞ ⇒ <b class="k">mínimo absoluto en x = −3</b>. <span class="esc-sympy">✔ sympy</span>', 'mismos números que la pauta pero reflejados: ¡x → −x!')}
      </ol></div></details>
    <details><summary>Variante 2 · ceros −1, 2, 4 y <span class="fm">t′(0) = −8</span> — t′ con líder NEGATIVO</summary><div class="inner">
      {g2}
      <ol class="pasos">
        {paso('Ceros: <span class="fm">x = −1, 2, 4</span>. Ojo: a la izquierda la curva viene <b>desde arriba</b>.')}
        {paso('Signos leídos: + | − | + | − :')}
      </ol>{tb2}
      <ol class="pasos" start="3">
        {paso('x = −1: + → − ⇒ <b>máximo</b>; x = 2: − → + ⇒ <b>mínimo</b>; x = 4: + → − ⇒ <b>máximo</b>.')}
        {paso('t′ = a(x + 1)(x − 2)(x − 4); t′(0) = 8a = −8 ⇒ a = −1 ⇒ <span class="fm">t′ = −x³ + 5x² − 2x − 8</span> ⇒ <span class="fm">t = −x⁴/4 + 5x³/3 − x² − 8x + C</span>.')}
        {paso('<span class="fm">t(−1) = 61/12 + C</span>, <span class="fm">t(4) = −16/3 + C</span>. Ahora el líder es −x⁴/4 ⇒ t → −∞ en ±∞: hay <b>máximo</b> absoluto, no mínimo. Como 61/12 &gt; −16/3 ⇒ <b class="k">máximo absoluto en x = −1</b>. <span class="esc-sympy">✔ sympy</span>', 'si el líder de t es negativo, la pregunta natural es el máximo absoluto.')}
      </ol></div></details>
    <details><summary>Variante 3 · <span class="fm">t′(x) = (x + 2)²(x − 1)</span> — la curva TOCA el eje sin cruzar</summary><div class="inner">
      {g3}
      <ol class="pasos">
        {paso('Ceros: <span class="fm">x = −2</span> (la curva solo toca el eje: raíz doble) y <span class="fm">x = 1</span>.')}
        {paso('Signos: − | − | + :')}
      </ol>{tb3}
      <ol class="pasos" start="3">
        {paso('x = −2: − → − ⇒ <b>no es extremo</b> (tangente horizontal, pero t sigue bajando). x = 1: − → + ⇒ <b>mínimo</b>.', 'la trampa del gráfico: «corta el eje» ≠ «toca el eje».')}
        {paso('<span class="fm">t = x⁴/4 + x³ − 4x + C</span>, <span class="fm">t(1) = −11/4 + C</span>. Un solo mínimo y t → +∞ en ±∞ ⇒ <b class="k">x = 1 es el mínimo absoluto</b>. <span class="esc-sympy">✔ sympy</span>')}
      </ol></div></details>
  </div>
  <div class="card">
    <h2>⚠️ Las trampas del gráfico</h2>
    <ul class="pasos">
      <li><b>M16 · Leer t′ como si fuera t:</b> los extremos de t están donde t′ <b>corta</b> el eje, no en las cumbres o valles de la curva. La cumbre de t′ entre A y B (x ≈ −1,53) es una inflexión de t.</li>
      <li><b>«t′ &gt; 0» ≠ «t &gt; 0»:</b> que la curva esté sobre el eje dice que t SUBE, no que t sea positiva.</li>
      <li><b>Confundir el punto (0, −6):</b> es t′(0) = −6 (sirve para hallar la constante a), no un cero ni un valor de t.</li>
      <li><b>Querer calcular C:</b> no hace falta para comparar; se cancela.</li>
    </ul>
  </div>
  <div class="card">
    <h2>✍️ Práctica guiada</h2>
    {gp('gp6c1', 'Pauta P3: ¿cuántos puntos críticos tiene t?', 3, 0.01, 'los ceros de t′ son −2, −1 y 3: cada uno es un punto crítico', 3)}
    {gp('gp6c2', 'Pauta P3: t(−1) − t(−2) = ∫₋₂⁻¹ t′(x) dx =', 0.75, 0.02, '(11/4 + C) − (2 + C) = 3/4; positivo porque t′ es positivo en ]−2, −1[', '3/4', ph='número o fracción')}
    {gp('gp6c3', 'Pauta P3: t(3) − t(−1) =', -32, 0.02, '(−117/4 + C) − (11/4 + C) = −128/4 = −32: la C se cancela', '-117/4 - 11/4')}
    {gp('gp6c4', 'Variante 1 (ceros −3, 1, 2, t′(0) = 6): x del MÍNIMO ABSOLUTO =', -3, 0.01, 't(−3) = −117/4 + C es menor que t(2) = 2 + C', -3)}
    {gp('gp6c5', 'Variante 2 (ceros −1, 2, 4, t′(0) = −8): x del MÁXIMO ABSOLUTO =', -1, 0.01, 't(−1) = 61/12 + C es mayor que t(4) = −16/3 + C; t → −∞ en ±∞', -1)}
    {gp('gp6c6', 'Variante 3, t′ = (x + 2)²(x − 1): ¿cuántos extremos locales tiene t?', 1, 0.01, 'en x = −2 t′ no cambia de signo (raíz doble); solo el mínimo en x = 1', 1)}
  </div>
  <div class="card">
    <h2>🎯 Quiz del radar</h2>
    {quiz(1, 'En el gráfico de t′, los puntos donde la curva corta el eje X son…', ['los máximos de t', 'los puntos críticos de t (tangente horizontal)', 'los ceros de t', 'los puntos de inflexión de t'], 1, 't′ = 0 ⇒ pendiente de t nula ⇒ tangente horizontal ⇒ punto crítico. Recién el cambio de signo dice si es máx o mín.')}
    {quiz(2, 'El gráfico de t′ está BAJO el eje X en ]−1, 3[. Entonces t en ese intervalo…', ['es negativa', 'es decreciente', 'tiene un mínimo', 'es cóncava hacia abajo'], 1, 't′ &lt; 0 ⇒ t decrece. El signo de t′ habla de la pendiente de t, no del signo de t.')}
    {quiz(3, 'Al cruzar x = −2, t′ pasa de − a +. En x = −2, t tiene…', ['un máximo local', 'un mínimo local', 'una inflexión', 'un cero'], 1, 'Baja y luego sube: valle ⇒ mínimo local (pauta P3).')}
    {quiz(4, 'La curva t′ de la pauta tiene una pequeña cumbre en x ≈ −1,53. Para t, ese punto es…', ['un máximo local', 'un mínimo local', 'un punto de inflexión (no extremo)', 'un cero de t'], 2, 'En la cumbre de t′ se anula t″ = 3x² − 7: t cambia de concavidad. Los extremos de t están en los CEROS de t′ (error M16).', ok=True)}
    {quiz(5, '¿Por qué podemos decir t(3) &lt; t(−2) sin conocer C?', ['porque C = 0', 'porque C se cancela al restar: t(3) − t(−2) = F(3) − F(−2)', 'porque 3 &gt; −2', 'porque t′(3) = 0'], 1, 'Ambos valores llevan el MISMO C; al restarlos desaparece y queda −125/4 &lt; 0.', bool(sp.integrate(e, (x, -2, 3)) == sp.Rational(-125, 4)))}
    {quiz(6, 't′(x) = (x − 1)²(x + 4). En x = 1…', ['hay un máximo local', 'hay un mínimo local', 'no hay extremo: t′ no cambia de signo', 'hay un mínimo absoluto'], 2, '(x − 1)² ≥ 0 y (x + 4) &gt; 0 cerca de 1: t′ es + a ambos lados. Toca el eje sin cruzar.', bool(P('(x - 1)**2*(x + 4)').subs(x, sp.Rational(1, 2)) > 0 and P('(x - 1)**2*(x + 4)').subs(x, sp.Rational(3, 2)) > 0))}
  </div>
  {nav(3)}
</section>
'''


def main():
    secs = L1() + L2() + L3()
    fails = [d for d, ok in CHECKS if not ok]
    print(f'comprobaciones sympy: {len(CHECKS)} · OK {len(CHECKS) - len(fails)} · fallas {len(fails)}')
    for d in fails:
        print('  ✗', d)
    if fails:
        sys.exit(1)
    if '\\frac' in secs or '$' in secs:
        print('LaTeX prohibido'); sys.exit(1)
    if '--check-only' in sys.argv:
        return
    html_path = os.path.join(ROOT, 'index.html')
    html = open(html_path, encoding='utf-8').read()
    css = open(os.path.join(HERE, 'criticos.css'), encoding='utf-8').read()
    js = open(os.path.join(HERE, 'criticos.js'), encoding='utf-8').read()
    # secciones: dentro de .wrap, justo antes de cerrarlo (después de la Escuela)
    html = re.sub(r'<!-- CRITICOS-SEC:BEGIN.*?<!-- CRITICOS-SEC:END -->\n', '', html, flags=re.S)
    assert html.count('</div>\n<footer>') == 1
    html = html.replace('</div>\n<footer>', '<!-- CRITICOS-SEC:BEGIN (generado por tools/criticos_build.py — no editar a mano) -->\n' + secs + '<!-- CRITICOS-SEC:END -->\n</div>\n<footer>', 1)
    html = re.sub(r'<!-- CRITICOS:BEGIN.*?<!-- CRITICOS:END -->\n', '', html, flags=re.S)
    bloque = ('<!-- CRITICOS:BEGIN (generado por tools/criticos_build.py — no editar a mano) -->\n<style>\n' + css +
              '\n</style>\n<script>\n' + js + '\n</script>\n<!-- CRITICOS:END -->\n')
    html = html.replace('</body>', bloque + '</body>', 1)
    old = '· USACH · v13 · integrales + derivadas (pauta Control 2) · 🎯 refuerzo acotación + cadena · 🎓 Modo Escuela: 20 lecciones, 90 ejemplos resueltos · 🧭 + criterios máx/mín y lectura gráfica de t′</footer>'
    new = '· USACH · v14 · integrales + derivadas (pauta Control 2) · 🎯 refuerzo acotación + cadena · 🎓 Modo Escuela: 20 lecciones, 90 ejemplos resueltos · 🧭 + criterios máx/mín y lectura gráfica de t′ · 🧮 fórmulas en KaTeX · 💡 «En simple»</footer>'
    if new not in html:
        assert html.count(old) == 1, 'footer v13 no encontrado'
        html = html.replace(old, new, 1)
    html = html.replace('tu arma hasta el miércoles 09-12 · v13 🎓🧭</small>', 'tu arma hasta el miércoles 09-12 · v14 🎓🧭</small>', 1)
    open(html_path, 'w', encoding='utf-8').write(html)
    print('inyectado en', html_path, len(html), 'bytes')


if __name__ == '__main__':
    main()
