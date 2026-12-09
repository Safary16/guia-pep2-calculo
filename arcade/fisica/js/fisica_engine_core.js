/* ============================================================
   FISICA_ENGINE_CORE — motor de diagnóstico XP · Inspector · Misiones
   Variante ASTROESPACIAL "Misión Apolo — Manual de Vuelo" (PEP Física).
   Clonado-adaptado de engine_core.js (motor probado en batalla del
   Puerto). CERO vocabulario náutico: aquí todo es vuelo,Houston y
   bitácora. Tema: navy-negro #020710 · naranja cohete #ff6a3d.
   CONTRATO PACK (window.PACK_FISICA):
     misiones:[{tema,title,titulo,briefing,recuperacion:[preg],concepto(html),
                recuadro,trampas,rango,cierre}]
     ejercicios:[{id,tema,nivel,enunciado,pasos:[...],resp|resp_alt:[],err,fuente}]
     plantados:[{tema,solucion:[pasos],error_code,paso_error_idx,pista,corregido:[pasos]}]
     micro:[{err,enunciado,resp,solucion_corta}]
     aduanero:[{id,integral,clasif,explicacion_corta}]  (clasif EXACTA:
       cinematica|parabolico|relativa|equilibrio|newton2)
     flashcards:[{frente,dorso,tema,err}]
   TIPOGRAFÍA: window.PACK_FISICA_LATEX (parche KaTeX) es la fuente
   PREFERENTE de fórmulas; fallback elegante a G.limpio(formula) con
   math-font-stack si KaTeX no está o el parseo falla.
   ============================================================ */
