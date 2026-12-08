# Banco extra OCR — Cálculo PEP2 (Alejandro Añazco)

Transcripción y resolución de los dos escaneos entregados. La referencia **I, p. 3** corresponde a `scan_29906...Integral Indefinida...pdf`, página 3 del PDF; **D, p. 3** corresponde a `scan_29908...Integral Definida...pdf`, página 3 del PDF. Se conserva la numeración impresa. Se excluyeron los ítems 1–4 de I (repaso de primitivas básicas/PVI) y las dos ecuaciones diferenciales finales de D por no pertenecer al alcance pedido. Las soluciones son propias, no una copia de la hoja de respuestas, y se verificaron con SymPy.

> Convención: en las indefinidas se omite repetir el dominio; debe añadirse la constante $C$ y considerar cada intervalo donde el integrando esté definido.

## 1. Integral indefinida: sustitución

### I-5a · Fuente: ítem 5a, I, p. 3
**Ejercicio.** $\displaystyle \int 2(2x+4)^5\,dx$.

**Solución.** Con $u=2x+4$, $du=2\,dx$:
$$\int u^5\,du=\frac{u^6}{6}+C=\boxed{\frac{(2x+4)^6}{6}+C}.$$
**Verificación.** $\frac d{dx}[(2x+4)^6/6]=2(2x+4)^5$; SymPy: OK.

### I-5b · Fuente: ítem 5b, I, p. 3
**Ejercicio.** $\displaystyle \int \frac{2x}{(x^2+5)^4}\,dx$.

**Solución.** Con $u=x^2+5$, $du=2x\,dx$:
$$\int u^{-4}\,du=-\frac{u^{-3}}3+C=\boxed{-\frac1{3(x^2+5)^3}+C}.$$
**Verificación.** Derivada de la primitiva menos el integrando: $0$ en SymPy.

### I-5c · Fuente: ítem 5c, I, p. 3
**Ejercicio.** $\displaystyle \int \frac{dx}{\sqrt{5x+8}}$.

**Solución.** Con $u=5x+8$, $dx=du/5$:
$$\frac15\int u^{-1/2}\,du=\frac25\sqrt u+C=\boxed{\frac25\sqrt{5x+8}+C}.$$
**Verificación.** Derivada simbólica: OK.

### I-5d · Fuente: ítem 5d, I, p. 3
**Ejercicio.** $\displaystyle \int \frac{9t^2}{\sqrt{1-t^3}}\,dt$.

**Solución.** Con $u=1-t^3$, $du=-3t^2dt$, luego $9t^2dt=-3du$:
$$-3\int u^{-1/2}\,du=-6\sqrt u+C=\boxed{-6\sqrt{1-t^3}+C}.$$
**Verificación.** Derivada simbólica: OK.

### I-5e · Fuente: ítem 5e, I, p. 3
**Ejercicio.** $\displaystyle \int \sqrt x\,\sin(x^{3/2}-1)\,dx$.

**Solución.** Con $u=x^{3/2}-1$, $du=\frac32\sqrt x\,dx$:
$$\frac23\int\sin u\,du=-\frac23\cos u+C=\boxed{-\frac23\cos(x^{3/2}-1)+C}.$$
**Verificación.** Derivada simbólica: OK.

### I-5f · Fuente: ítem 5f, I, p. 3
**Ejercicio.** $\displaystyle \int \frac1{x^2}\cos^2\!\left(\frac1x\right)dx$.

**Solución.** Con $u=1/x$, $du=-dx/x^2$, y $\cos^2u=(1+\cos2u)/2$:
$$-\int\cos^2u\,du=-\frac u2-\frac{\sin2u}{4}+C
=\boxed{-\frac1{2x}-\frac14\sin\!\left(\frac2x\right)+C}.$$
**Verificación.** SymPy, con simplificación trigonométrica: OK.

### I-5g · Fuente: ítem 5g, I, p. 3
**Ejercicio.** $\displaystyle \int xe^{x^2}\,dx$.

**Solución.** Con $u=x^2$, $du=2x\,dx$:
$$\frac12\int e^u\,du=\boxed{\frac12e^{x^2}+C}.$$
**Verificación.** Derivada simbólica: OK.

### I-5h · Fuente: ítem 5h, I, p. 3
**Ejercicio.** $\displaystyle \int \sin(t)e^{\cos t}\,dt$.

