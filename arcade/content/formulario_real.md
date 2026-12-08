# FORMULARIO REAL DEL CURSO — Cálculo USACH (Programa Vespertino, Ing. Industrial)

**Fuentes:** `materiales_usach/calculo_clases_0712/Formulario curso Tabla de integrales.pdf` y
`Formulario curso derivada.pdf` (USACH, Facultad de Ingeniería, Dept. de Ingeniería Industrial).
Extraído con `pdftotext -layout` el 2026-12-08. **El profe entrega ESTAS hojas en la prueba**
(confirmado en clase 11, 59:52–61:38: pedirá incorporar el formulario y la fórmula de integración
por partes dentro de la propia prueba para no cambiar de pantalla bajo Proctorio).

---

## HOJA 1 — "Formulario curso Tabla de integrales.pdf" (Tabla de Integrales Indefinidas)

Fórmulas en EL ORDEN EXACTO de la hoja (la numeración 1–23 es la del PDF):

| # | Fórmula (texto plano) |
|---|---|
| 1 | ∫ c·f(u) du = c ∫ f(u) du |
| 2 | ∫ [f(u) + g(u)] du = ∫ f(u) du + ∫ g(u) du |
| 3 | ∫ uⁿ dx = uⁿ⁺¹/(n+1) + C |
| 4 | ∫ du/u = ln u + C |
| 5 | ∫ e^u du = e^u + C |
| 6 | ∫ a^u du = a^u / ln a + C |
| 7 | ∫ sin u du = −cos u + C |
| 8 | ∫ cos u du = sen u + C |
| 9 | ∫ sec² u du = tan u + C |
| 10 | ∫ csc² u du = −cot u + C |
| 11 | ∫ sec u · tan u du = sec u + C |
| 12 | ∫ csc u · cot u du = −csc u + C |
| 13 | ∫ du/(u² + a²) = (1/a)·arctan(u/a) + C |
| 14 | ∫ du/√(a² − u²) = arcsen(u/a) + C |
| 15 | ∫ tan u du = ln \|sec u\| + C |
| 16 | ∫ cot u du = ln \|sin u\| + C |
| 17 | ∫ du/(u² − a²) = (1/(2a))·ln \|(u−a)/(u+a)\| + C |
| 18 | ∫ du/√(a² + u²) = ln \|u + √(a²+u²)\| + C |
| 19 | ∫ √(a² + u²) du = (u/2)√(a²+u²) + (a²/2)·ln \|u + √(a²+u²)\| + C |
| 20 | ∫ √(a² − u²) du = (u/2)√(a²−u²) + (a²/2)·arcsin(u/a) + C |
| 21 | ∫ ln u du = u·ln u − u + C   ← **es la fórmula 21 que el profe citó en clase (60:42–60:48): se obtiene por partes** |
| 22 | ∫ sin² u du = u/2 − (sin 2u)/4 + C |
| 23 | ∫ cos² u du = u/2 + (sin 2u)/4 + C |

**Nota del profe (clase 11, 61:04–61:19):** las fórmulas "rarísimas" (17–20) se obtuvieron con métodos
que no se pasan en el curso; basta con que aparezcan en la hoja — no hay que demostrarlas.

---

## HOJA 2 — "Formulario curso derivada.pdf" (FORMULARIO DERIVADAS, USACH)

### I. Derivada de funciones comunes (y = f(x) derivable en x), orden 1–16 de la hoja:

| # | Derivada |
|---|---|
| 1 | d(c)/dx = 0 (c constante) |
| 2 | d(x)/dx = 1 |
| 3 | d(xⁿ)/dx = n·xⁿ⁻¹ |
| 4 | d(√x)/dx = 1/(2√x) |
| 5 | d(ln x)/dx = 1/x |
| 6 | d(cos x)/dx = −sin x |
| 7 | d(sin x)/dx = cos x |
| 8 | d(tan x)/dx = sec² x |
| 9 | d(sec x)/dx = sec x · tan x |
| 10 | d(csc x)/dx = −csc x · cot x |
| 11 | d(cot x)/dx = −csc² x |
| 12 | d(arccos x)/dx = −1/√(1−x²) |
| 13 | d(arcsin x)/dx = 1/√(1−x²) |
| 14 | d(arctan x)/dx = 1/(1+x²) |
| 15 | d(eˣ)/dx = eˣ |
| 16 | d(aˣ)/dx = aˣ·ln a |

### II. Reglas de derivación (u y v derivables en x), orden 1–5 de la hoja:

1. **Constante:** d(c·f(x))/dx = c·df(x)/dx
2. **Suma/resta:** d(u ± v)/dx = du/dx ± dv/dx
3. **Producto:** d(u·v)/dx = (du/dx)·v + u·(dv/dx)
4. **Cuociente:** d(u/v)/dx = [(du/dx)·v − u·(dv/dx)] / v²
5. **CADENA (entra sí o sí en Control 2 y PEP 2):** d(f(g(x)))/dx = f′(g(x))·g′(x)

---

## dato clave para el estudiante
La **fórmula de integración por partes NO está impresa** en la hoja de integrales: el profe la
agregará como recordatorio en la prueba (o se acuerda con la mnemotecnia "un día vi una vaca sin
cola vestida de uniforme": ∫ u dv = u·v − ∫ v du). ILATE tampoco se imprime: hay que saberlo.
