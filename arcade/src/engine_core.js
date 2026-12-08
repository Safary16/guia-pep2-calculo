/* ============================================================
   ENGINE_CORE — motor de diagnóstico XP · Inspector · Misiones
   Autoría: Safari para "Misión Final: El Puerto de las Integrales".
   CONTRATO PACK (window.PACK) — el pack.js debe cumplirlo EXACTO:
   misiones:[{tema,title,titulo,briefing,recuperacion:[preg],concepto(html),
              recuadro,trampas,rango,cierre}]
   ejercicios:[{id,tema,nivel, enunciado, pasos:[...], resp|resp_alt:[], err, fuente}]
   plantados:[{tema, solucion:[pasos], error_code, paso_error_idx, pista, corregido:[pasos]}]
   micro:[{err, enunciado, resp, solucion_corta}]
   micro-clases de error-code: aquí embebidas (G.mini).
   ============================================================ */
(function () {
  'use strict';
  const G = (window.G = window.G || {});
  const $ = (s, r) => (r || document).querySelector(s);
  // s(v): escapa HTML de forma SEGURA ante objetos/arrays crudos del PACK (previene "[object Object]")
  const _escStr = t => String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/\^\(n\+1\)/g,'ⁿ⁺¹').replace(/\^n\+1/g,'ⁿ⁺¹').replace(/\^n/g,'ⁿ')
    .replace(/\^2/g,'²').replace(/\^3/g,'³').replace(/\^4/g,'⁴');
  // G.limpio(v): APLANADOR EXCLUSIVO de campos de PACK — definido ANTES de las plantillas.
  // Contrato = parteA_sanea.py limpio(): si typeof v!=='string' lo aplana a string plano
  // legible (objeto: prioriza .texto/.valor/.hizo/.porque/.enunciado; array: ' · ' con
  // recursión simple) y elimina la metadata clase/tiempo/archivo que no debe verse.
  G.limpio = (function () {
    const META = { clase: 1, tiempo: 1, archivo: 1 };
    const PRIO = ['texto', 'valor', 'hizo', 'porque', 'enunciado'];
    const RE_TAG = /\s*\((?:[^()]*(?:\bclase\s+\d+|\.pdf\b|\.docx?\b|archivo\b|secci[oó]n\s+\w+)[^()]*|\d{1,2}:\d{2}\s*[–—-]\s*\d{1,2}:\d{2}[^()]*)\)/gi;
    const RE_RELOJ = /\s*\b\d{1,2}:\d{2}\s*[–—-]\s*\d{1,2}:\d{2}\b/g;
    const limpiaMeta = t => { let p = null; while (p !== t) { p = t; t = t.replace(RE_TAG, '').replace(RE_RELOJ, ''); } return t.trim(); };
    const fn = v => {
      if (v == null) return '';
      if (typeof v === 'string') return limpiaMeta(v);
      if (typeof v !== 'object') return String(v);
      if (Array.isArray(v)) return v.map(fn).filter(Boolean).join(' · ');
      const d = {};
      Object.keys(v).forEach(k => { if (!META[k] && v[k] != null) d[k] = v[k]; });
      if (d.hizo !== undefined && d.porque !== undefined) return (fn(d.hizo) + ' …por qué: ' + fn(d.porque)).trim();
      const presentes = PRIO.filter(k => d[k] !== undefined && fn(d[k]) !== '');
      if (presentes.length) return presentes.map(k => fn(d[k])).join(' · ');
      return Object.keys(d).map(k => fn(d[k])).filter(Boolean).join(' · ');
    };
    return fn;
  })();
  const s = v => (v == null ? '' : (typeof v === 'string' ? _escStr(v) : _escStr(G.limpio(v))));
  const esc = s; // compat: todo el archivo usa esc(); ahora es seguro
  G.esc = s; G.s = s;
  const LSa = (k, d) => { try { return JSON.parse(localStorage.getItem('sa_' + k)) ?? d; } catch (e) { return d; } };
  const LSs = (k, v) => { try { localStorage.setItem('sa_' + k, JSON.stringify(v)); } catch (e) { /* modo privado: seguir sin persistir */ } };

  /* ---- Normalización de respuestas (Unicode, sin LaTeX) ---- */
  G.norm = s => String(s || '').toLowerCase().trim()
    .replace(/ⁿ⁺¹/g,'^(n+1)').replace(/ⁿ/g,'^n').replace(/⁻¹/g,'^(-1)')
    .replace(/([a-z0-9)])([⁰¹²³⁴⁵⁶⁷⁸⁹])/gi, (m0,a,d)=>a+'^'+({'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9'}[d]))
    .replace(/²/g,'^2').replace(/³/g,'^3')
    .replace(/\^/g,'**')
    .replace(/\*\*/g,'\u0001')          // proteger potencia del barrido de multiplicación
    .replace(/[*·∙]/g,'')               // multiplicación implícita ≡ explícita (5x ≡ 5*x)
    .replace(/\u0001/g,'**')
    .replace(/·/g,'*').replace(/\bsen\b/g,'sin').replace(/\btg\b/g,'tan')
    .replace(/\s+/g,'').replace(/,/g,'.').replace(/½/g,'1/2').replace(/⅓/g,'1/3').replace(/¼/g,'1/4')
    .replace(/π/g,'pi').replace(/√/g,'sqrt').replace(/[−–]/g,'-')
    .replace(/^\+/, '').replace(/\+\+/g,'+');
  G.ok = (dato, respuestas) => {
    const n = G.norm(dato);
    const alts = Array.isArray(respuestas) ? respuestas : [respuestas];
    return alts.some(r => r && (n === G.norm(r) || n + '.0' === G.norm(r) || '0' + n === G.norm(r)));
  };

  /* ---- Mini-clases por error-code (el corazón del diagnóstico) ---- */
  const MINI = {
    'E-FOND': ['Sentido del intervalo', '∫(a→b) f = F(b) − F(a). Si lo escribes F(a) − F(b) te sale con el signo cambiado. Truco de despacho: la carga siempre se lee DEL origen AL destino; si el camión va al revés, el signo queda al revés.'],
    'E-BOUND': ['Límites invertidos', 'Si cambias el orden de los límites, el signo del resultado se invierte: ∫(b→a) f = −∫(a→b) f. Cambiar el orden sin poner el menos es la trampa clásica de aduana: mover la mercadería sin firmar el movimiento.'],
    'E-SIGN': ['Firmas vs pintura', 'La integral DEFINIDA cuenta firmas: lo que queda bajo el eje se suma NEGATIVO. Si te piden "área" geométrica de la región, hay que partir en tramos y tomar valor absoluto de los que están bajo el eje. Área firmada ≠ área pintada.'],
    'E-U': ['Sustitución incompleta', 'Con u = g(x) debes transformar TODO lo que tenga x, incluido el dx: du = g′(x)dx. Dejar una x suelta o olvidar el dx→du/g′ es como cambiar de moneda a la mitad de la factura.'],
    'E-LIATE': ['u y dv mal elegidos', 'Orden LIATE para elegir u: Logarítmica, Inversa trigonométrica, Algebraica, Trigonométrica, Exponencial. u = la primera que aparezca en la lista; el resto va a dv. "La vaca vestida de uniforme": ∫u dv = uv − ∫v du.'],
    'E-ALG': ['La cuenta final', 'El procedimiento estaba bien y la aritmética traicionó: signos al distribuir, denominadores al despejar, apretar la calculadora torcido. Revisa cada línea como un manifiesto: cuadra antes de firmar.'],
    'E-TFC': ['TFC: derivar vs integrar', 'TFC 1: si A(x)=∫(a→x) f(t)dt entonces A′(x)=f(x) — DERIVAR el acumulado devuelve el flujo. TFC 2: ∫(a→b) f = F(b)−F(a) donde F′=f — INTEGRAR es buscar la primitiva y leer extremos. No las cambies de mano.'],
    'E-PRIM': ['Primitiva mal encontrada', 'Regla de potencias: ∫xⁿ dx = xⁿ⁺¹/(n+1) + C (n ≠ −1). ∫eˣ=eˣ, ∫1/x = ln|x|. Si dudas, DERIVA tu resultado: si vuelve al integrando, está bien. La verificación barata que salva puntos caros.']
  };
  G.mini = err => {
    const m = MINI[err] || ['Reparo general', 'Revisa el método aplicado y verifica derivando tu primitiva.'];
    return `<div class="recuadro"><b>Mini-clase · ${esc(m[0])}</b><p>${esc(m[1])}</p><p class="caption">Tu bitácora ya registró <code>${esc(err)}</code> en la Ficha de vuelo.</p></div>`;
  };

  /* ---- XP y rangos ---- */
  const RANGOS = [[0,'Sobrecargo'],[150,'Oficial de Cubierta'],[350,'Capitán'],[650,'Almirante del Puerto']];
  G.xp = { get(){ return LSa('xp', 0); }, add(p){ const t = this.get() + p; LSs('xp', t); this.pintar(); return t; },
    rango(){ let r = RANGOS[0][1]; RANGOS.forEach(([um,n]) => { if (this.get() >= um) r = n; }); return r; },
    pintar(){ let el = $('#xp-barra'); if (el) el.textContent = `⚓ ${this.get()} XP · ${this.rango()}`; } };

  /* ---- Misiones: concepto, ejemplos desvanecidos, ejercicios con diagnóstico ---- */
  G.renderMisiones = function () {
    if (G.__renderM_ok) return; G.__renderM_ok = true;   // doble-disparo: render UNA vez (P1 auditoría)
    const P = window.PACK || {};
    Object.keys(window.PACK_PISTAS_V2 || {}).forEach(id => {   // mano del comité: sobrescribe pistas/lección/estrategia
      window.PACK_PISTAS = window.PACK_PISTAS || {};
      window.PACK_PISTAS[id] = Object.assign(window.PACK_PISTAS[id] || {}, window.PACK_PISTAS_V2[id] || {});
    });
    G.problema = {};   // rebuild: incluye ids del addon venga por el camino que venga
    (P.ejercicios || []).forEach(e => G.problema[e.id] = e);
    (P.misiones || []).forEach((m, i) => {
      let sec = $('#mision-' + (i + 1));
      if (!sec && i >= 5) { // misiones nuevas (p. ej. derivadas): crear sección completa al vuelo
        sec = document.createElement('section');
        sec.id = 'mision-' + (i + 1);
        sec.setAttribute('data-tema', m.tema || '');
        sec.innerHTML = '<div class="slot-briefing"></div><div class="slot-concepto"></div>' +
          '<div class="slot-ejemplos"></div><div class="slot-ejercicios"></div>' +
          '<div class="slot-plantado"></div><div class="slot-recuadro"></div><div class="slot-trampas"></div>';
        const ancla = $('#slot-minijefe') || $('#slot-jefe') || document.body;
        ancla.parentNode.insertBefore(sec, ancla);
      }
      if (!sec) return;
      const t = m.tema;
      const slot = cls => { let n = sec.querySelector('.' + cls);
        if (!n) { n = document.createElement('div'); n.className = cls; sec.appendChild(n); } return n; };
      slot('slot-briefing').innerHTML =
        `<h3>${esc(m.titulo || m.title)}</h3><p>${esc(m.briefing)}</p>
         <details><summary>🧠 Recuperación a ciegas (hazlo ANTES de seguir)</summary>
         <ol>${(m.recuperacion||[]).map(p=>`<li>${esc(p)}</li>`).join('')}</ol></details>`;
      slot('slot-aula').innerHTML = G.aulaHTML(t);
      slot('slot-concepto').innerHTML = m.concepto || '';
      slot('slot-ejemplos').innerHTML = G.ejemplosHTML(t, P);
      slot('slot-ejercicios').innerHTML = '<h4>🎯 Ejercicios con diagnóstico</h4>' +
        (P.ejercicios||[]).filter(e => e.tema === t).map((e, k) => G.ejHTML(e, t, k)).join('');
      slot('slot-plantado').innerHTML = G.plantadoHTML(t, P);
      slot('slot-recuadro').innerHTML = `<div class="recuadro"><b>✍️ Así se escribe en la prueba</b><p>${esc(m.recuadro||'')}</p></div>`;
      slot('slot-trampas').innerHTML = '<h4>⚠️ Trampas que cuestan puntos</h4>' +
        (m.trampas||[]).map(x => `<p class="trampa">⚠ ${esc(x)}</p>`).join('');
    });
    G.xp.pintar();
  };

  G.aulaHTML = function (tema) {
    const A = ((window.PACK_AULA || {})[tema]); if (!A) return '';
    const err = (A.errores || []).map(x => `<p class="trampa">⚠ ${esc(x)}</p>`).join('');
    return `<details class="detalles" open><summary>🎓 CLASE OBLIGATORIA del tema (léela PRIMERO, 5 min) — luego practica abajo</summary>
      <h4>${esc(A.titulo || tema)}</h4>
      <p><b>🌊 El motivo real:</b> ${esc(G.limpio(A.motivo || ''))}</p>
      <p><b>🧠 La idea central (en humano):</b> ${esc(A.idea || '')}</p>
      <div class="recuadro"><b>📐 Fórmula y su traducción:</b> ${esc(A.formal || '')}</div>
      <p><b>🧮 Ejemplo narrao:</b> ${esc(A.ejemplo || '')}</p>
      <p><b>⚠️ Lo que arruina exámenes:</b></p>${err}
      <p class="pq">🛃 <b>Señal para El Aduanero:</b> ${esc(A.senal || '')}</p></details>`;
  };
  G.ejemplosHTML = function (tema, P) {
    const ex = (P.ejemplos_fase||[]).filter(e => e.tema === tema)[0];
    const uid = 'ex-' + tema;
    const solucion = ((ex && ex.F1) || []).map(p => `<li>${esc(p)}</li>`).join('') || '<li>(ejemplo del curso en la cápsula de arriba)</li>';
    const hueco = ((ex && ex.F2) || []).map(p => `<li>${esc(p)}</li>`).join('');
    return `<details class="detalles" open><summary>🔬 AQUÍ SE APRENDE: intenta tú PRIMERO (no leas la solución todavía…)</summary>
      <p class="caption">Formato CPA: primero piensa/propón, después comparamos. Si pasas directo a la solución, tu cerebro solo practica LEER, no resolver.</p>
      <p><b>① Tu intento (papel/libreta — questo no se guarda en ningún lado, es para pensar):</b><br>
        ${(() => { const f3=(ex && ex.F3)|| ""; const hasSol = /Solución:/i.test(f3); return `<span class="caption">🔀 Variante para resolver solo${hasSol?" (solución al pie del enunciado — úsala solo para verificar)":" (sin solución empaquetada — verifica derivando tu resultado)"}:</span><br>${esc(f3 || "Resuelve el problema del ejemplo de arriba del inicio a fin, como si fuera tu prueba.")}`; })()}
        <textarea id="${uid}-borrador" rows="3" placeholder="escribe aquí tu desarrollo… (opcional si prefieres papel)"></textarea></p>
      <p><b>② ¿Trabado? Dime DÓNDE (esto abre SOLO esa ayuda, sin regalar la cuenta):</b>
        <div class="fila-botones">
          <button class="btn" onclick="G.pistaEjemplo('${uid}','u')">¿Qué pongo en u?</button>
          <button class="btn" onclick="G.pistaEjemplo('${uid}','du')">¿Cómo sale du / el dt?</button>
          <button class="btn" onclick="G.pistaEjemplo('${uid}','todo')">No cambié TODO (¿qué se me quedó?)</button>
          <button class="btn" onclick="G.pistaEjemplo('${uid}','resolver')">Ya armé la nueva integral, ¿la resuelvo cómo?</button>
        </div><div id="${uid}-pistas"></div></p>
      <p><b>③ ¿Ya lo intentaste al menos 5 minutos? Recién AHORA la solución completa narrada:</b></p>
      <details class="detalles"><summary>📖 Solución completa del ejemplo (spoiler controlado…)</summary><ol>${solucion}</ol>
      ${hueco ? `<p class="caption">(Rellena mentalmente los huecos del paso contra tu propio desarrollo)</p><ol>${hueco}</ol>` : ''}</details>
      <p class="pq">🎯 <b>La lección (transfer):</b> la técnica de este ejemplo reaparece en los ejercicios de "Práctica" buscando la MISMA estructura — no la solución del ejemplo sino su CAMINO. Ve abajo y aplica el camino a un problema distinto.</p>
    </details>`;
  };
  G.pistaEjemplo = function (uid, cual) {
    const guias = {
      u: 'elige u = la expresión interior cuya derivada (con signo) aparezca multiplicando. Ej.: dentro de una raíz, u = lo que está DENTRO de la raíz.',
      du: 'deriva u respecto a la variable original: du = (derivada de u)·dt (o dx). NO asumas el diferencial viene igual — siempre se transforma.',
      todo: 'revisa letra por letra el integrando original: cada suelta que quede con la variable vieja NO se transformó. Esa es la que se te escapó.',
      resolver: 'tras cambiar TODO, debe quedar una integral elemental del formulario (potencias, exp, 1/u, etc.). Intégrala y, si es indefinida, agrega + C ahora.'
    };
    const t = document.getElementById(uid + '-pistas'); if (!t) return;
    t.innerHTML += `<p class="pq">🧭 ${esc(guias[cual] || '')}</p>`;
  };

  G.ejHTML = function (e, tema, k) {
    const P = ((window.PACK_PISTAS || {})[e.id]) || {};
    const herramientas = ['sustitucion', 'partes', 'directa', 'tfc', 'areas', 'cadena', 'extremos'];
    const nombrar = {sustitucion:'🔁 Sustitución', partes:'🧰 Por partes', directa:'📗 Directa/tabla', tfc:'📡 TFC', areas:'🚢 Áreas', cadena:'⛓️ Cadena', extremos:'⛰️ Extremos'};
    return `<div class="carta" id="ej-${e.id}"><p><b>${esc(G.limpio(e.enunciado))}</b> <span class="caption">${esc(e.fuente||'')}</span></p>
      <p class="caption"><b>① Antes de calcular:</b> ¿qué herramienta usarías? (elige sin mirar nada más)</p>
      <div class="fila-botones">${herramientas.map(hh => `<button class="btn" onclick="G.elegirHerr('${e.id}','${hh}')">${nombrar[hh]}</button>`).join('')}</div>
      <div id="herr-${e.id}"></div>
      <p><input id="in-${e.id}" placeholder="tu respuesta… (ej: 1/2, √3, pi)"> <button class="btn" onclick="G.verificar('${e.id}')">Verificar ✍️</button>
      <button class="btn" onclick="G.pistaMas('${e.id}',1)">💡 Pista 1</button>
      <button class="btn" onclick="G.pistaMas('${e.id}',2)">Pista 2</button>
      <button class="btn" onclick="G.pistaMas('${e.id}',3)">Pista 3</button>
      <button class="btn" onclick="G.pasos('${e.id}')">📖 Ver solución maestra</button></p><div id="out-${e.id}"></div></div>`;
  };
  G.elegirHerr = function (id, escogida) {
    const e = G.problema[id], P = ((window.PACK_PISTAS || {})[id]) || {};
    const ob = document.getElementById('herr-' + id); if (!ob) return;
    const real = P.elige || e.err_map || '';
    if (real && escogida === real) {
      ob.innerHTML = '<p>✅ ¡Bien captado el patrón! Esa es la herramienta. Ahora CÚMPLALA: parte al primer paso.</p>';
      if (window.G && G.xp) G.xp.add(5);
    } else if (real) {
      ob.innerHTML = '<p>🔴 Esa no es para ESTE caso — en la prueba elegir mal = perder minutos. Mira el enunciado otra vez con *ojos de aduana*: ¿hay dos familias multiplicadas (partes)? ¿aparece una expresión junto a SU derivada (sustitución)? ¿es directa del formulario? Y si aprendiste a mirar así, ¡elige de nuevo!</p>';
      if (window.SA && SA.FichaVuelo) SA.FichaVuelo.add({ err:'E-PRIM', item:'elección: '+id, palabras:'Elegí '+escogida+' pero era '+real, correccion:P.patron||'' });
    } else { ob.innerHTML = '<p>Sigue la intuición y comprobemos con la solución maestra ~</p>'; }
  };
  G.pistaMas = function (id, n) {
    const P = ((window.PACK_PISTAS || {})[id]) || {};
    const ob = document.getElementById('out-' + id);
    const pistas = Array.isArray(P.pistas) ? P.pistas : (P.pistas ? [P.pistas] : []); // tolera plano o legado
    const pist = G.limpio(pistas[n - 1] || '(pista en preparación)');
    if (ob) ob.innerHTML += `<p class="pq">💡 Pista ${n}: ${esc(pist)}</p>`;
    if (window.G && G.xp) G.xp.add(n >= 3 ? 1 : 2);
  };
  G.leccionHTML = function (e) {
    const P = ((window.PACK_PISTAS || {})[e.id]) || {};
    const estrategia = P.estrategia_para_la_prueba ? `<p class="trampa">🛩️ <b>Para la prueba:</b> ${esc(P.estrategia_para_la_prueba)}</p>` : '';
    return (P.leccion ? `<p class="pq">🎯 <b>La lección de este ejercicio:</b> ${esc(G.limpio(P.leccion))}${P.patron ? ` <span class="caption">(patrón: ${esc(G.limpio(P.patron))})</span>` : ''}</p>` : '') + estrategia;
  };

  const RUTAS = { 'Pasar directo al resultado':'E-PRIM', 'Elegir u y dv':'E-LIATE', 'Hacer la cuenta':'E-ALG', 'Llegué a un resultado distinto':'E-FOND' };
  G.problema = {}; // id -> ejercicio
  (window.PACK && window.PACK.ejercicios || []).forEach(e => G.problema[e.id] = e);
  G.pasosHTML = function (e) {
    const enriq = ((window.PACK_PASOS || {})[e.id] || {}).pasos;
    const ps = (enriq && enriq.length) ? enriq : (e.pasos || []);
    return `<ol>${ps.map(p => {
      const obj = (p && typeof p === 'object' && !Array.isArray(p)) ? p : null;   // legado {hizo,porque}
      const hizo = G.limpio(obj ? (obj.hizo !== undefined ? obj.hizo : p) : p);   // pasos: campo de pack -> G.limpio
      const porque = obj ? G.limpio(obj.porque || '') : '';
      return `<li>${esc(hizo)}${porque ? `<small class="pq">…por qué: ${esc(porque)}</small>` : ''}</li>`;
    }).join('')}</ol>${G.leccionHTML ? G.leccionHTML(e) : ''}`;
  };
  const byId = id => document.getElementById(id);   // inmune a ids con punto (PZ.01)
  G.pasos = id => { const e = G.problema[id], t = byId('out-' + id); if (t && e) t.innerHTML = G.pasosHTML(e); };
  G.verificar = function (id) {
    const e = G.problema[id]; if (!e) return;
    const dIn = byId('in-' + id), out = byId('out-' + id);
    if (!dIn || !out) return;
    const dato = dIn.value;
    const respuestas = (e.resp_alt && e.resp_alt.length ? [e.resp].concat(e.resp_alt) : [e.resp]).map(v => G.limpio(v)); // resp: campo de pack
    if (G.ok(dato, respuestas)) {
      G.xp.add(15); out.innerHTML = '<p>✅ Correcto. +15 XP. Primer intento = retrieval real.</p>';
    } else {
      out.innerHTML = `<p>❌ Distinto. Sin drama: <b>¿dónde te trabaste?</b></p>
        <div class="fila-botones">${Object.keys(RUTAS).map(r => `<button class="btn" onclick="G.diag('${id}','${RUTAS[r]}','${e.err}')">${r}</button>`).join('')}</div><div id="diag-${id}"></div>`;
      if (window.SA && SA.FichaVuelo) SA.FichaVuelo.add({ err: e.err, item: G.limpio(e.enunciado).slice(0,60), palabras:'', correccion:'' });
    }
  };
  G.diag = function (id, ruta, errBase) {
    const err = (ruta === 'E-PRIM' && (errBase === 'E-LIATE' || errBase === 'E-U')) ? errBase : (errBase || ruta);
    const dgn = byId('diag-' + id); if (dgn) dgn.innerHTML = G.mini(err) + G.microHTML(err);
    G.xp.add(5); // pagó el error aprendiendo
  };
  G.microHTML = function (err) {
    const m = (window.PACK && window.PACK.micro || []).filter(x => x.err === err)[0];
    return m ? `<p><b>Micro-drill:</b> ${esc(G.limpio(m.enunciado))} <button class="btn" onclick="this.nextElementSibling.style.display='block'">Solución</button><span style="display:none"> ${esc(G.limpio(m.solucion_corta))} · respuesta: ${esc(G.limpio(m.resp))}</span></p>` : '';
  };

  /* ---- 🔍 Inspector de Contenedores: caza el error plantado ---- */
  G.plantadoHTML = function (tema, P) {
    const ps = (P.plantados||[]).filter(x => x.tema === tema);
    return ps.map((p, pi) => `<h4>🔍 Inspector de contenedores — ¿dónde está el error? ${ps.length>1?`· caso ${pi+1}/${ps.length}`:''}</h4>
      <p class="caption">${esc(p.pista||'Solución ya hecha. Un paso tiene un defecto. Tócalo.')}</p>
      <ol>${(p.solucion||[]).map((s,i) => `<li><button class="btn" onclick="G.cazar('${tema}',${pi},${i})">${esc(s)}</button></li>`).join('')}</ol><div id="insp-${tema}-${pi}"></div>`).join('');
  };
  G.cazar = function (tema, pi, idx) {
    const p = ((window.PACK||{}).plantados||[]).filter(x => x.tema === tema)[pi]; if (!p) return;
    const out = $('#insp-' + tema + '-' + pi); if (!out) return;
    if (idx === p.paso_error_idx) {
      G.xp.add(20);
      out.innerHTML = `<p>🎯 ¡Cazado! Era <code>${esc(p.error_code)}</code>. Así se corrige:</p><ol>${(p.corregido||[]).map(s=>`<li>${esc(s)}</li>`).join('')}</ol>`;
      if (window.SA && SA.FichaVuelo) SA.FichaVuelo.add({ err: p.error_code, item: 'Inspector · ' + tema, palabras: 'Detecté el error plantado', correccion: (p.corregido||[]).slice(-1)[0] || '' });
    } else { out.innerHTML = '<p>✖ Ese paso está limpio. Sigue rastreando…</p>'; }
  };

  document.addEventListener('DOMContentLoaded', G.renderMisiones);
  if (document.readyState !== 'loading') G.renderMisiones();
})();