**Solución.** Con $u=\cos t$, $du=-\sin t\,dt$:
$$-\int e^u\,du=\boxed{-e^{\cos t}+C}.$$
**Verificación.** Derivada simbólica: OK.

### I-5i · Fuente: ítem 5i, I, p. 3
**Ejercicio.** $\displaystyle \int x\sqrt{x^2+4}\,dx$.

**Solución.** Con $u=x^2+4$, $du=2x\,dx$:
$$\frac12\int u^{1/2}\,du=\frac13u^{3/2}+C=\boxed{\frac{(x^2+4)^{3/2}}3+C}.$$
**Verificación.** Derivada simbólica: OK.

## 2. Integral indefinida: por partes

### I-6a · Fuente: ítem 6a, I, p. 3
**Ejercicio.** $\displaystyle \int(1-x)e^x\,dx$.

**Solución.** Tomamos $u=1-x$, $dv=e^xdx$, de modo que $du=-dx$, $v=e^x$:
$$\int u\,dv=(1-x)e^x+\int e^xdx=\boxed{(2-x)e^x+C}.$$
**Verificación.** Derivada simbólica: OK.

### I-6b · Fuente: ítem 6b, I, p. 3
**Ejercicio.** $\displaystyle \int\ln x\,dx$.

**Solución.** Con $u=\ln x$, $dv=dx$, se tiene $du=dx/x$, $v=x$:
$$x\ln x-\int x\frac{dx}x=\boxed{x\ln x-x+C}.$$
**Verificación.** Derivada simbólica: OK ($x>0$).

### I-6c · Fuente: ítem 6c, I, p. 3
**Ejercicio.** $\displaystyle \int x^2\ln x\,dx$.

**Solución.** Con $u=\ln x$, $dv=x^2dx$, $v=x^3/3$:
$$\frac{x^3}{3}\ln x-\frac13\int x^2dx
=\boxed{\frac{x^3}{3}\ln x-\frac{x^3}{9}+C}.$$
**Verificación.** Derivada simbólica: OK ($x>0$).

### I-6d · Fuente: ítem 6d, I, p. 3
**Ejercicio.** $\displaystyle \int(3-2x)e^{-x}\,dx$.

**Solución.** Con $u=3-2x$, $dv=e^{-x}dx$, $v=-e^{-x}$:
$$-(3-2x)e^{-x}-2\int e^{-x}dx
=-(3-2x)e^{-x}+2e^{-x}+C
=\boxed{(2x-1)e^{-x}+C}.$$
**Verificación.** Derivada simbólica: OK.

### I-6e · Fuente: ítem 6e, I, p. 3
**Ejercicio.** $\displaystyle \int2xe^{3x}\,dx$.

**Solución.** Con $u=2x$, $dv=e^{3x}dx$, $v=e^{3x}/3$:
$$\frac{2x}{3}e^{3x}-\frac23\int e^{3x}dx
=\boxed{\left(\frac{2x}{3}-\frac29\right)e^{3x}+C}.$$
**Verificación.** Derivada simbólica: OK.

### I-6f · Fuente: ítem 6f, I, p. 3
**Ejercicio.** $\displaystyle \int e^x\sin x\,dx$.

**Solución.** Sea $I=\int e^x\sin xdx$. Integrando por partes dos veces (o usando la identidad estándar) se obtiene $I=e^x\sin x-\int e^x\cos xdx=e^x\sin x-(e^x\cos x+I)$. Por tanto
$$2I=e^x(\sin x-\cos x)\quad\Longrightarrow\quad
\boxed{I=\frac{e^x}{2}(\sin x-\cos x)+C}.$$
**Verificación.** Derivada simbólica: OK. **Nota:** la hoja impresa trae $e^{-x}$, errata que no se reprodujo.

## 3. Problemas asociados a primitivas

### I-7 · Fuente: ítem 7, I, p. 3
**Ejercicio.** Determine $y=f(x)$ que pasa por $(9,4)$ y cuya pendiente es $3\sqrt x$.

**Solución.** Integramos $y'=3\sqrt x$:
$$y=3\cdot\frac23x^{3/2}+C=2x^{3/2}+C.$$
Como $4=y(9)=2\cdot27+C$, resulta $C=-50$. Así $\boxed{y=2x^{3/2}-50}$.

