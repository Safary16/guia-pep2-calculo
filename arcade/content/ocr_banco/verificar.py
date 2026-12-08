#!/usr/bin/env python3
"""Verificación reproducible del banco OCR PEP2. Sale con error ante cualquier discrepancia."""
import sympy as s
from pathlib import Path

x, t, u, y = s.symbols('x t u y', real=True)
a = s.symbols('a', positive=True)
z = s.symbols('z', real=True)
results=[]

def ok(i, detail='OK'):
    results.append((i, detail)); print(f'OK {i}: {detail}')

def zero(expr):
    expr=s.expand_trig(expr)
    for fn in (lambda q:s.simplify(q), lambda q:s.trigsimp(q), lambda q:s.simplify(s.expand(q))):
        try:
            expr=fn(expr)
            if expr==0: return True
        except Exception: pass
    return expr==0

def prim(i,v,f,F):
    d=zero(s.diff(F,v)-f)
    assert d, f'{i}: derivada no coincide: {s.simplify(s.diff(F,v)-f)}'
    ok(i,'primitiva verificada por derivación')

def definite(i,v,f,lo,hi,val):
    got=s.integrate(f,(v,lo,hi))
    assert zero(got-val) or abs(float(s.N(got-val)))<1e-10, f'{i}: {got} != {val}'
    ok(i,f'integral = {got}')

# Indefinidas por sustitución y partes.
prim('I-5a',x,2*(2*x+4)**5,(2*x+4)**6/6)
prim('I-5b',x,2*x/(x*x+5)**4,-1/(3*(x*x+5)**3))
prim('I-5c',x,1/s.sqrt(5*x+8),2*s.sqrt(5*x+8)/5)
prim('I-5d',t,9*t*t/s.sqrt(1-t**3),-6*s.sqrt(1-t**3))
prim('I-5e',x,s.sqrt(x)*s.sin(x**s.Rational(3,2)-1),-2*s.cos(x**s.Rational(3,2)-1)/3)
prim('I-5f',x,s.cos(1/x)**2/x**2,-1/(2*x)-s.sin(2/x)/4)
prim('I-5g',x,x*s.exp(x*x),s.exp(x*x)/2)
prim('I-5h',t,s.sin(t)*s.exp(s.cos(t)),-s.exp(s.cos(t)))
prim('I-5i',x,x*s.sqrt(x*x+4),(x*x+4)**s.Rational(3,2)/3)
prim('I-6a',x,(1-x)*s.exp(x),(2-x)*s.exp(x))
prim('I-6b',x,s.log(x),x*s.log(x)-x)
prim('I-6c',x,x*x*s.log(x),x**3*s.log(x)/3-x**3/9)
prim('I-6d',x,(3-2*x)*s.exp(-x),(2*x-1)*s.exp(-x))
prim('I-6e',x,2*x*s.exp(3*x),(2*x/s.Integer(3)-s.Rational(2,9))*s.exp(3*x))
prim('I-6f',x,s.exp(x)*s.sin(x),s.exp(x)*(s.sin(x)-s.cos(x))/2)
F7=2*x**s.Rational(3,2)-50
assert zero(s.diff(F7,x)-3*s.sqrt(x)) and F7.subs(x,9)==4
ok('I-7','derivada y condición inicial')
S8=3-3*s.cos(2*t)
assert zero(s.diff(S8,t)-6*s.sin(2*t)) and S8.subs(t,0)==0 and S8.subs(t,s.pi/2)==6
ok('I-8','derivada, condición inicial y valor final')

# Integrales definidas.
definite('D-6a',u,(1-u)*s.sqrt(u),1,4,-s.Rational(116,15))
definite('D-6b',x,x*(1-s.sqrt(x))**2,0,1,s.Rational(1,30))
definite('D-6c',x,x**3/(x*x+x+1),-s.Rational(1,2),0,s.pi/(3*s.sqrt(3))-s.Rational(5,8))
definite('D-6d',z,s.sin(z/2),0,2*s.pi,4)
definite('D-6e',x,s.sqrt(2*x+3),3,11,s.Rational(98,3))
definite('D-7a',x,x*x*(1+2*x**3)**5,0,1,s.Rational(182,9))
definite('D-7b',x,x*s.cos(x*x),0,s.sqrt(s.pi),0)
definite('D-7c',t,s.csc(s.pi*t)*s.cot(s.pi*t),s.Rational(1,6),s.Rational(1,2),1/s.pi)
definite('D-7d',x,x*x*s.sin(x)/(1+x*x),-s.pi/2,s.pi/2,0)
definite('D-7e',x,s.cos(x)*s.sin(s.sin(x)),0,s.pi/2,1-s.cos(1))
definite('D-7f',x,x*s.sqrt(x*x+a*a),0,a,a**3*(2*s.sqrt(2)-1)/3)
definite('D-7g',x,(2-x)/(4*x*x+4*x-3),1,2,(3*s.log(3)+7*s.log(5)-7*s.log(7))/16)
definite('D-7h',x,x*x-s.Abs(x-1),0,2,s.Rational(5,3))