(function () {
  'use strict';
  const G = (window.G = window.G || {});
  const $ = (s, r) => (r || document).querySelector(s);
  const _escStr = t => String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  // G.limpio(v): aplanador EXCLUSIVO de campos de PACK (mismo contrato que el motor de cálculo)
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
  const esc = s;
  G.esc = s; G.s = s;
  const LSa = (k, d) => { try { return JSON.parse(localStorage.getItem('apol_' + k)) ?? d; } catch (e) { return d; } };
  const LSs = (k, v) => { try { localStorage.setItem('apol_' + k, JSON.stringify(v)); } catch (e) { /* modo privado */ } };

  /* ---- KaTeX: tipografía real con fallback elegante ---- */
  G.texDisponible = () => typeof window.katex !== 'undefined' && typeof window.katex.renderToString === 'function';
  /** latex → HTML KaTeX; null si no hay katex o el parseo sale con error. */
  G.texHTML = function (latex, display) {
    if (!latex || !G.texDisponible()) return null;
    try {
      const html = window.katex.renderToString(String(latex), {
        throwOnError: false, displayMode: !!display, output: 'htmlAndMathml'
      });
      if (html.indexOf('katex-error') >= 0) return null;   // parse-error → fallback
      return html;
    } catch (e) { return null; }
  };
  /** Preferente KaTeX; fallback: G.limpio(formula) en span.mathfb (math-font-stack). */
  G.texOrLimpio = function (latex, fallback) {
    const h = G.texHTML(latex, false);
    if (h) return h;
    return '<span class="mathfb">' + esc(G.limpio(fallback != null ? fallback : latex)) + '</span>';
  };
  /** Bloque display KaTeX (fórmulas formales / ejemplo base). */
  G.texBlockOrLimpio = function (latex, fallback) {
    const h = G.texHTML(latex, true);
    if (h) return '<div class="texbloq">' + h + '</div>';
    return '<div class="texbloq"><span class="mathfb">' + esc(G.limpio(fallback != null ? fallback : latex)) + '</span></div>';
  };
  /** auto-render sobre nodos ya inyectados (delimiter $…$ y \(…\)). */
  G.autoRender = function (root) {
    if (typeof window.renderMathInElement !== 'function') return;
    try {
      window.renderMathInElement(root || document.body, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '\\(', right: '\\)', display: false },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false,
        ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code']
      });
    } catch (e) { /* auto-render nunca tira la página */ }
  };

  /* ---- Normalización de respuestas (física: números y unidades) ---- */
  G.norm = s => String(s || '').toLowerCase().trim()
    .replace(/([a-z0-9)])([⁰¹²³⁴⁵⁶⁷⁸⁹])/gi, (m0,a,d)=>a+'^'+({'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9'}[d]))
    .replace(/²/g,'^2').replace(/³/g,'^3')
    .replace(/\^/g,'**')
    .replace(/\*\*/g,'\u0001')
    .replace(/[*·∙×]/g,'')
    .replace(/\u0001/g,'**')
    .replace(/\bsen\b/g,'sin').replace(/\btg\b/g,'tan').replace(/Δ/g,'d')
    .replace(/\s+/g,'').replace(/,/g,'.').replace(/½/g,'1/2')
    .replace(/√/g,'sqrt').replace(/[−–]/g,'-')
    .replace(/^\+/, '').replace(/\+\+/g,'+');
  G.ok = (dato, respuestas) => {
    const n = G.norm(dato);
    const alts = Array.isArray(respuestas) ? respuestas : [respuestas];
    const num = x => { const v = parseFloat(String(x).replace(',', '.')); return isFinite(v) ? v : null; };
    return alts.some(r => {
      if (!r) return false;
      const m = G.norm(r);
      if (n === m || n + '.0' === m || '0' + n === m) return true;
      if (m && n.startsWith(m) && n.length - m.length <= 4) return true;
      const a = num(n), b = num(m);
      if (a !== null && b !== null && b !== 0) return Math.abs(a - b) <= Math.max(1e-6, Math.abs(b) * 2e-3);
      if (a !== null && b === 0 && a === 0) return true;
      return false;
    });
  };

  /* ---- Mini-clases por error-code físico (12 códigos del pack) ---- */
  const MINI = {
    'E-SIGNG': ['Signos y eje de coords', 'Antes que nada: ¿dónde está tu +y? Con eje +y hacia ARRIBA, la gravedad entra con signo MENOS (a = −g); con eje +y hacia ABAJO, entra POSITIVA. El error E-SIGNG no es de valentía: es de no haber declarado el eje. Regla de la Casa: escribe «eje +y hacia …; g = 9,8 m/s²» ANTES de cualquier cuenta.'],
    'E-GRAV': ['¿Qué g es ésa?', 'La masa no cambia con el lugar, la gravedad sí: Tierra 9,8 m/s², Luna 1,62 m/s², Marte 3,71 m/s². Caer desde la misma altura en la Luna toma MÁS tiempo e impacta MÁS lento (v = √(2gh)). Si tu resultado parece «tierra» en un problema lunar (o al revés), revisa qué g usaste.'],
    'E-UNID': ['Control dimensional', 'Todo número de física nace con su unidad y viaja con ella: m/s² × s = m/s; kg·m/s² = N. Si sumas metros con segundos, algo se rompió. Chequeo barata: sustituye unidades EN LOS SÍMBOLOS antes que en la calculadora; si la dimensión no cuadra, la cuenta está muerta antes de empezar.'],
    'E-CLASIF': ['Ley equivocada', 'El examen (y el vuelo) se pierden en la CLASIFICACIÓN, no en la cuenta: MRUA es aceleración CONSTANTE (elige la ecuación que NO contenga lo que no te piden); tiro parabólico son dos MRUA independientes (x con a=0, y con a=−g); equilibrio es ΣF=0 y Στ=0; 2ª ley es ΣF=m·a con DCL. Pausa 5 segundos: ¿qué fenómeno es ése? recién después calcula.'],
    'E-PARA': ['Parábola: dos MRUA, no una', 'En tiro parabólico la x NO se frena (a_x = 0, v_x constante) y la y sí (a_y = −g). Errores gemelos: usar la fórmula de «tiempo de vuelo» cuando y₀ ≠ 0 (descompón en y y resuelve la cuadrática), y creer que en el vértice «todo es cero»: v_y = 0 pero v_x sigue viva, y la aceleración SIGUE siendo g.'],
    'E-ANG': ['Ángulos: sin, cos y la calculadora', 'θ medida desde la HORIZONTAL: v_x = v₀·cos θ, v_y = v₀·sen θ. Desde la VERTICAL se invierten. Ángulos complementarios (θ y 90°−θ) dan el MISMO alcance a nivel, pero distinto tiempo y distinto H. Y la traicionera: la calculadora en RADIANES cuando el problema está en grados — revisa el modo ANTES del primer cos.'],
    'E-REL': ['Marco de referencia', 'La velocidad no es absoluta: v_AB = v_A − v_B SIEMPRE por componentes, con ejes nombrados en el papel. «Se acerca a 10 cm/s» es una magnitud del VECTOR de cierre, no la suma de rapidez. Si el móvil vuelve al punto de partida, su velocidad MEDIA (desplazamiento/tiempo) es CERO aunque la rapidez media no lo sea.'],
    'E-VMED': ['Rapidez media ≠ velocidad media', 'Rapidez media = distancia total / tiempo total (escalar, suma el odómetro). Velocidad media = desplazamiento / tiempo (vector, solo importan inicio y fin). En un viaje de ida y vuelta la velocidad media es 0 y la rapidez media no. En trayectos por tramos, NUNCA promedies velocidades: divide distancia total entre tiempo total.'],
    'E-DCL': ['DCL + 2ª ley de Newton', 'Ningún número antes del diagrama de cuerpo libre: dibuja EL cuerpo, todas las fuerzas con su rótulo, ejes, y recién ahí ΣF = m·a por componentes. El error típico: sumar «la fuerza del motor» con el peso sin preguntarse sobre qué cuerpo actúa cada una. Y en fuerza G: aclara si te piden N (fuerza del asiento) o N/mg (número de g).'],
    'E-ESTAT': ['Equilibrio: tres ecuaciones', 'Equilibrio no es «no se mueve»: es ΣF_x = 0, ΣF_y = 0 Y Στ = 0 respecto a CUALQUIER eje. El truco que regala puntos: tomar torques sobre el eje que pasa por una fuerza desconocida la HACE DESAPARECER de la ecuación. Si solo escribes ΣF = 0 en un problema con extended, te falta la tercera ecuación.'],
    'E-TORQ': ['Torque y brazo de palanca', 'τ = F·b, donde b es la distancia PERPENDICULAR del eje a la línea de acción de la fuerza (b = L·sen θ si la barra hace θ con el eje). Errores clásicos: usar L en vez de L·sen θ, y olvidar el torque del PROPIO cuerpo (el peso siempre actúa en el centro de masa). Control: recalcula los torques sobre el otro apoyo — debe dar cero también.'],
    'E-NORM': ['Normal y fricción: no las asumas', 'N = mg SOLO si no hay otras fuerzas verticales: en un plano inclinado N = mg·cos θ, con ascensor N = m(g±a), con cuerda tirando N baja. Y la fricción estática es un LÍMITE (f_s ≤ μs·N), no una fórmula fija: calcula la que HACE FALTA y compárala con μs·N antes de suponer que desliza.'],
    'E-ENERG': ['Trabajo y energía: el producto correcto', 'El trabajo es W = F·d·cos θ — solo la componente de la fuerza ALO NEGADO al desplazamiento cuenta. La fuerza normal y la gravedad lateral NO hacen trabajo (perpendicular). Y ojo con el signo: la fricción RESTA energía (W < 0). Errar el cos θ o el signo es el E-ENERG clásico: la cuenta sale y el concepto murió.'],
    'E-CONSERV': ['Conservación de la energía mecánica', 'E_mec = ½mv² + mgh se CONSERVA solo si no hay fricción ni disipación. Si hay rozamiento: E_inicial = E_final + E_perdida (la fricción se paga como calor). El error típico: usar ½mv₁² + mgh₁ = ½mv₂² + mgh₂ en un plano con fricción y "encontrar" energía de la nada. Pregúntate SIEMPRE: ¿hay forces disipativas en el camino?'],
    'E-PERDIDA': ['Energía perdida = fricción × distancia', 'La energía que "desaparece" por fricción no desaparece: E_perdida = f_r · d = μs·N·d (ojo: N NO siempre es mg). En un plano inclinado N = mg·cos θ, así que la pérdida depende de la geometría. Si te piden "recorrido total hasta detenerse", parte de toda la energía inicial contra la fricción — no integres tramos por tramo por gusto.'],
    'E-CANTMOV': ['Cantidad de movimiento: vector y sistema', 'p = m·v es VECTOR: en colisiones se conserva componente por componente, no en módulo. En 2D (dos bolas que chocan en plano), proyecta sobre x e y POR SEPARADO. Y delimita el sistema: "antes" y "después" deben medirse en el mismo marco. Confundir conservación de p con conservación de E_k es el error gemelo: en elástico se conservan las dos; en inelástica, solo p.']
  };
  G.mini = err => {
    const m = MINI[err] || ['Reparo general', 'Revisa la clasificación de la ley, el DCL y el control dimensional. Vuelve al recuadro «Así se escribe en la prueba» de tu fase.'];
    return `<div class="recuadro"><b>Mini-clase · ${esc(m[0])}</b><p>${esc(m[1])}</p><p class="caption">Tu bitácora ya registró <code>${esc(err)}</code> en la Ficha de vuelo.</p></div>`;
  };

  /* ---- XP y rangos Apollo ---- */
  const RANGOS = [[0,'Cadete de Vuelo'],[150,'Piloto de Pruebas'],[350,'Comandante de Misión'],[650,'Instructor de la Casa']];
  G.xp = { get(){ return LSa('xp', 0); }, add(p){ const t = this.get() + p; LSs('xp', t); this.pintar(); return t; },
    rango(){ let r = RANGOS[0][1]; RANGOS.forEach(([um,n]) => { if (this.get() >= um) r = n; }); return r; },
    pintar(){ let el = $('#xp-barra'); if (el) el.textContent = `🚀 ${this.get()} XP · ${this.rango()}`; } };

  /* ---- Misiones: concepto, fórmula formal KaTeX, ejemplos, ejercicios ---- */
  G.renderMisiones = function () {
    if (G.__renderM_ok) return; G.__renderM_ok = true;
    const P = window.PACK_FISICA || {};
    const LATEX = window.PACK_FISICA_LATEX || {};
    G.problema = {};
    (P.ejercicios || []).forEach(e => G.problema[e.id] = e);
    (P.misiones || []).forEach((m, i) => {
      let sec = $('#mision-' + (i + 1));
      if (!sec) return;
      const t = m.tema;
      const slot = cls => { let n = sec.querySelector('.' + cls);
        if (!n) { n = document.createElement('div'); n.className = cls; sec.appendChild(n); } return n; };
      slot('slot-briefing').innerHTML =
        `<h3>${esc(m.titulo || m.title)}</h3><p>${esc(m.briefing)}</p>
         <details><summary>🧠 Recuperación a ciegas (hazlo ANTES de seguir)</summary>
         <ol>${(m.recuperacion||[]).map(p=>`<li>${esc(p)}</li>`).join('')}</ol></details>`;
      // Fórmula formal de la fase — KaTeX preferente (parche latexpatch)
      const formal = LATEX['mision.formal.' + t];
      if (formal) slot('slot-formal').innerHTML =
        `<div class="recuadro"><b>📐 La fórmula formal de esta fase</b>${G.texBlockOrLimpio(formal)}</div>`;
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
    G.autoRender(document.querySelector('main') || document.body);
  };

  G.ejemplosHTML = function (tema, P) {
    const LATEX = window.PACK_FISICA_LATEX || {};
    const ex = (P.ejemplos_fase||[]).filter(e => e.tema === tema)[0];
    const uid = 'ex-' + tema;
    const base = LATEX['ejemplo_base.' + tema];
    const solucion = ((ex && ex.F1) || []).map(p => `<li>${esc(p)}</li>`).join('') || '<li>(ejemplo de la cápsula de arriba)</li>';
    const hueco = ((ex && ex.F2) || []).map(p => `<li>${esc(p)}</li>`).join('');
    return `<details class="detalles" open><summary>🔬 AQUÍ SE APRENDE: intenta tú PRIMERO (no leas la solución todavía…)</summary>
      ${base ? `<p class="caption">Relación central de este ejemplo (tipografía KaTeX):</p>${G.texBlockOrLimpio(base)}` : ''}
      <p><b>① Tu intento (papel/libreta — esto no se guarda en ningún lado, es para pensar):</b><br>
        ${(() => { const f3=(ex && ex.F3)|| ""; return `<span class="caption">🔀 Variante para resolver solo:</span><br>${esc(f3 || "Resuelve el problema de arriba a fin, como si fuera tu prueba.")}`; })()}
        <textarea id="${uid}-borrador" rows="3" placeholder="escribe aquí tu desarrollo… (opcional si prefieres papel)"></textarea></p>
      <p><b>② ¿Trabado? Dime DÓNDE (esto abre SOLO esa ayuda, sin regalar la cuenta):</b>
        <div class="fila-botones">
          <button class="btn" onclick="G.pistaEjemplo('${uid}','ley')">¿Qué ley aplican?</button>
          <button class="btn" onclick="G.pistaEjemplo('${uid}','dcl')">¿Cómo armo el DCL / los ejes?</button>
          <button class="btn" onclick="G.pistaEjemplo('${uid}','signo')">¿Dónde están los signos?</button>
          <button class="btn" onclick="G.pistaEjemplo('${uid}','despejar')">Ya armé la ecuación, ¿cómo despejo?</button>
        </div><div id="${uid}-pistas"></div></p>
      <p><b>③ ¿Ya lo intentaste al menos 5 minutos? Recién AHORA la solución completa narrada:</b></p>
      <details class="detalles"><summary>📖 Solución completa del ejemplo (spoiler controlado…)</summary><ol>${solucion}</ol>
      ${hueco ? `<p class="caption">(Rellena mentalmente los huecos del paso contra tu propio desarrollo)</p><ol>${hueco}</ol>` : ''}</details>
      <p class="pq">🎯 <b>La lección (transfer):</b> el CAMINO de este ejemplo reaparece en los ejercicios buscando la MISMA estructura de vuelo — no la solución, el procedimiento.</p>
    </details>`;
  };
  G.pistaEjemplo = function (uid, cual) {
    const guias = {
      ley: 'Clasifica el fenómeno ANTES de la cuenta: ¿aceleración constante (MRUA)? ¿dos componentes independientes (parábola)? ¿dos marcos (relativa)? ¿reposo con fuerzas en equilibrio (ΣF=0, Στ=0)? ¿fuerza y aceleración (ΣF=m·a)?',
      dcl: 'Dibuja el cuerpo aislado y TODAS las fuerzas con rótulo (peso mg abajo, Normal ⊥ superficie, tensiones a lo largo de la cuerda, empuje en la dirección del movimiento). Ejes: +y ⊥ a la superficie (o en el movimiento), y recién después escribe ΣF por componentes.',
      signo: 'Declara el eje en una línea: «+y hacia …». Con +y arriba, g entra con −; con +y abajo (caída), con +. Si «debería» ser negativo y te dio positivo, sospecha del eje, no del valor absoluto.',
      despejar: 'Despeja EN SÍMBOLOS antes de sustituir números: menos aritmética en el camino, más control. Al sustituir, pon unidades entre paréntesis y termina con un renglón de control (¿la dimensión cuadra? ¿el orden de magnitud es sensato?).'
    };
    const t = document.getElementById(uid + '-pistas'); if (!t) return;
    t.innerHTML += `<p class="pq">🧭 ${esc(guias[cual] || '')}</p>`;
  };

  const LEYES = ['cinematica','parabolico','relativa','equilibrio','newton2'];
  const NOMBRE_LEY = { cinematica:'🚀 Cinemática/MRUA', parabolico:'🎯 Tiro Parabólico', relativa:'🛰️ Velocidad Relativa', equilibrio:'⚖️ Equilibrio Στ=ΣF=0', newton2:'💪 2ª Ley ΣF=m·a' };
  G.ejHTML = function (e, tema, k) {
    return `<div class="carta" id="ej-${e.id}"><p><b>${esc(G.limpio(e.enunciado))}</b> <span class="caption">${esc(e.fuente||'')}</span></p>
      <p class="caption"><b>① Antes de calcular:</b> ¿qué LEY aplican? (elige sin mirar nada más — la ley del examen)</p>
      <div class="fila-botones">${LEYES.map(hh => `<button class="btn" onclick="G.elegirLey('${e.id}','${hh}')">${NOMBRE_LEY[hh]}</button>`).join('')}</div>
      <div id="ley-${e.id}"></div>
      <p><input id="in-${e.id}" placeholder="tu respuesta… (ej: 38.4 m/s)" inputmode="decimal"> <button class="btn" onclick="G.verificar('${e.id}')">Verificar ✍️</button>
      <button class="btn" onclick="G.pistaMas('${e.id}',1)">💡 Pista 1</button>
      <button class="btn" onclick="G.pistaMas('${e.id}',2)">Pista 2</button>
      <button class="btn" onclick="G.pistaMas('${e.id}',3)">Pista 3</button>
      <button class="btn" onclick="G.pasos('${e.id}')">📖 Ver solución maestra</button></p><div id="out-${e.id}"></div></div>`;
  };
  G.elegirLey = function (id, escogida) {
    const e = G.problema[id]; if (!e) return;
    const ob = document.getElementById('ley-' + id); if (!ob) return;
    if (escogida === e.tema) {
      ob.innerHTML = '<p>✅ ¡Bien clasificada! Esa es la ley de esta fase. Ahora CÚMPLALA: eje declarado → ecuación en símbolos → sustitución con unidades.</p>';
      if (G.xp) G.xp.add(5);
    } else {
      ob.innerHTML = '<p>🔴 Esa no es para ESTE caso — en la prueba (y en el vuelo) elegir mal la ley arrastra toda la cuenta. Mira el fenómeno otra vez: ¿aceleración constante en una dirección? ¿dos componentes independientes? ¿dos marcos de referencia? ¿reposo? ¿fuerza desbalanceada? Elige de nuevo.</p>';
      if (window.SA && SA.FichaVuelo) SA.FichaVuelo.add({ err: 'E-CLASIF', item: 'elección: '+id, palabras: 'Clasifiqué '+escogida+' pero era '+e.tema, correccion: (e.pasos||[])[0] || '' });
    }
  };
  G.pistaMas = function (id, n) {
    const ob = document.getElementById('out-' + id);
    const pist = ['Primero: clasifica la ley y declara el eje + con su signo.', 'Escribe la ecuación EN SÍMBOLOS que contiene sólo las unknowns que tienes (y descarta la que trae la que buscas… digo la que NO te piden).', 'Sustituye con unidades entre paréntesis y termina con control dimensional y de magnitud.'][n-1] || '(pista en preparación)';
    if (ob) ob.innerHTML += `<p class="pq">💡 Pista ${n}: ${esc(pist)}</p>`;
    if (G.xp) G.xp.add(n >= 3 ? 1 : 2);
  };

  const RUTAS = { 'No supe qué ley aplicaba':'E-CLASIF', 'Armem mal el DCL / los ejes':'E-DCL', 'Hice la cuenta mal':'E-NORM', 'Legué a un resultado distinto':'E-UNID' };
  G.problema = G.problema || {};
  const byId = id => document.getElementById(id);
  G.pasosHTML = function (e) {
    const ps = (e.pasos || []);
    return `<ol>${ps.map(p => {
      const obj = (p && typeof p === 'object' && !Array.isArray(p)) ? p : null;
      const hizo = G.limpio(obj ? (obj.hizo !== undefined ? obj.hizo : p) : p);
      const porque = obj ? G.limpio(obj.porque || '') : '';
      return `<li>${esc(hizo)}${porque ? `<small class="pq">…por qué: ${esc(porque)}</small>` : ''}</li>`;
    }).join('')}</ol>`;
  };
  G.pasos = id => { const e = G.problema[id], t = byId('out-' + id); if (t && e) t.innerHTML = G.pasosHTML(e); };
  G.verificar = function (id) {
    const e = G.problema[id]; if (!e) return;
    const dIn = byId('in-' + id), out = byId('out-' + id);
    if (!dIn || !out) return;
    const respuestas = (e.resp_alt && e.resp_alt.length ? [e.resp].concat(e.resp_alt) : [e.resp]).map(v => G.limpio(v));
    if (G.ok(dIn.value, respuestas)) {
      G.xp.add(15); out.innerHTML = '<p>✅ Correcto. +15 XP. Primer intento = retrieval real.</p>';
    } else {
      out.innerHTML = `<p>❌ Distinto. Sin drama: <b>¿dónde te trabaste?</b></p>
        <div class="fila-botones">${Object.keys(RUTAS).map(r => `<button class="btn" onclick="G.diag('${id}','${r}','${e.err||''}')">${r}</button>`).join('')}</div><div id="diag-${id}"></div>`;
      if (window.SA && SA.FichaVuelo) SA.FichaVuelo.add({ err: e.err || 'E-NORM', item: G.limpio(e.enunciado).slice(0,60), palabras:'', correccion:'' });
    }
  };
  G.diag = function (id, ruta, errBase) {
    const err = RUTAS[ruta] && (ruta === 'No supe qué ley aplicaba' || ruta === 'Armem mal el DCL / los ejes') ? RUTAS[ruta] : (errBase || RUTAS[ruta] || 'E-NORM');
    const dgn = byId('diag-' + id); if (dgn) dgn.innerHTML = G.mini(err) + G.microHTML(err);
    G.xp.add(5); // pagó el error aprendiendo
  };
  G.microHTML = function (err) {
    const m = ((window.PACK_FISICA || {}).micro || []).filter(x => x.err === err)[0];
    return m ? `<p><b>Micro-drill:</b> ${esc(G.limpio(m.enunciado))} <button class="btn" onclick="this.nextElementSibling.style.display='inline'">Solución</button><span style="display:none"> ${esc(G.limpio(m.solucion_corta))} · respuesta: ${esc(G.limpio(m.resp))}</span></p>` : '';
  };

  /* ---- 🔍 Inspector de sistemas: caza el error plantado ---- */
  G.plantadoHTML = function (tema, P) {
    const ps = (P.plantados||[]).filter(x => x.tema === tema);
    if (!ps.length) return '';
    return ps.map((p, pi) => `<h4>🔍 Inspector de sistemas — ¿dónde está el error? ${ps.length>1?`· caso ${pi+1}/${ps.length}`:''}</h4>
      <p class="caption">${esc(p.pista||'Solución ya hecha. Un paso tiene un defecto. Tócalo.')}</p>
      <ol>${(p.solucion||[]).map((s,i) => `<li><button class="btn" onclick="G.cazar('${tema}',${pi},${i})">${esc(s)}</button></li>`).join('')}</ol><div id="insp-${tema}-${pi}"></div>`).join('');
  };
  G.cazar = function (tema, pi, idx) {
    const p = ((window.PACK_FISICA||{}).plantados||[]).filter(x => x.tema === tema)[pi]; if (!p) return;
    const out = $('#insp-' + tema + '-' + pi); if (!out) return;
    if (idx === p.paso_error_idx) {
      G.xp.add(20);
      out.innerHTML = `<p>🎯 ¡Cazado! Era <code>${esc(p.error_code)}</code>. Así se corrige:</p><ol>${(p.corregido||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`;
      if (window.SA && SA.FichaVuelo) SA.FichaVuelo.add({ err: p.error_code, item: 'Inspector · ' + tema, palabras: 'Detecté el error plantado', correccion: (p.corregido||[]).slice(-1)[0] || '' });
    } else { out.innerHTML = '<p>✖ Ese paso está limpio. Sigue rastreando…</p>'; }
  };

  document.addEventListener('DOMContentLoaded', G.renderMisiones);
  if (document.readyState !== 'loading') G.renderMisiones();
})();
