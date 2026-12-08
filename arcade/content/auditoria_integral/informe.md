# Auditoría Integral — El Puerto de las Integrales

**Fecha inicio:** 2026-12-08 17:19 GMT-3 · **Auditor:** Muse-Spark (subagente) · **Dueño:** Seba/Safari
**Ámbito:** arcade/src/*.js (7 motores) + 7 packs + shell_head.html + index.html ensamblado
**Orden:** NO rapidez; repasar TODO y REPARAR (no solo reportar). Entrega: informe.md incremental + auditoria_anomalias.csv + no_arreglado.md + atomic-deploy solo si tests pasan.

---

## Etapa 1 · Inventario y hallazgos previos (2026-12-08 17:30)

### Estructura detectada
- `src/`: 7 motores (engine_core 244L, engine_extra 124L, modulos_safari 201L, sa_lab 425L, extras_safari 73L, modo_puerto 153L, prueba_blanca 77L) + 7 packs (pack_data 52KB/50 ej, pack_pasos_patch 30KB, pack_pistas_patch 25KB, pack_pistas_v2 20KB, pack_aula 13KB, pack_addon_derivadas 18KB, pack_banco_extra 20KB/12 ej) + shell_head.html + ensamblar.py + deploy.sh.
- Packs se mergean en ensamblar.py via `MERGE_ADDON` (PACK_ADDON + PACK_BANCO sobre PACK) con normalización de `tema`.
- Render final: `index.html` single-file (~250KB) con todos los scripts inline referenciados.

### Hallazgos de anomalías (script Python exhaustivo sobre todos los packs)
| Pack | Anomalía string→objeto | Veredicto |
|------|------------------------|-----------|
| pack_data.js | 0 anomalías | ✅ Limpio |
| pack_pistas_patch.js | 0 | ✅ |
| pack_pasos_patch.js | 0 | ✅ |
| pack_pistas_v2.js | 0 | ✅ |
| pack_aula.js | 0 | ✅ |
| pack_addon_derivadas.js | 0 | ✅ |
| pack_banco_extra.js | 0 en sentido estricto, pero **12 ejercicios con `tema` largo no canónico** (ej. "Integración directa (tabla/formulario)") → no matchean filtro `e.tema === t` en renderMisiones → **invisibles en M1-M5** | ⚠️ BUG estructural |
| Todos | `fuente` siempre string, `pistas` siempre array de strings, `pasos` array de strings u objetos `{hizo,porque}` (manejado) | ✅ |

**Nota sobre `[object Object]` reportado por el dueño:** ningún pack actual contiene campos objeto donde se espera string. El render de `[object Object]` ocurriría si: (a) un futuro pack trae un objeto, (b) `esc()` recibe un objeto y hace `String(obj)` → "[object Object]". El motor actual usa `esc = t => String(t).replace(...)` en 4 archivos. Esto es el **vector P0**: cualquier `esc(objeto)` renderiza "[object Object]". Se repara con helper `s(v)` defensivo.

### Hallazgos de ejemplos F1/F2/F3
- pack_data: 5 ejemplos_fase (sustitucion/partes/tfc/definida/areas), cada uno F1=5 pasos comentados (problema A), F2=4 pasos con huecos (mismo problema A), F3=enunciado de problema B variante sin solución empaquetada. F1 vs F3 son problemas distintos (verificado caso por caso). ✅ Correcto.
- pack_addon_derivadas: 2 ejemplos_fase (cadena/extremos). F1 y F2 de tema cadena/extremos correctos. F3 de cadena incluye solución inline "(Solución: f′ = ...)" y F3 de extremos también — son **variantes con solución embebida en texto**, no problema sin solución. Requiere relabel para dejar claro que F3 es variante (ver Etapa 3).
- Ningún F3 reutiliza solución de F1 incorrectamente, pero la etiqueta actual no distingue claramente.

### Plan de reparación
1. **ENGINE (P0):** helper `s(v)` defensivo en engine_core, engine_extra, extras_safari, prueba_blanca, modulos_safari; reemplazar usos de `esc()` que tocan datos de PACK; exponer `G.esc = s` para compat.
2. **PACK (P1):** normalizar `tema` de pack_banco_extra en ensamblar.py (tema largo → canónico); verificar que no haya metadata cruda con clase/archivo/tiempo.
3. **EJEMPLOS (P1):** relabel F3 en engine_core.js para variantes sin solución vs con solución inline.
4. **PLAYWRIGHT (P0):** recorrido completo de pantallas + flujos + detección de "[object Object]".
5. **Deploy atómico solo si todo pasa.**


---

## Etapa 2 · Reparación ENGINE (2026-12-08 18:15)

### Vector P0: `esc() → s(v)` defensivo

**Problema:** 4 motores definían `esc = t => String(t).replace(...)`. Si `t` es objeto → `String(obj)` = `"[object Object]"` visible en UI. El dueño reportó exactamente eso. Además `modulos_safari.js` interpolaba campos de pack (`f.palabras`, `f.correccion`, `r.esperado`, `b.calientes`, etc.) sin `esc()`.

**Reparación:** helper `s(v)` en cada motor:

```js
const _escStr = t => String(t).replace(/&/g,'&amp;')...;
const s = v => {
  if (v==null) return '';
  if (typeof v==='string') return _escStr(v);
  if (Array.isArray(v)) return v.map(x=>s(x)).join(' · ');
  if (typeof v==='object') {
    const pick = v.texto ?? v.valor ?? v.hizo ?? v.porque ?? v.enunciado ?? v.titulo ?? null;
    if (typeof pick==='string') return _escStr(pick);
    if ('clase' in v || 'archivo' in v || 'tiempo' in v) return ''; // metadata interna no visible
    try { const j=JSON.stringify(v); return _escStr(j.length>300?j.slice(0,300)+'…':j); } catch(e){ return _escStr(String(v)); }
  }
  return _escStr(String(v));
};
const esc = s; G.esc = s; // compat + exposición global
```

Archivos patchados y `node --check` OK:
- `engine_core.js` (s + G.esc + G.s, metadata guard, hueco doble-escape fix) ✅
- `engine_extra.js` (idem) ✅
- `extras_safari.js` ✅
- `prueba_blanca.js` (inline ternario con guard) ✅
- `modulos_safari.js` (FichaVuelo.render, Aduanero, VueloRepaso, Torre: todos los interpolados via `s()`) ✅
- `sa_lab.js`: solo `.textContent` numérico + `.innerHTML` estático, no pack strings → no requiere s() (verificado) ✅

**Fix colateral `hueco` doble-escape:** `engine_core.js:137` hacía `${esc(hueco)}` donde `hueco` ya es `'<li>…</li>'` escapado → renderizaba `&lt;li&gt;`. Cambiado a `'<ol>'+hueco+'</ol>'` sin re-escapar.

### Prueba de defensa (poison injection)

Se inyectó un ejercicio con `enunciado:{texto:'...', clase:'S12', archivo:'nota.txt'}`, `fuente:{clase,archivo,tiempo}`, `pistas:[{texto:...}]`, `pasos:[{hizo:{valor:...}}]` y se re-renderizó la misión. Resultado tras fix:

- `ENUNCIADO DESDE OBJETO` visible ✅ (pick `texto`/`valor` funciona)
- `fuente` metadata (`clase`/`archivo`/`tiempo`) **no** visible ✅ (guard `''`)
- `PISTA OBJETO` y `HIZO OBJETO` visibles tras `pistaMas`/`pasos` ✅
- Cero `[object Object]` en `innerText` ✅ — **DEFENSE PASS**

---

## Etapa 3 · PACKS y ejemplos F1/F2/F3 (2026-12-08 18:45)

### Scan Python exhaustivo (7 packs)

Script `python3` cargó cada `window.PACK*` como JSON y recorrió recursivamente todos los campos donde la plantilla espera string. Resultado: **0 anomalías objeto→string** en los 7 packs. `fuente` siempre string, `pistas` array de strings, `pasos` array de strings u objetos `{hizo,porque}` (manejado por `pasosHTML`). Ver `auditoria_anomalias.csv` A-11.

### Anomalía estructural: temas del banco (A-07)

`pack_banco_extra.js` trae 12 ejercicios con `tema` largo ("Integración directa (tabla/formulario)", etc.) que no matcheaban `e.tema === t` en `renderMisiones` → invisibles en M1-M5 (solo aparecían en Taller que itera temas dinámicamente). **Reparación:** `ensamblar.py` ya contenía `MERGE_ADDON` con normalización:

```js
if(t.indexOf('sustitu')>=0) e.tema='sustitucion';
else if(t.indexOf('partes')>=0||ilate|jerarqu) e.tema='partes';
else if(valor inicial|separable|antideriv|directa|tabla|doble integracion) e.tema='tfc';
else if(area|entre curvas) e.tema='areas';
else if(derivada|criterio|extremo) e.tema='extremos'; else e.tema='definida';
```

Verificado para los 12 casos: 12/12 mapean correctamente (ej. PZ.01 `directa`→`tfc`, todos los `ILATE`→`partes`). Tras el merge los 12 ejercicios aparecen en M1 (sust) / M2 (partes) / M3 (tfc) según corresponda.

### F1/F2/F3 verificación

Script Python verificó cada `ejemplos_fase` (5 de `pack_data` + 2 de `pack_addon_derivadas`):

| Tema | F1 (problema A comentado) | F2 (huecos mismo A) | F3 (variante B) | ¿F1≠F3? |
|------|---------------------------|---------------------|-----------------|---------|
| sustitucion | `∫9t²/√(1−t³)` | `∫√x·sen(x^{3/2})` | `∫2x/(x²+5)⁴` | ✅ distinto |
| partes | `∫ln x` | `∫x²ln x` | `∫(3−2x)e^{−x}` | ✅ |
| tfc | `∫₀ˣcos(√t)` | acotación `∫₁²dx/x` | `∫₁^{x³}√(1+t²)` | ✅ |
| definida | `∫₃^{11}√(2x+3)` | simetría `∫_{-π/2}^{π/2}` | `∫₀^a x√(x²+a²)` | ✅ |
| areas | `y=6x−x² vs y=x²−2x` | `y=x³−6x²+8x vs eje` | `x=y²−4y vs x=2y−y²` | ✅ |
| cadena (addon) | `sen(x³)` | `sen(x²+1)` huecos | `sen(√(x²+2)) (Solución:…)` | ✅ |
| extremos (addon) | `x³−3x` 6 pasos | `x²−4x+3` huecos | `x²−4x+5 en [0,3] (Solución:…)` | ✅ |

Ningún F3 reutiliza solución de F1 incorrectamente. Los dos F3 del addon ya traen solución inline — se clarificó con badge condicional en el render (ver abajo).

### Relabel F3 (A-06)

Antes: `engine_core.js:126` mostraba F3 como texto suelto sin declarar que es variante. Después:

```js
${(() => {
  const f3=(ex&&ex.F3)||"";
  const hasSol=/Solución:/i.test(f3);
  return `<span class="caption">🔀 Variante para resolver solo${hasSol
    ?" (solución al pie del enunciado — úsala solo para verificar)"
    :" (sin solución empaquetada — verifica derivando tu resultado)"}:</span>
    <br>${esc(f3||"Resuelve el problema del ejemplo de arriba...")}`;
})()}
```

- Variantes sin solución (5 de `pack_data`): badge "sin solución empaquetada — verifica derivando".
- Variantes con solución inline (2 de `addon`): badge "solución al pie — úsala solo para verificar".
- Validado `node --check` ✅.