# Acotaciones del teorema de comparación y valor de control.
def bounded(i,f,lo,hi,lower,upper):
    val=s.integrate(f,(x,lo,hi)); nv=float(s.N(val))
    assert float(s.N(lower))-1e-12<=nv<=float(s.N(upper))+1e-12, (i,val,lower,upper)
    ok(i,f'valor {val} ≈ {nv:.10g}, dentro de [{lower}, {upper}]')
bounded('D-8a',1/x,1,2,s.Rational(1,2),1)
bounded('D-8b',s.sqrt(x**3+1),0,2,2,6)
bounded('D-8c',s.tan(x),s.pi/4,s.pi/3,s.pi/12,s.sqrt(3)*s.pi/12)
bounded('D-8d',x**3-3*x+3,0,2,2,10)
bounded('D-8e',x*s.exp(-x),0,2,0,2/s.exp(1))
bounded('D-8f',s.sin(x)**2,s.pi/4,3*s.pi/4,s.pi/4,s.pi/2)

definite('D-10a',x,x**5,-1,3,s.Rational(364,3))
definite('D-10b',y,1+3*y-y*y,0,4,s.Rational(20,3))
definite('D-10c',x,s.cbrt(x),1,8,s.Rational(45,4))
definite('D-10d',t,3/t**4,1,2,s.Rational(7,8))
definite('D-10e',z,s.cos(z),s.pi,2*s.pi,0)
definite('D-10f',x,1/s.sqrt(x),1,4,2)
definite('D-10g',t,s.sec(t)**2,0,s.pi/4,1)
definite('D-10h',x,3+x*s.sqrt(x),0,1,s.Rational(17,5))
definite('D-10i',x,10**x,0,1,9/s.log(10))
definite('D-10j',t,4/(t*t+1),0,1,s.pi)
definite('D-10k',u,(4+u*u)/u**3,1,2,s.Rational(3,2)+s.log(2))

# Áreas: se comprueba la integral de área y, cuando es directa, el valor simbólico.
def area(i,integral,val):
    assert zero(integral-val) or abs(float(s.N(integral-val)))<1e-9, f'{i}: {integral} != {val}'
    assert float(s.N(val))>=0
    ok(i,f'área = {val} ≈ {s.N(val,12)}')
area('D-15a',s.integrate(4*x-x*x,(x,0,4)),s.Rational(32,3))
area('D-15b',s.integrate(8+2*y-y*y,(y,-1,3)),s.Rational(92,3))
area('D-15c',s.integrate(x**3-6*x*x+8*x,(x,0,2))-s.integrate(x**3-6*x*x+8*x,(x,2,4)),8)
area('D-15d',s.integrate(4-y*y,(y,-2,2)),s.Rational(32,3))
area('D-15e',s.integrate(8*x-2*x*x,(x,0,4)),s.Rational(64,3))
area('D-15f',4*s.integrate(x*s.sqrt(1-x*x),(x,0,1)),s.Rational(4,3))
area('D-15g',2*s.integrate(s.sqrt(25-x*x),(x,3,5)),25*s.acos(s.Rational(3,5))-12)
area('D-15h',s.integrate(2*s.sqrt(4-y*y)-2,(y,-s.sqrt(3),s.sqrt(3))),8*s.pi/3-2*s.sqrt(3))
xb=16/(3*s.root(3,4))
Aj=s.integrate(16*s.sqrt(x/3)-(25-x*x),(x,3,4))+s.integrate(16*s.sqrt(x/3)-9*x*x/16,(x,4,xb))
area('D-15j',Aj,-s.Rational(98,3)-256*s.root(3,4)/27+2048*3**s.Rational(5,8)/81)
area('D-16a',s.integrate(4*x-x*x,(x,0,4)),s.Rational(32,3))
poly=x**3+4*x*x+5*x+1
roots=s.real_roots(poly)
alpha=[r for r in roots if r>-1][0]
Ab=16*s.Rational(1,3)-s.log(3)-2*(alpha+2)**s.Rational(3,2)/3+s.log(alpha+1)
area('D-16b',s.integrate(s.sqrt(x+2)-1/(x+1),(x,alpha,2)),Ab)
area('D-16c',s.integrate(s.exp(y)-(y*y-2),(y,-1,1)),s.exp(1)-s.exp(-1)+s.Rational(10,3))
area('D-16d',s.integrate(6*y-2*y*y,(y,0,3)),9)

report=['# Verificación SymPy','',f'Total de ejercicios resueltos y verificados: **{len(results)}**.','', 'D-15i quedó descartado porque las dos exponenciales, sin fronteras adicionales, no delimitan un área finita.','']
report += [f'- {i}: {d}' for i,d in results]
Path(__file__).with_name('verificacion.md').write_text('\n'.join(report)+'\n')
print(f'\nTOTAL: {len(results)} verificados; 0 fallos.')
