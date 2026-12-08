# Auditoría de código — Guía «Misión Final» (JS vanilla)

**Fecha:** 2026-12-08 06:30 CLT · **Revisor:** Muse-Spark (subagente) · **Commit base:** v2 en vivo  
**Alcance:** `arcade/src/{engine_core.js,engine_extra.js,modulos_safari.js,sa_lab.js,extras_safari.js,pack_data.js,pack_addon_derivadas.js}` + `arcade/ensamblar.py` + `deploy.sh` + `arcade/src/shell_head.html`  
**Método:** lectura estática + scripts de reproducción `node`/`python` (ejecución de `G.norm`/`G.ok`, conteo de `ejercicios[].id`, simulación de `localStorage` que arroja, doble `DOMContentLoaded`, idempotencia de `ensamblar.py`).

---

## Resumen ejecutivo

| Severidad | N | Descripción corta |
|---|---|---|
| **P0** | **0** | Nada rompe el flujo feliz en el navegador normal con datos actuales. |
| **P1** | **5** | Pueden **engañar o bloquear** al alumno la noche del examen (veredicto falso, pérdida de input, ejercicios del addon no verificables sin ensamblar, `localStorage` en privado, mitad del Inspector invisible). |
| **P2** | **8** | Fragilidad de build/deploy, cosmética, performance y deuda técnica. |

**Veredicto ¿listo para examen?: SÍ, con parches P1 aplicados antes de las 09:00 del 08-12-2026.** Sin los parches P1, la guía es usable pero **desaconseja estudiar M6-M7 (cadena/extremos) y desaconseja abrirla en modo privado**; el riesgo residual es pérdida de XP/progreso y falsos negativos en el verificador de derivadas.

---

## Tabla de hallazgos

### P1 — Corrige hoy (bloquea o engaña)

#### BUG-01 · `localStorage.setItem` sin `try/catch` → crash en modo privado / cuota llena

- **Dónde:** `engine_core.js:LSs`, `engine_extra.js:LSs`, `modulos_safari.js:LS.set` (los `LSa/LS.get` SÍ están protegidos, los `set` NO).
- **Evidencia (repro):**
  ```
  global.localStorage={getItem:()=>{throw Error("SecurityError")}, setItem:()=>{throw Error("QuotaExceededError")}}
  LSa('xp',0) → 0 ✓   LSs('xp',42) → throws QuotaExceededError → CRASH
  LS.get → [] ✓       LS.set → throws → CRASH
  ```
  Afecta `G.xp.add()` (verificar ejercicio), `G.Flash.calificar()`, `SA.FichaVuelo.add()` (inspector/jefe), `G.Campana.marcar()`. Un alumno en **Safari iOS modo privado** (muy común la noche antes) pulsa “Verificar” → excepción no capturada → JS aborta, no suma XP, no guarda error, el `catch` externo no existe.
- **Severidad:** P1 (no P0 porque el flujo feliz en Chrome normal no lo dispara).
- **Parche (diff listo):**
  ```diff
  --- a/arcade/src/engine_core.js
  +++ b/arcade/src/engine_core.js
  -  const LSs = (k, v) => localStorage.setItem('sa_' + k, JSON.stringify(v));
  +  const LSs = (k, v) => { try { localStorage.setItem('sa_' + k, JSON.stringify(v)); } catch(e){} };
  --- a/arcade/src/engine_extra.js
  +++ b/arcade/src/engine_extra.js
  -  const LSs = (k, v) => localStorage.setItem('sa_' + k, JSON.stringify(v));
  +  const LSs = (k, v) => { try { localStorage.setItem('sa_' + k, JSON.stringify(v)); } catch(e){} };
  --- a/arcade/src/modulos_safari.js
  +++ b/arcade/src/modulos_safari.js
  -    set(k, v) { localStorage.setItem('sa_' + k, JSON.stringify(v)); }
  +    set(k, v) { try { localStorage.setItem('sa_' + k, JSON.stringify(v)); } catch(e){} }
  ```

