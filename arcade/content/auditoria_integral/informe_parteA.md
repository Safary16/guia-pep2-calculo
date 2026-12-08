# Auditoría PARTE A — Saneamiento de datos de packs (El Puerto de las Integrales)

**Fecha:** 2026-12-08 18:11–18:55 GMT-3 · **Auditor:** subagente "Parte A" (MiMo · blablador/alias-huge)
**Ámbito:** `arcade/src/pack_*.js` (data, addon_derivadas, banco_extra, pistas, pistas_v2, aula, pasos) + `engine_core.js`
**Síntoma del dueño:** `[object Object]` visible + metadata cruda de packs en pantalla.
**Método:** script Python incremental (`parteA_sanea.py`, 3 tandas); jamás un mensaje gigante.

---

## Paso 1 · Auditoría PRE — `parteA_sanea.py audit` → `auditoria_anomalias.csv`

El script carga **TODOS** los packs (`window.PACK* = {...}` extraído por llaves balanceadas y validado con `json.loads`), recorre recursivamente **todos** los objetos y marca toda clave de plantilla `enunciado, resp, resp_alt, pistas, pasos, leccion, patron, motivo, idea, formal, ejemplo, senal, errores, fuente, estrategia_para_la_prueba, briefing, concepto, recuperacion, trampas, recuadro…` cuyo valor es **Object o Array no plano**. CSV: `id, campo, tipo, muestra`.

| Pack | Variable | Anomalías PRE | Veredicto |
|---|---|---|---|
| pack_data.js | PACK | 0 | plano ✅ |
| pack.js | PACK | 0 | plano ✅ (espejo idéntico de pack_data) |
| pack_addon_derivadas.js | PACK_ADDON | 0 | plano ✅ |
| pack_banco_extra.js | PACK_BANCO | **12** | `pasos: [{hizo,porque,…}]` en PZ.01–PZ.12 |
| pack_pasos_patch.js | PACK_PASOS | **62** | `pasos: [{hizo,porque}]` en 62 ids |
| pack_pistas_patch.js | PACK_PISTAS | 0 | plano ✅ |
| pack_pistas_v2.js | PACK_PISTAS_V2 | 0 | plano ✅ |
| pack_aula.js | PACK_AULA | 0 | plano ✅ |
| **TOTAL** | | **74** | PRE **> 0** ✅ |

> **Nota de convivencia:** el `auditoria_anomalias.csv` previo (otro formato, del auditor "Muse") quedó preservado como `auditoria_anomalias_previa_muse.csv`. El CSV de esta Parte A ocupa el nombre canónico pedido.

Causa raíz de lo que vio el dueño: los arrays `pasos` del banco-minado y del patch de pasos venían como objetos `{hizo,porque}` y al renderizarse por plantillas que esperaban strings se filtraba **metadata cruda** tipo `(clase 11, 06:16–06:29)`, `(07:18–07:25)`; y cualquier objeto sin `.hizo/.texto/...` caía a `JSON.stringify` crudo o `[object Object]`.

---

## Paso 2 · REPARACIÓN en los archivos pack — `parteA_sanea.py reparar`

**Regla de aplanado (única, `limpio()` — idéntica a `G.limpio`):**
- objeto → se eliminan claves metadata `clase/tiempo/archivo`; si hay `hizo`+`porque` → `"hizo …por qué: porque"`; si hay claves priorizadas `texto/valor/hizo/porque/enunciado` → join `' · '` de las presentes; si no → join `' · '` recursivo del resto.
- array no plano → cada elemento aplanado con la misma regla (los campos que las plantillas **iteran** — `pasos`, `pistas`, `resp_alt`, `trampas`, `recuperacion`, `errores`, `solucion`, `corregido` — conservan array **plano** de strings; los campos escalares quedan en un string con join `' · '`).
- string → se le **elimina la metadata embebida que no debe verse**: `(clase 11, 06:16–06:29)`, `(07:18–07:25)`, `(\d{1,2}:\d{2}–\d{1,2}:\d{2})`, `(\…\.pdf/archivo/sección\…)`.

**Archivos reparados (2); el resto quedó intacto sin anomalías:**

| Archivo | Reparos | node --check | json.loads literal |
|---|---|---|---|
| pack_banco_extra.js | 12 | OK | OK |
| pack_pasos_patch.js | 62 | OK | OK |