**Verificación.** $y'=3\sqrt x$ y $y(9)=4$; ambas condiciones comprobadas con SymPy.

### I-8 · Fuente: ítem 8, I, pp. 3–4
**Ejercicio.** Una partícula tiene $v=ds/dt=6\sin(2t)$ m/s. Si $s=0$ cuando $t=0$, determine $s(\pi/2)$.

**Solución.** Integramos la velocidad:
$$s(t)=\int6\sin(2t)dt=-3\cos(2t)+C.$$
De $s(0)=0$ se obtiene $0=-3+C$, es decir $C=3$. Por tanto $s(t)=3-3\cos(2t)$ y
$$\boxed{s(\pi/2)=3-3\cos\pi=6\text{ m}}.$$
**Verificación.** $s'(t)=6\sin(2t)$, $s(0)=0$ y $s(\pi/2)=6$: OK en SymPy.

## 4. Integral definida

### D-6a · Fuente: ítem 6a, D, p. 3
**Ejercicio.** $\displaystyle \int_1^4(1-u)\sqrt u\,du$.

**Solución.** Expandimos $(1-u)\sqrt u=u^{1/2}-u^{3/2}$:
$$\left[\frac23u^{3/2}-\frac25u^{5/2}\right]_1^4
=\left(\frac{16}3-\frac{64}5\right)-\left(\frac23-\frac25\right)
=\boxed{-\frac{116}{15}}.$$
**Verificación.** Integración definida exacta con SymPy: OK.

### D-6b · Fuente: ítem 6b, D, p. 3
**Ejercicio.** $\displaystyle \int_0^1x(1-\sqrt x)^2dx$.

**Solución.** Como $x(1-\sqrt x)^2=x-2x^{3/2}+x^2$:
$$\int_0^1(x-2x^{3/2}+x^2)dx
=\left[\frac{x^2}2-\frac45x^{5/2}+\frac{x^3}3\right]_0^1
=\frac12-\frac45+\frac13=\boxed{\frac1{30}}.$$
**Verificación.** Integración definida exacta con SymPy: OK.

### D-6c · Fuente: ítem 6c, D, p. 3
**Ejercicio.** $\displaystyle \int_{-1/2}^{0}\frac{x^3}{x^2+x+1}dx$.

**Solución.** La división da $\frac{x^3}{x^2+x+1}=x-1+\frac1{x^2+x+1}$. Además,
$$\int\frac{dx}{x^2+x+1}=\int\frac{dx}{(x+1/2)^2+3/4}
=\frac2{\sqrt3}\arctan\frac{2x+1}{\sqrt3}.$$
Por tanto
$$\left[\frac{x^2}2-x+\frac2{\sqrt3}\arctan\frac{2x+1}{\sqrt3}\right]_{-1/2}^{0}
=\frac2{\sqrt3}\arctan\frac1{\sqrt3}-\frac58
=\boxed{\frac{\pi}{3\sqrt3}-\frac58}.$$
**Verificación.** Integración definida exacta con SymPy: OK.

### D-6d · Fuente: ítem 6d, D, p. 3
**Ejercicio.** $\displaystyle \int_0^{2\pi}\sin(s/2)ds$.

**Solución.** Una primitiva es $-2\cos(s/2)$; así
$$[-2\cos(s/2)]_0^{2\pi}=-2\cos\pi+2\cos0=\boxed4.$$
**Verificación.** Integración definida exacta con SymPy: OK.

### D-6e · Fuente: ítem 6e, D, p. 3
**Ejercicio.** $\displaystyle \int_3^{11}\sqrt{2x+3}dx$.

**Solución.** Con $u=2x+3$, una primitiva es $\frac13(2x+3)^{3/2}$:
$$\left[\frac13(2x+3)^{3/2}\right]_3^{11}
=\frac{125-27}{3}=\boxed{\frac{98}{3}}.$$
**Verificación.** Integración definida exacta con SymPy: OK.

### D-7a · Fuente: ítem 7a, D, p. 3
**Ejercicio.** $\displaystyle \int_0^1x^2(1+2x^3)^5dx$.

**Solución.** Con $u=1+2x^3$, $du=6x^2dx$:
$$\frac16\int_1^3u^5du=\left[\frac{u^6}{36}\right]_1^3
=\boxed{\frac{3^6-1}{36}=\frac{182}{9}}.$$
**Verificación.** Integración definida exacta con SymPy: OK.