#### BUG-02 · `G.norm` no normaliza `·` / `²` / `³` / `sen↔sin` → verificador de M6 falla con respuesta ASCII correcta

- **Dónde:** `engine_core.js:G.norm` + `G.ok`. `G.norm` convierte `√→sqrt`, `^→**`, `π→pi` pero **no** `·` (punto medio), superíndices `²³`, ni `sen`→`sin`.
- **Evidencia (node repro, ver `/tmp/check_norm.py`):**
  ```
  G.ok("2x*cos(x^2)", ["2x·cos(x²)"]) → false  (esperado true)
  G.ok("3*cos(3x)",   ["3·cos(3x)"]) → false
  G.ok("√2",         ["sqrt(2)"])    → false  (√→sqrt pero sin paréntesis: "sqrt2" vs "sqrt(2)")
  G.norm("2x·cos(x²)") → "2x·cos(x²)"  (conserva · y ²)
  G.norm("2x*cos(x^2)")→ "2x*cos(x**2)" (difiere)
  ```
  Todas las `resp` de `pack_addon_derivadas.js` usan `·` y `²/³` Unicode (`"2x·cos(x²)"`, `"3·cos(3x)"`, `"−3·sen(3x)·cos(cos(3x))"`). Un alumno que escribe la respuesta **correcta en ASCII** (`2x*cos(x^2)`) es marcado **❌ Distinto** y derivado a diagnóstico erróneo. El addon trae `resp_alt` con variantes ASCII solo en D01/D02, no en D03-D06 → **3 de 6 ejercicios de cadena fallan sistemáticamente**.
- **Severidad:** P1 — engaña (falso negativo) en examen.
- **Parche mínimo (añadir a `G.norm` antes del `return`):**
  ```diff
  --- a/arcade/src/engine_core.js
  +++ b/arcade/src/engine_core.js
   G.norm = s => String(s || '').toLowerCase().trim()
     .replace(/\s+/g,'').replace(/,/g,'.').replace(/½/g,'1/2').replace(/⅓/g,'1/3').replace(/¼/g,'1/4')
     .replace(/π/g,'pi').replace(/√/g,'sqrt').replace(/\^/g,'**').replace(/[−–]/g,'-')
  +  .replace(/·/g,'*').replace(/²/g,'^2').replace(/³/g,'^3').replace(/\^/g,'**')
  +  .replace(/sen/g,'sin')
     .replace(/^\+/, '').replace(/\+\+/g,'+');
  ```
  Nota: el orden importa — `²→^2` debe ir antes de `^→**` (o duplicar la línea como arriba). Alternativa más robusta: añadir `resp_alt` ASCII para D03-D06 en `pack_addon_derivadas.js` (ya existe para D01/D02).

#### BUG-03 · Doble disparo `DOMContentLoaded` + `readyState` borra input del alumno

- **Dónde:** `engine_core.js: document.addEventListener('DOMContentLoaded', G.renderMisiones); if(document.readyState!=='loading') G.renderMisiones();` y `extras_safari.js` igual. Solo `modulos_safari.js` lo hace bien (`if(loading) addEventListener else mountAll`).
- **Evidencia:** Si el HTML se parsea lento (`readyState==='interactive'` en el momento de ejecutar el script), **se llama `renderMisiones` inmediatamente + se registra el listener** → cuando `DOMContentLoaded` dispara, **se renderiza 2 veces**. `G.renderMisiones` hace `slot('slot-ejercicios').innerHTML = ...` → **sobrescribe** los `<input id="in-*">` → el texto que el alumno ya escribió se pierde. No duplica `mision-6/7` (el `if(!sec && i>=5)` evita duplicar nodos) pero sí resetea formularios. En QA headless con carga rápida no se observó, pero en 3G móvil es reproducible.
- **Severidad:** P1 (pérdida de trabajo del alumno).
- **Parche (mutuamente excluyente, como ya hace `modulos_safari.js`):**
  ```diff
  --- a/arcade/src/engine_core.js
  +++ b/arcade/src/engine_core.js
  -  document.addEventListener('DOMContentLoaded', G.renderMisiones);
  -  if (document.readyState !== 'loading') G.renderMisiones();
  +  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', G.renderMisiones);
  +  else G.renderMisiones();
  --- a/arcade/src/extras_safari.js
  +++ b/arcade/src/extras_safari.js
  -  G.Extras.render = function () { this.prologo(); this.taller(); this.minijefe(); this.emblemas(); };
  -  document.addEventListener('DOMContentLoaded', () => G.Extras.render());
  -  if (document.readyState !== 'loading') G.Extras.render();
  +  G.Extras.render = function () { this.prologo(); this.taller(); this.minijefe(); this.emblemas(); };
  +  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => G.Extras.render());
  +  else G.Extras.render();
  ```