Ejemplo antes → después:
- antes: `pasos: [{"hizo":"Pensó la integral como…","porque":"La clase parte de que integral y derivada son inversas (clase 11, 06:16–06:29)"}]`
- después: `pasos: ["Pensó la integral como… …por qué: La clase parte de que integral y derivada son inversas"]`
- y `["Aplica linealidad: ∫x³dx = x⁴/4 …por qué: Linealidad permite separar sumas y constantes afuera", …]`

---

## Paso 3 · `engine_core.js` — helper exclusivo `G.limpio(v)` ANTES de las plantillas + retrofit

- `G.limpio` se define antes de toda plantilla (aulaHTML/ejemplosHTML/ejHTML/pasosHTML/…), con el **mismo contrato** que `limpio()` de Python (incluida la limpieza de metadata clase/tiempo/archivo y el priorizado `.texto/.valor/.hizo/.porque/.enunciado`).
- `s(v)` (escapador) ahora delega el aplanado a `G.limpio(v)` para no duplicar lógica (helper exclusivo); los **strings** se escapan sin tocar (así horas de turno `08:00-08:40` del protocolo NO se pierden — verificado).
- **Retrofit de llamadas con campos de pack** para pasar por `G.limpio`:
  - `enunciado`: `G.ejHTML`, `G.microHTML`, `FichaVuelo.add(item: G.limpio(e.enunciado).slice(0,60))`
  - `resp`: `G.microHTML`, y `G.verificar` aplana `resp`/`resp_alt` antes de `G.ok`
  - `pistas`: `G.pistaMas` (tolerante a string o array)
  - `pasos`: `G.pasosHTML` (acepta string plano actual o el legado `{hizo,porque}`)
  - `leccion` (y `patron`): `G.leccionHTML`
  - `motivo`: `G.aulaHTML`

**Prueba unitaria de `G.limpio` en node** (motor cargado con stub de DOM): 11/11 PASS — objeto con metadata → texto limpio; `{hizo,porque}` con reloj → `"… …por qué: …"`; objeto puro de metadata → `''`; array con objetos → `' · '`; anidado recursivo OK; `s('08:00-08:40')` preserva la hora.

---

## Paso 4 · Verificación (todo en verde)

- `node --check` de los 8 packs + `engine_core.js`: **OK**
- `json.loads` del literal de los 8 packs (y tras reescritura): **OK**
- `auditoria_anomalias.csv` (PRE): **74 > 0** ✅ · `auditoria_anomalias_post.csv` (POST): **0** ✅
- Extra: `parteA_sanea.py verificar` = OK en los 8 packs.

## Anomalías resueltas (74)

- `pack_banco_extra.js` → 12 × `pasos` (PZ.01–PZ.12): arrays de objetos `{hizo,porque}` + timestamps `(clase 11, 06:16–06:29)`/`(07:18–07:25)` embebidos → **strings planos** con marca didáctica `…por qué:` y metadata eliminada.
- `pack_pasos_patch.js` → 62 × `pasos` (sust-01…extremos): `{hizo,porque}` → strings planos con `…por qué:`.

## Observaciones (fuera del alcance Object/Array no plano)

1. `fuente` con nombres de archivo tipo `Formulario curso derivada.pdf (USACH), sección I, ítem 15` (banco FC.*): son **strings planos**, por definición no entran al CSV, pero son "metadata cruda" cosmética. Se deja el criterio a la Parte B/UX: `G.limpio` los limpia si pasan por él; si se quiere filtrado global habría que aplicar `G.limpio` también a `fuente` (1 línea).
2. El `index.html` referencía `src/*.js` en vivo (no inline): los packs reparados ya están en pantalla sin reensamblar. Si se publica otro artefacto inline, correr `python3 ensamblar.py` antes.
3. Verificado: ninguna otra parte del motor lee la forma legada `{hizo,porque}` de `pasos` (solo `G.pasosHTML`, queda tolerante).
4. Aclaración observación 3: `engine_extra.js:95` (JEFE → FichaVuelo `correccion: (it.pasos||[]).slice(-1)[0]`) sí toca `pasos`; con los packs reparados recibe strings planos (antes podía arrastrar un objeto crudo al registro de vuelo). Nadie más desarma `{hizo,porque}` fuera de `G.pasosHTML`/`G.limpio`.