### D-7b · Fuente: ítem 7b, D, p. 3
**Ejercicio.** $\displaystyle \int_0^{\sqrt\pi}x\cos(x^2)dx$.

**Solución.** Con $u=x^2$, $du=2x dx$:
$$\left[\frac12\sin(x^2)\right]_0^{\sqrt\pi}
=\frac12(\sin\pi-\sin0)=\boxed0.$$
**Verificación.** Integración definida exacta con SymPy: OK.

### D-7c · Fuente: ítem 7c, D, p. 3
**Ejercicio.** $\displaystyle \int_{1/6}^{1/2}\csc(\pi t)\cot(\pi t)dt$.

**Solución.** Puesto que $\frac d{dt}\csc(\pi t)=-\pi\csc(\pi t)\cot(\pi t)$:
$$\left[-\frac1\pi\csc(\pi t)\right]_{1/6}^{1/2}
=-\frac1\pi(1-2)=\boxed{\frac1\pi}.$$
**Verificación.** Integración definida exacta con SymPy: OK.

### D-7d · Fuente: ítem 7d, D, p. 3
**Ejercicio.** $\displaystyle \int_{-\pi/2}^{\pi/2}\frac{x^2\sin x}{1+x^2}dx$.

**Solución.** El numerador $x^2\sin x$ es impar y el denominador es par, por lo que el integrando es impar. La integral sobre un intervalo simétrico es $\boxed0$.

**Verificación.** SymPy comprueba $f(-x)=-f(x)$ y la integral nula: OK.

### D-7e · Fuente: ítem 7e, D, p. 3
**Ejercicio.** $\displaystyle \int_0^{\pi/2}\cos x\,\sin(\sin x)dx$.

**Solución.** Con $u=\sin x$, $du=\cos x dx$; los límites pasan a $0$ y $1$:
$$\int_0^1\sin u du=[-\cos u]_0^1=\boxed{1-\cos1}.$$
**Verificación.** Integración definida exacta con SymPy: OK.

### D-7f · Fuente: ítem 7f, D, p. 3
**Ejercicio.** $\displaystyle \int_0^a x\sqrt{x^2+a^2}dx$, $a>0$.

**Solución.** Con $u=x^2+a^2$, $du=2x dx$:
$$\left[\frac13(x^2+a^2)^{3/2}\right]_0^a
=\frac{(2a^2)^{3/2}-(a^2)^{3/2}}3
=\boxed{\frac{a^3}{3}(2\sqrt2-1)}.$$
**Verificación.** Integración exacta bajo $a>0$ con SymPy: OK.

### D-7g · Fuente: ítem 7g, D, p. 3
**Ejercicio.** $\displaystyle \int_1^2\frac{2-x}{4x^2+4x-3}dx$.

**Solución.** Factorizamos $4x^2+4x-3=(2x-1)(2x+3)$ y descomponemos:
$$\frac{2-x}{(2x-1)(2x+3)}=\frac{3/8}{2x-1}-\frac{7/8}{2x+3}.$$
Integrando y evaluando:
$$\left[\frac3{16}\ln|2x-1|-\frac7{16}\ln(2x+3)\right]_1^2
=\boxed{\frac1{16}\left(3\ln3+7\ln\frac57\right)}.$$
**Verificación.** Integración definida exacta con SymPy: OK.

### D-7h · Fuente: ítem 7h, D, p. 3
**Ejercicio.** $\displaystyle \int_0^2(x^2-|x-1|)dx$.

**Solución.** Separamos en $x=1$:
$$\int_0^2x^2dx-\int_0^1(1-x)dx-\int_1^2(x-1)dx
=\frac83-\frac12-\frac12=\boxed{\frac53}.$$
**Verificación.** Integración definida con valor absoluto en SymPy: OK.

## 5. Teorema de acotación de integrales

Se utiliza $m(b-a)\leq\int_a^bf(x)dx\leq M(b-a)$ cuando $m\leq f\leq M$ en $[a,b]$.

### D-8a · Fuente: ítem 8a, D, p. 3
**Ejercicio.** Estime $\int_1^2dx/x$ sin integrar por neperiano.

**Solución.** $1/x$ decrece en $[1,2]$, así $m=1/2$, $M=1$ y $b-a=1$. Por tanto
$$\boxed{\frac12\leq\int_1^2\frac{dx}x\leq1}.$$
**Verificación.** SymPy da $\ln2\approx0.693147$, que cumple las cotas.