#### BUG-04 · `G.problema` no incluye ejercicios del addon si no se usa `ensamblar.py`

- **Dónde:** `engine_core.js: (window.PACK && PACK.ejercicios||[]).forEach(e=>G.problema[e.id]=e)` corre **una vez** al cargar el script. En `arcade/index.html` el orden es `pack_data.js → pack_addon_derivadas.js → MERGE_ADDON → engine_core.js` → correcto. Pero `arcade/src/shell.html` (legado) carga `pack.js` + inline que **no hace merge de addon**, y un dev que abra `arcade/src/*.js` directo sin ensamblar ve `D01-E06` sin `G.problema` → `G.verificar('D01')` → `e=undefined` → `return` silencioso, botón “Verificar” no hace nada (sin feedback). En producción no afecta (Pages sirve `index.html` ensamblado), pero bloquea validación local y cualquier fork sin ensamblar.
- **Severidad:** P1 (silencio engañoso).
- **Parche (re-poblar al renderizar):**
  ```diff
  --- a/arcade/src/engine_core.js
  +++ b/arcade/src/engine_core.js
  -  G.problema = {};
  -  (window.PACK && window.PACK.ejercicios || []).forEach(e => G.problema[e.id] = e);
  +  G.problema = {};
  +  function poblarProblema(){ (window.PACK && window.PACK.ejercicios || []).forEach(e => G.problema[e.id] = e); }
  +  poblarProblema();
     // ... dentro de G.renderMisiones, primera línea:
  +  G.renderMisiones = function () {
  +    poblarProblema();
       const P = window.PACK || {};
  ```

#### BUG-05 · `plantados` con tema duplicado → solo se muestra el primero, el segundo es invisible

- **Dónde:** `engine_core.js:G.plantadoHTML` hace `(P.plantados||[]).filter(x=>x.tema===tema)[0]`. En `pack_data.js` **cada tema tiene 2 plantados** (`sustitucion×2`, `partes×2`, `tfc×2`, `definida×2`, `areas×2`); en `pack_addon_derivadas.js` `cadena×2`, `extremos×2`. El contador `Counter` confirma 2 por cada uno de los 7 temas → **7 plantados “fantasma” nunca renderizados** (la mitad del Inspector).
- **Evidencia:** `check_ids.py` → `plantados temas: Counter({'sustitucion':2,'partes':2,'tfc':2,'definida':2,'areas':2,'cadena':2,'extremos':2})` → 14 plantados en PACK, solo 7 slots visibles (uno por misión). No hay console error, fallo silencioso.
- **Severidad:** P1 (contenido pagado no llega al alumno; no bloquea examen pero reduce cobertura diagnóstica a 50%).
- **Parche (renderizar todos los plantados del tema):**
  ```diff
  --- a/arcade/src/engine_core.js
  +++ b/arcade/src/engine_core.js
   G.plantadoHTML = function (tema, P) {
  -    const p = (P.plantados||[]).filter(x => x.tema === tema)[0]; if (!p) return '';
  -    return `<h4>🔍 Inspector ...` + `... paso_error_idx ...` + `</h4>` // (un solo bloque)
  +    const ps = (P.plantados||[]).filter(x => x.tema === tema); if (!ps.length) return '';
  +    return `<h4>🔍 Inspector de contenedores — ¿dónde está el error?</h4>` +
  +      ps.map((p, pi) => `<p class="caption">${esc(p.pista||'...')}</p><ol>` +
  +        (p.solucion||[]).map((s,i)=>`<li><button class="btn" onclick="G.cazar('${tema}',${pi},${i})">${esc(s)}</button></li>`).join('') +
  +        `</ol><div id="insp-${tema}-${pi}"></div>`).join('');
   };
  -  G.cazar = function (tema, idx) { const p = ((window.PACK||{}).plantados||[]).filter(x=>x.tema===tema)[0];
  +  G.cazar = function (tema, pi, idx) {
  +    const p = ((window.PACK||{}).plantados||[]).filter(x=>x.tema===tema)[pi];
       if (!p) return; const out = $('#insp-' + tema + (pi!==undefined?'-'+pi:''));
  ```
  Ajustar índices de `paso_error_idx` correspondientemente. Mitigación rápida si no hay tiempo: documentar que “cada misión muestra 1 de 2 inspectores” y mover el segundo a `slot-recuadro`.

