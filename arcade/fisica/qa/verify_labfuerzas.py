#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Verificación sympy de los escenarios Apolo + spot-check de problemas del profe portados."""
import sympy as sp

print("=== ESCENARIO APOLO 1: módulo lunar en llano lunar (reposo) ===")
m, gL = sp.symbols('m g_L', positive=True)
m_val, gL_val = 2500, sp.Rational(162, 100)
WL = m_val * gL_val
print(f"W_L = m*g_L = 2500 * 1.62 = {float(WL)} N")
assert WL == 4050, WL
N = sp.symbols('N', positive=True)
eq = sp.Eq(N - WL, 0)
sol = sp.solve(eq, N)[0]
print(f"ΣFy=0 -> N = {float(sol)} N  (N = W_L, equilibrio vertical)")
assert sol == 4050
# trampa: peso con g terrestre
W_err = 2500 * sp.Rational(98, 10)
print(f"Trampa g=9.8: W_erroneo = {float(W_err)} N (= x{float(W_err/WL):.3f} del correcto) -> NO va en el DCL lunar")

print()
print("=== ESCENARIO APOLO 2: herramienta en reposo relativo dentro de cabina orbital ===")
g, R, h = sp.symbols('g R h', positive=True)
# gravedad local a 400 km (ISS)
g_h = g * R**2 / (R + h)**2
# condición de órbita circular: la aceleración centrípeta la da la gravedad local
# a_c = g_h. Newton (2ª ley) sobre la herramienta, eje hacia la Tierra:
#   m*g_h - N_contacto = m*a_c   con a_c = g_h  (caída libre orbital)
mt, Nc, ac = sp.symbols('m_t N_c a_c', positive=True)
newton = sp.Eq(mt * g_h - Nc, mt * ac)
solN = sp.solve(newton, Nc)[0].subs(ac, g_h)
print(f"N_contacto = m*(g_h - a_c) con a_c = g_h  ->  N = {sp.simplify(solN)}")
assert sp.simplify(solN) == 0
print("=> En el marco de la cabina (caída libre): N=0, banda sin tensar T=0, sin superficies de contacto.")
print("=> DCL correcto en la cabina = VACÍO (microgravedad). La gravedad NO es cero (g_h!=0) pero")
print("   cabina y herramienta caen juntas: no hay ninguna fuerza que equilibrar/dibujar en el marco cabina.")
g_h_val = float(g_h.subs({g: 9.81, R: 6371e3, h: 400e3}))
print(f"   (g a 400 km = {g_h_val:.2f} m/s2 — lejos de cero: la trampa 'gravedad cero' también es falsa)")

print()
print("=== SPOT-CHECK problemas del profe (portados SIN alterar) ===")
# Problema 1: caja 20 kg, F=60N a 30°, mu_s=0.45
mg = 20 * 9.8
Fx, Fy = 60 * sp.cos(sp.rad(30)), 60 * sp.sin(sp.rad(30))
N1 = mg - Fy
f1 = Fx  # equilibrio horizontal, no se mueve
fmax = sp.Rational(45, 100) * N1
print(f"caja: N = {float(N1):.1f} (guía dice 166) | f = {float(f1):.1f} (guía 52) | f_max={float(fmax):.1f} > f OK")
assert abs(float(N1) - 166) < 1 and abs(float(f1) - 52) < 1 and fmax > f1
# Problema 3: plano inclinado 30°, cuerda paralela
W = 10 * 9.8
Np = W * sp.cos(sp.rad(30)); T = W * sp.sin(sp.rad(30))
print(f"plano: N = {float(Np):.1f} (guía 84.9) | T = {float(T):.1f} (guía 49)")
assert abs(float(Np) - 84.9) < 0.1 and abs(float(T) - 49) < 0.01
# Problema 5: escalera 5m 150N, pared lisa, 60° con suelo, mu=0.40
L, Wl, mu = 5, 150, sp.Rational(40, 100)
# torques respecto a base: Np*(L sin60) = W*(L/2 cos60)  -> Np = W cos60/(2 sin60)
Np_l = Wl * sp.cos(sp.rad(60)) / (2 * sp.sin(sp.rad(60)))
Ns = Wl  # vertical: Ns = W (pared lisa, sin roce vertical)
f_l = Np_l
print(f"escalera: Np = {float(Np_l):.1f} (guía 43.3) | Ns = {float(Ns)} (guía 150) | f = {float(f_l):.1f} (guía 43.3)")
assert abs(float(Np_l) - 43.3) < 0.1
# problema 6: bloques 6+4 kg, mu=0.30, F empuja m1; sobre m2: R y f2
# a = F/(m1+m2); sobre m2: R - f2 = m2 a ; N2=m2 g; f2=mu N2
m2, mu2, g2 = 4, sp.Rational(30, 100), 9.8
N2 = m2 * g2; f2 = mu2 * N2
print(f"bloques: N2 = {float(N2)} (guía 39.2) | f2 = {float(f2)} (guía 11.8) | W2 = {float(N2)} OK")
assert abs(float(N2) - 39.2) < 0.01 and abs(float(f2) - 11.8) < 0.05  # guía redondea 11.76->11.8
# problema saco nudo: T1 60°, T2 25° con vertical, W=325 — sistema 2x2 resuelto en floats
# (evita sp.solve transcendental lento): T1 s60 - T2 s25 = 0 ; T1 c60 + T2 c25 = 325
import math
s60, c60 = math.sin(math.radians(60)), math.cos(math.radians(60))
s25, c25 = math.sin(math.radians(25)), math.cos(math.radians(25))
# de la 1a: T1 = T2 s25/s60 ; sust: T2 (s25 c60/s60 + c25) = 325
T2v = 325 / (s25 * c60 / s60 + c25)
T1v = T2v * s25 / s60
print(f"nudo: T1={T1v:.1f} (guía 295.7) T2={T2v:.1f} (guía 163.1)")
assert abs(T1v - 295.7) < 0.2 and abs(T2v - 163.1) < 0.2

print()
print("TODO VERDE — física de los 2 escenarios Apolo y spot-check del profe confirmados.")