### D-8b · Fuente: ítem 8b, D, p. 3
**Ejercicio.** Estime $\int_0^2\sqrt{x^3+1}dx$.

**Solución.** El integrando crece en $[0,2]$: $m=1$, $M=3$. Como $b-a=2$:
$$\boxed{2\leq\int_0^2\sqrt{x^3+1}dx\leq6}.$$
**Verificación.** Evaluación numérica de la integral de SymPy: $3.241309263$, dentro de las cotas.

### D-8c · Fuente: ítem 8c, D, p. 3
**Ejercicio.** Estime $\int_{\pi/4}^{\pi/3}\tan x dx$.

**Solución.** $\tan x$ crece en el intervalo, $m=1$, $M=\sqrt3$ y $b-a=\pi/12$:
$$\boxed{\frac\pi{12}\leq\int_{\pi/4}^{\pi/3}\tan xdx\leq\frac{\sqrt3\pi}{12}}.$$
**Verificación.** SymPy da $\frac12\ln2\approx0.346574$, dentro de las cotas.

### D-8d · Fuente: ítem 8d, D, p. 3
**Ejercicio.** Estime $\int_0^2(x^3-3x+3)dx$.

**Solución.** $f'(x)=3x^2-3$ se anula en $x=1$. Comparando $f(0)=3$, $f(1)=1$, $f(2)=5$, resulta $m=1$, $M=5$:
$$\boxed{2\leq\int_0^2(x^3-3x+3)dx\leq10}.$$
**Verificación.** SymPy da el valor exacto $4$, dentro de las cotas.

### D-8e · Fuente: ítem 8e, D, p. 3
**Ejercicio.** Estime $\int_0^2xe^{-x}dx$.

**Solución.** $f'(x)=e^{-x}(1-x)$: el máximo está en $x=1$, con $M=e^{-1}$, y el mínimo en $x=0$, con $m=0$. Así
$$\boxed{0\leq\int_0^2xe^{-x}dx\leq\frac2e}.$$
**Verificación.** SymPy da $1-3e^{-2}\approx0.593994$, dentro de las cotas.

### D-8f · Fuente: ítem 8f, D, p. 3
**Ejercicio.** Estime $\int_{\pi/4}^{3\pi/4}\sin^2xdx$.

**Solución.** En $[\pi/4,3\pi/4]$, $m=1/2$ (extremos) y $M=1$ (en $x=\pi/2$). La longitud es $\pi/2$:
$$\boxed{\frac\pi4\leq\int_{\pi/4}^{3\pi/4}\sin^2xdx\leq\frac\pi2}.$$
**Verificación.** SymPy da $\frac12+\frac\pi4\approx1.285398$, dentro de las cotas.

## 6. Segundo Teorema Fundamental del Cálculo

### D-10a · Fuente: ítem 10a, D, p. 3
**Ejercicio.** $\displaystyle \int_{-1}^{3}x^5dx$.

**Solución.** Por el TFC, $F(x)=x^6/6$:
$$F(3)-F(-1)=\frac{729-1}{6}=\boxed{\frac{364}{3}}.$$
**Verificación.** Integración definida exacta con SymPy: OK.

### D-10b · Fuente: ítem 10b, D, p. 3
**Ejercicio.** $\displaystyle \int_0^4(1+3y-y^2)dy$.

**Solución.** Con $F(y)=y+\frac32y^2-\frac13y^3$:
$$F(4)-F(0)=4+24-\frac{64}{3}=\boxed{\frac{20}{3}}.$$
**Verificación.** Integración definida exacta con SymPy: OK.

### D-10c · Fuente: ítem 10c, D, p. 3
**Ejercicio.** $\displaystyle \int_1^8\sqrt[3]xdx$.

**Solución.** Una primitiva es $\frac34x^{4/3}$:
$$\left[\frac34x^{4/3}\right]_1^8=\frac34(16-1)=\boxed{\frac{45}{4}}.$$
**Verificación.** Integración definida exacta con SymPy: OK.

### D-10d · Fuente: ítem 10d, D, p. 3
**Ejercicio.** $\displaystyle \int_1^2\frac3{t^4}dt$.