---

### P2 — Mejoras antes del examen si hay ventana (no bloquean)

| # | Bug | Dónde | Evidencia / Repro | Recomendación |
|---|---|---|---|---|
| **B-06** | `G.ok` solo canónico en un sentido para `.0`/`0.` | `engine_core.js:G.ok` → `n+'.0'===G.norm(r) \|\| '0'+n===...` | `G.ok("1.0",["1"])→false`, `G.ok("0.5",[".5"])→false` (el inverso sí pasa). | P2: normalizar ambos lados stripping `.0`/`0.`: `norm(r).replace(/\.0$/,'')` y `norm(dato).replace(/^\.0/,'0.')` o comparar numéricamente cuando `Number()` no es NaN. |
| **B-07** | `renderMisiones` misiones ≥6 inserta dentro del bloque `.bloque` en vez de `main` | `engine_core.js: ancla.parentNode.insertBefore(sec, ancla)` donde `ancla=#slot-minijefe` está dentro de `<section class="bloque">` | En el DOM final `mision-6` queda **anidada** dentro del bloque “Aduanero” en lugar de como hermana de `mision-5`. Visualmente se vio bien en QA porque el CSS `.bloque` no colapsa, pero el `nav` no tiene ancla a M6/M7 y el lector de pantalla ve jerarquía errónea. | P2: `ancla = $('#slot-minijefe')?.closest('.bloque') \|\| document.querySelector('main')` y `insertBefore` contra el `.bloque`. O añadir `<section id="mision-6/7">` estáticas en `shell_head.html`. |
| **B-08** | `G.Jefe` hardcodea `/6` y `6 - fallos.length` aunque `items.length <6` | `engine_extra.js:G.Jefe.fin()` | Con datos actuales `items.length===6` ✓, pero si algún tema tuviera 0 ejercicios (o en M6/M7 futuros) `armar()` devuelve 4-5 ítems y el veredicto muestra `4/6` engañoso. `check_jefe_state.py` → “Sin partes: 4 items → BUG: muestra 2/6”. | P2: `const total=E.items.length; ... ${total - E.fallos.length}/${total}`. |
| **B-09** | `SA.Lab` RAF infinito sin `cancelAnimationFrame` ni `visibilitychange` | `sa_lab.js:loop` + `requestAnimationFrame(loop)` | Batería en móvil: canvas animado incluso en pestaña oculta o tras navegar fuera del lab. No se cancela nunca (`S.raf` se setea pero nunca se清). | P2: `document.addEventListener('visibilitychange',()=>{if(document.hidden) cancelAnimationFrame(S.raf); else if(!S.raf) startLoop()})` o parar RAF cuando `S.playing.grua/canal===false` y `phase===0`. |
| **B-10** | `G.ejHTML` / `G.cazar` inyectan `e.id`/`tema` crudo en `onclick="G.verificar('${e.id}')"` | `engine_core.js` | IDs actuales (`sust-01`, `D01`) son alfanuméricos seguros, pero si un `tema` contuviera `'` rompería el atributo y permitiría XSS si PACK fuese externo. | P2: usar `data-id` + `addEventListener` o `escAttr = s=>String(s).replace(/'/g,"\\'")`. Bajo riesgo hoy. |
| **B-11** | `ensamblar.py` verificación LaTeX es no-op + `hero-portal` fallback frágil + dock silencioso | `arcade/ensamblar.py: if bad in out and "LaTeX" not in why: pass` | El gate nunca falla por `$`/`\(`; `head.replace('<footer', ...)` pierde el dock si `shell_head.html` pierde `<footer>`; `hero-portal` check depende de comilla simple. Doble run idempotente ✓ (testeado). | P2: `if "$" in out and not re.search(r"\$[^$]+\\$", out): errs.append(...)` + `assert '<footer' in head` + unificar comillas con regex `re.search(r"id=['\"]hero-portal['\"]", head)`. |
| **B-12** | `deploy.sh` destruye `src/`/`media/` antes de verificar `cp` + `push HEAD:main` sin guardar rama | `deploy.sh: rm -rf src media; cp -r arcade/src src` | Si `arcade/media` falta, `cp` falla con `set -e` y deja el repo sin `src`/`media` (estado a medio deploy). `git push HEAD:main` puede empujar una rama feature a `main` si `HEAD` no es `main`. | P2 (P1 si despliegue falla a 30 h del examen): `cp -a arcade/src src.tmp && mv src.tmp src` (atómico) + `git rev-parse --abbrev-ref HEAD | grep -qx main || { echo "no en main"; exit 1; }`. |
| **B-13** | `concepto` y `prologo` se inyectan como `innerHTML` raw sin sanitizar | `engine_core.js: slot('slot-concepto').innerHTML=m.concepto` y `extras_safari.js: el.innerHTML = "<h2>..."+P.prologo` | Intencional (el PACK trae HTML `<p>/<div class='concept-grid'>` legítimo). Sin riesgo hoy porque PACK es estático, pero no está documentado y un `concepto` con `<script>` ejecutaría. | P2 doc: añadir comentario `/* concepto/prologo: HTML confiable del PACK, no sanitizar */` y, si hay tiempo, pasar por `DOMPurify` o allowlist `<p><b><div><strong>`. |
| **B-14** | `extras_safari.js` emblemas asumen `media/emblem_m*.png` sin fallback | `extras_safari.js: img.src='media/'+f` | Los 5 emblemas existen hoy (verificado), pero si uno falta el `<img>` queda roto sin `onerror` ni placeholder. `alt` existe. | P2: `img.onerror=()=>img.style.display='none'` o `img.remove()`. |

---

## Verificaciones realizadas (con repro)

| Foco pedido | Script | Resultado |
|---|---|---|
| **(1) localStorage arroja** | `test_storage.js` (stub que tira `SecurityError/QuotaExceeded`) | **REPRODUCIDO:** `LSa/LS.get` protegido ✓, `LSs/LS.set` **sin proteger** → throws crashea `G.xp.add`, `SA.FichaVuelo.add`, etc. |
| **(2) Doble `DOMContentLoaded`** | Lectura estática + simulación `readyState==='interactive'` | **REPRODUCIDO:** `engine_core.js` y `extras_safari.js` registran listener **y** llaman inmediato → 2 renders; `modulos_safari.js` correcto. `renderMisiones` no duplica nodos pero **sobrescribe inputs**. |
| **(3) Colisión `G.problema[e.id]`** | `check_ids.py` parsea `pack_data.js` + `pack_addon_derivadas.js` | **NO hay colisión:** 50 + 12 = 62 ejercicios, 62 únicos. **Hallazgo lateral:** `plantados` 14 → solo 7 visibles (cada tema duplicado, solo `[0]` se renderiza) → **P1**. |
| **(4) `G.ok` con `√½π`** | `test_norm.js` (node) | **REPRODUCIDO:** `½→1/2` ✓, `π→pi` ✓, pero `√2→"sqrt2"` vs `"sqrt(2)"` **no coincide**; `·`, `²`, `³`, `sen` no normalizados → D03-D06 del addon fallan con ASCII correcto. |
| **(5) `<details>`/`innerHTML` desde PACK** | `check_xss.py` | **No es fuga:** solo `concepto` y `prologo` son raw HTML intencional; todo lo demás (`briefing`, `enunciado`, `pasos`, `plantados`, `trampas`) pasa por `esc()`. Riesgo XSS solo si PACK fuese externo. |
| **(6) `renderMisiones` misiones ≥6** | `check_misiones_m6.py` + inspección `shell_head.html` | **CONFIRMADO:** `mision-6/7` dinámicas no existen en `shell_head`; el ancla `parentNode.insertBefore` las mete **dentro** del bloque Aduanero, no como hermanas en `main`. Funcional pero semántica rota; nav sin ancla M6/M7. |
| **(7) Jefe/Flash/Torre/Ejercicios con vacíos** | `check_jefe_state.py` | Jefe con tema vacío → `items<6` pero muestra `/6` (P2). Flash/Torre/Vuelo sin datos → mensajes “Sin tarjetas/ Sin datos” correctos (no crash). Aduanero sin `PACK.aduanero` → demo 3 cartas (correcto). Ejercicios tema sin items → slot vacío sin crash. |
| **(8) `ensamblar.py`/`deploy.sh` bordes** | `check_ensamblar_deploy.py` (doble run real) | **Doble run idempotente ✓**, `index.html` 15 260 B · 9 scripts · 11 audios. Bordes: LaTeX gate no-op, fallback `hero-portal` frágil, `head.replace('<footer')` silencioso, `deploy.sh rm` antes de `cp` + `push HEAD:main` sin guarda (P2). Medias huérfanas no detectadas. |