**Solución.** $\int3t^{-4}dt=-t^{-3}$, de modo que
$$[-t^{-3}]_1^2=-\frac18+1=\boxed{\frac78}.$$
**Verificación.** Integración definida exacta con SymPy: OK.

### D-10e · Fuente: ítem 10e, D, p. 3
**Ejercicio.** $\displaystyle \int_\pi^{2\pi}\cos\delta d\delta$.

**Solución.** $[\sin\delta]_\pi^{2\pi}=0-0=\boxed0$.

**Verificación.** Integración definida exacta con SymPy: OK.

### D-10f · Fuente: ítem 10f, D, p. 3
**Ejercicio.** $\displaystyle \int_1^4\frac{dx}{\sqrt x}$.

**Solución.** $[2\sqrt x]_1^4=4-2=\boxed2$.

**Verificación.** Integración definida exacta con SymPy: OK.

### D-10g · Fuente: ítem 10g, D, p. 3
**Ejercicio.** $\displaystyle \int_0^{\pi/4}\sec^2t dt$.

**Solución.** $[\tan t]_0^{\pi/4}=1-0=\boxed1$.

**Verificación.** Integración definida exacta con SymPy: OK.

### D-10h · Fuente: ítem 10h, D, p. 3
**Ejercicio.** $\displaystyle \int_0^1(3+x\sqrt x)dx$.

**Solución.** $x\sqrt x=x^{3/2}$, luego
$$\left[3x+\frac25x^{5/2}\right]_0^1=3+\frac25=\boxed{\frac{17}{5}}.$$
**Verificación.** Integración definida exacta con SymPy: OK.

### D-10i · Fuente: ítem 10i, D, p. 3
**Ejercicio.** $\displaystyle \int_0^1 10^xdx$.

**Solución.** Una primitiva es $10^x/\ln10$:
$$\left[\frac{10^x}{\ln10}\right]_0^1=\boxed{\frac9{\ln10}}.$$
**Verificación.** Integración definida exacta con SymPy: OK.

### D-10j · Fuente: ítem 10j, D, p. 3
**Ejercicio.** $\displaystyle \int_0^1\frac4{t^2+1}dt$.

**Solución.** $[4\arctan t]_0^1=4\cdot\pi/4=\boxed\pi$.

**Verificación.** Integración definida exacta con SymPy: OK.

### D-10k · Fuente: ítem 10k, D, p. 3
**Ejercicio.** $\displaystyle \int_1^2\frac{4+u^2}{u^3}du$.

**Solución.** Reescribimos $(4+u^2)/u^3=4u^{-3}+1/u$:
$$\left[-\frac2{u^2}+\ln u\right]_1^2
=\left(-\frac12+\ln2\right)-(-2)=\boxed{\frac32+\ln2}.$$
**Verificación.** Integración definida exacta con SymPy: OK.

## 7. Áreas mediante integración definida

### D-15a · Fuente: ítem 15a, D, p. 4
**Ejercicio.** Área entre $y=4x-x^2$ y el eje $x$.

**Solución.** Los cortes son $x(4-x)=0$, es decir $x=0,4$; allí la parábola es no negativa:
$$A=\int_0^4(4x-x^2)dx=\left[2x^2-\frac{x^3}{3}\right]_0^4
=\boxed{\frac{32}{3}}.$$
**Verificación.** Integral de área evaluada con SymPy: OK.

### D-15b · Fuente: ítem 15b, D, p. 4
**Ejercicio.** Área entre $x=8+2y-y^2$, el eje $y$ y las rectas $y=-1$, $y=3$.

**Solución.** En $-1\leq y\leq3$ la curva queda a la derecha del eje $y$; el ancho es $8+2y-y^2$:
$$A=\int_{-1}^{3}(8+2y-y^2)dy
=\left[8y+y^2-\frac{y^3}{3}\right]_{-1}^{3}
=24-\left(-\frac{20}{3}\right)=\boxed{\frac{92}{3}}.$$
**Verificación.** Integral de área evaluada con SymPy: OK.

### D-15c · Fuente: ítem 15c, D, p. 4
**Ejercicio.** Área entre $y=x^3-6x^2+8x$ y el eje $x$.