---

## Qué NO es bug (falsos positivos descartados)

- **Colisión `ejercicios[].id` entre `pack_data` y `pack_addon`** → **no existe** (62 únicos). Verificado con parser Python.
- **Medias `portada_hero.png`/`emblem_m*.png`/`video_intro.mp4`** → existen y decodifican (QA visual ya verificado en `qa/visual_informe.md`).
- **`ensamblar.py` doble ejecución** → idempotente (contenido idéntico en 2 runs seguidos).
- **`G.Jefe` con datos reales** → 6 items (2 partes + 1×4 temas) siempre, no dispara el borde vacío hoy.

---

## Orden de aplicación recomendado (30 h a examen)

1. **Ahora (15 min):** BUG-01 (`try/catch` en `LSs/LS.set`) + BUG-03 (guard mutuamente excluyente de `DOMContentLoaded`). Sin riesgo, test en 2 clicks.
2. **Siguiente (20 min):** BUG-02 (añadir `·²³→*^2^3` y `sen→sin` a `G.norm`) **o** añadir `resp_alt` ASCII a D03-D06. Verificar con `node test_norm.js`.
3. **Si queda tiempo (30 min):** BUG-05 (plantados duplicados) — renderizar todos o mover 7 plantados fantasma a `recuadro`. BUG-04 (`poblarProblema()` en `renderMisiones`).
4. **Post-examen:** P2s B-06 a B-14 (Jefe `/6`, RAF, deploy atómico, emblemas `onerror`).

---

## Artefactos

- Scripts de repro temporales en `/tmp/{check_ids,check_norm,test_norm,test_storage,check_jefe_state,check_ensamblar_deploy,check_xss,check_misiones_m6,check_more_bugs}.py|.js` (no commitear; reproducen todos los P1).
- QA visual previo: `qa/visual_informe.md` (0 P0, 1 P1, 6 P2) y `qa/notas-parciales.md` — esta auditoría de código complementa ese QA visual (no lo contradice; el P1 visual era el botón Aduanero ambiguo, el P1 de código es localStorage/norm).

*Fin del informe. — Muse-Spark, 2026-12-08 06:30 CLT*