**Solución.** $f(x)=x(x-2)(x-4)$: corta en $0,2,4$, es positiva en $(0,2)$ y negativa en $(2,4)$. Con $F(x)=x^4/4-2x^3+4x^2$, $F(0)=0$, $F(2)=4$ y $F(4)=0$:
$$A=\int_0^2f(x)dx-\int_2^4f(x)dx=4-(-4)=\boxed8.$$
**Verificación.** Suma de las dos integrales de área con SymPy: OK.

### D-15d · Fuente: ítem 15d, D, p. 4
**Ejercicio.** Área entre $x=4-y^2$ y el eje $y$.

**Solución.** Los cortes son $y=\pm2$ y la parábola queda a la derecha del eje $y$:
$$A=\int_{-2}^{2}(4-y^2)dy=\left[4y-\frac{y^3}{3}\right]_{-2}^{2}
=\boxed{\frac{32}{3}}.$$
**Verificación.** Integral de área evaluada con SymPy: OK.

### D-15e · Fuente: ítem 15e, D, p. 4
**Ejercicio.** Área entre $y=6x-x^2$ e $y=x^2-2x$.

**Solución.** La diferencia es $(6x-x^2)-(x^2-2x)=8x-2x^2=2x(4-x)$; las curvas se cortan en $0,4$:
$$A=\int_0^4(8x-2x^2)dx=\left[4x^2-\frac23x^3\right]_0^4
=\boxed{\frac{64}{3}}.$$
**Verificación.** Integral de área evaluada con SymPy: OK.

### D-15f · Fuente: ítem 15f, D, p. 4
**Ejercicio.** Área encerrada por $y^2=x^2-x^4$.

**Solución.** Se requiere $-1\leq x\leq1$, con ramas $y=\pm|x|\sqrt{1-x^2}$. La altura es $2|x|\sqrt{1-x^2}$ y, por simetría:
$$A=2\int_{-1}^{1}|x|\sqrt{1-x^2}dx
=4\int_0^1x\sqrt{1-x^2}dx
=4\left[-\frac13(1-x^2)^{3/2}\right]_0^1=\boxed{\frac43}.$$
**Verificación.** Integral de área evaluada con SymPy: OK.

### D-15g · Fuente: ítem 15g, D, p. 4
**Ejercicio.** Área del segmento entre la recta $x=3$ y el círculo $x^2+y^2=25$.

**Solución.** Para el segmento $3\leq x\leq5$, la altura vertical es $2\sqrt{25-x^2}$:
$$A=2\int_3^5\sqrt{25-x^2}dx
=\left[x\sqrt{25-x^2}+25\arcsin\frac x5\right]_3^5
=\boxed{25\arccos\frac35-12}.$$
**Verificación.** Integración exacta con SymPy: $A\approx11.18238045$, OK.

### D-15h · Fuente: ítem 15h, D, p. 4
**Ejercicio.** Área de la intersección de $x^2+y^2=4$ y $x^2+y^2=4x$.

**Solución.** Restando ecuaciones, los puntos comunes cumplen $x=1$, de donde $y=\pm\sqrt3$. Integrando horizontalmente, el ancho de la intersección es $2\sqrt{4-y^2}-2$:
$$A=\int_{-\sqrt3}^{\sqrt3}(2\sqrt{4-y^2}-2)dy
=\boxed{\frac{8\pi}{3}-2\sqrt3}.$$
**Verificación.** Integración exacta con SymPy: $A\approx4.91347879$, OK.

### D-15i · Fuente: ítem 15i, D, p. 4
**Ejercicio recuperado.** «Las funciones $e^x$ y $e^{-x}$».

**Estado: descartado: enunciado sin región finita delimitada.** El texto es legible, pero esas dos curvas por sí solas, sin rectas u otras fronteras, no encierran un área finita. No se añadieron límites ni condiciones que no estén en el escaneo.

### D-15j · Fuente: ítem 15j, D, p. 4
**Ejercicio.** Área dentro de $y=25-x^2$, $256x=3y^2$ y $16y=9x^2$.

**Solución.** En el primer cuadrante, los vértices de la región son $(3,16)$, $(4,9)$ y $(x_B,16/\sqrt3)$, donde $x_B=16/(3\sqrt[4]3)$ resulta de intersectar $x=3y^2/256$ con $y=9x^2/16$. La rama positiva de $256x=3y^2$ es $y=16\sqrt{x/3}$. Separamos en $x=4$:
$$A=\int_3^4\left(16\sqrt{\frac x3}-(25-x^2)\right)dx
+\int_4^{x_B}\left(16\sqrt{\frac x3}-\frac{9x^2}{16}\right)dx.$$
Evaluando,
$$\boxed{A=-\frac{98}{3}-\frac{256\sqrt[4]3}{27}+\frac{2048\,3^{5/8}}{81}\approx5.094549278}.$$
**Verificación.** SymPy calculó ambas integrales y simplificó su suma al valor anterior: OK.

## 8. Más áreas bajo curvas

### D-16a · Fuente: ítem 16a, D, p. 4
**Ejercicio.** Área entre $y=5x-x^2$ e $y=x$.

**Solución.** La diferencia es $4x-x^2=x(4-x)$, con intersecciones $x=0,4$:
$$A=\int_0^4(4x-x^2)dx=\left[2x^2-\frac{x^3}{3}\right]_0^4
=\boxed{\frac{32}{3}}.$$
**Verificación.** Integral de área evaluada con SymPy: OK.

### D-16b · Fuente: ítem 16b, D, p. 4
**Ejercicio.** Área delimitada por $y=\sqrt{x+2}$, $y=1/(x+1)$ y $x=2$.

**Solución.** La intersección de las curvas satisface $(x+1)^2(x+2)=1$, o $x^3+4x^2+5x+1=0$. Sea $\alpha$ su única raíz en $(-1,2)$: $\alpha\approx-0.2451223338$. En $[\alpha,2]$, $\sqrt{x+2}\geq1/(x+1)$; por tanto
$$A=\int_\alpha^2\left(\sqrt{x+2}-\frac1{x+1}\right)dx
=\left[\frac23(x+2)^{3/2}-\ln(x+1)\right]_\alpha^2.$$
Así
$$\boxed{A=\frac{16}{3}-\ln3-\frac23(\alpha+2)^{3/2}+\ln(\alpha+1)\approx2.403709499}.$$
**Verificación.** SymPy resolvió la raíz real admisible y evaluó la integral definida: OK.

### D-16c · Fuente: ítem 16c, D, p. 4
**Ejercicio.** Área entre $x=y^2-2$, $x=e^y$, $y=1$ e $y=-1$.

**Solución.** En $[-1,1]$, $e^y\geq y^2-2$, así que el ancho horizontal es $e^y-y^2+2$:
$$A=\int_{-1}^{1}(e^y-y^2+2)dy
=\left[e^y-\frac{y^3}{3}+2y\right]_{-1}^{1}
=\boxed{e-e^{-1}+\frac{10}{3}}.$$
**Verificación.** Integral de área evaluada con SymPy: OK.

### D-16d · Fuente: ítem 16d, D, p. 4
**Ejercicio.** Área entre $x=y^2-4y$ y $x=2y-y^2$.

**Solución.** La diferencia horizontal derecha menos izquierda es $(2y-y^2)-(y^2-4y)=6y-2y^2=2y(3-y)$; las curvas se cortan en $y=0,3$:
$$A=\int_0^3(6y-2y^2)dy=\left[3y^2-\frac23y^3\right]_0^3
=\boxed9.$$
**Verificación.** Integral de área evaluada con SymPy: OK.

## Resumen de recuperación y verificación

| PDF y página | Ítems recuperados para el banco | Verificados con SymPy | Observación |
|---|---:|---:|---|
| I, p. 1 | 0 | 0 | Portada |
| I, p. 2 | 0 | 0 | OCR: [ilegible]; no se infirió contenido |
| I, pp. 3–4 | 17 | **17** | 5a–i, 6a–f, 7 y 8; el enunciado 8 continúa en p. 4 |
| D, p. 1 | 0 | 0 | Portada |
| D, p. 2 | 0 | 0 | OCR: [ilegible]; no se infirió contenido |
| D, p. 3 | 30 | **30** | 6a–e (5), 7a–h (8), 8a–f (6), 10a–k (11) |
| D, p. 4 | 14 | **13** | 15a–j y 16a–d; 15i descartado por región no delimitada |
| **Total** | **61** | **60** | **1 descartado, 0 verificaciones fallidas** |

**Trazabilidad y auditoría.** Las transcripciones por página están en `ocr_banco/{indef,def}-N.txt`; los checkpoints incrementales, en `ocr_banco/notas-parciales.md`. El script reproducible es `ocr_banco/verificar.py` y su salida completa está en `ocr_banco/verificacion.md`.
