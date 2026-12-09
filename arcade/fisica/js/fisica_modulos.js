/* ============================================================
   FISICA_MODULOS — "Misión Apolo": ¿Qué LEY aplican? · Ficha de Vuelo
   · Flashcards SM-2 (KaTeX) · JEFE · Campaña · Inspector consolidado
   · 🌗 Laboratorio: simulador de ALUNIZAJE (física coherente).
   Clonado-adaptado de modulos_safari.js + engine_extra.js. CERO náutico.
   Clasificación EXACTA del banco: cinematica|parabolico|relativa|
   equilibrio|newton2. Fórmula preferente: PACK_FISICA_LATEX.
   ============================================================ */
(function () {
  'use strict';
  const SA = (window.SA = window.SA || {});
  const G = (window.G = window.G || {});
  const _escStr = t => String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const s = v => { if(v==null) return ''; if(typeof v==='string') return _escStr(v); if(Array.isArray(v)) return v.map(x=>s(x)).join(' · '); if(typeof v==='object'){ const pk=v.texto??v.valor??v.hizo??v.porque??v.enunciado??v.titulo??null; if(typeof pk==='string') return _escStr(pk); try { const j=JSON.stringify(v); return _escStr(j.length > 300 ? j.slice(0,300)+'…' : j); } catch(e){ return _escStr(String(v)); } } return _escStr(String(v)); };
  const esc = s;
  const LATEX = () => window.PACK_FISICA_LATEX || {};
  const PACK = () => window.PACK_FISICA || {};
  const LS = {
    get(k, d) { try { return JSON.parse(localStorage.getItem('apol_' + k)) ?? d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('apol_' + k, JSON.stringify(v)); } catch (e) { /* modo privado */ } }
  };

  /* ---------- 1 · FICHA DE VUELO (autoexplicación, códigos físicos) ---------- */
  const CODES = ['E-SIGNG','E-GRAV','E-UNID','E-CLASIF','E-PARA','E-ANG','E-REL','E-VMED','E-DCL','E-ESTAT','E-TORQ','E-NORM','E-ENERG','E-CONSERV','E-PERDIDA','E-CANTMOV'];
  SA.FichaVuelo = {
    add(ficha) { const log = LS.get('ficha_vuelo', []); log.push(Object.assign({ ts: Date.now() }, ficha)); LS.set('ficha_vuelo', log); return log.length; },
    log() { return LS.get('ficha_vuelo', []); },
    resumen() {
      const log = this.log(), dias = [...new Set(log.map(f => new Date(f.ts).toISOString().slice(0,10)))].slice(-7);
      const grid = CODES.map(c => ({ code: c, porDia: dias.map(d => log.filter(f => f.err === c && new Date(f.ts).toISOString().slice(0,10) === d).length) }));
      const hoy = new Date().toISOString().slice(0,10);
      const conteo = {};
      log.filter(f => new Date(f.ts).toISOString().slice(0,10) === hoy).forEach(f => conteo[f.err] = (conteo[f.err]||0)+1);
      const dominante = Object.entries(conteo).sort((a,b)=>b[1]-a[1])[0] || ['—',0];
      return { dias, grid, dominante, total: log.length };
    },
    render(target) {
      const r = this.resumen(), el = document.querySelector(target);
      if (!el) return;
      const filas = r.grid.filter(g => g.porDia.some(n => n>0)).map(g =>
        `<tr><td><code>${s(g.code)}</code></td>${g.porDia.map(n => `<td class="${n?'calor-'+Math.min(n,3):'calor-0'}">${n||'·'}</td>`).join('')}</tr>`).join('') || '<tr><td colspan="8" class="calor-0">Bitácora limpia: sin errores registrados todavía.</td></tr>';
      const incidentes = this.log().slice(-8).reverse().map(f =>
        `<li class="ficha"><b>${s(f.err)}</b> · ${s(f.item||'')}<br>Mis palabras: <i>${s(f.palabras||'(en blanco)')}</i><br>Corrección: ${s(f.correccion||'')}</li>`).join('');
      el.innerHTML = `
        <h3>📋 Ficha de vuelo — bitácora de errores</h3>
        <p class="caption">Escribir el error con TUS palabras es lo que más fija la corrección (efecto de autoexplicación). Códigos: E-SIGNG signos · E-GRAV gravedad lunar/Tierra · E-UNID dimensional · E-CLASIF ley mal elegida · E-PARA parábola · E-ANG ángulos · E-REL marco de referencia · E-VMED rapidez≠velocidad · E-DCL diagrama · E-ESTAT equilibrio · E-TORQ torque · E-NORM normal/fricción · E-ENERG trabajo/energía · E-CONSERV conservación E_mec · E-PERDIDA fricción · E-CANTMOV cantidad de movimiento.</p>
        <p><b>Error dominante de hoy:</b> <code>${s(String(r.dominante[0]))}</code> (${s(String(r.dominante[1]))} casos) · total histórico: ${s(String(r.total))}</p>
        <table class="grilla"><tr><th>code</th>${r.dias.map(d=>`<th>${s(d.slice(5))}</th>`).join('')}</tr>${filas}</table>
        <button class="btn" onclick="window.print()">🖨️ Imprimir ficha</button>
        <ul>${incidentes}</ul>`;
    }
  };

  /* ---------- 2 · 🛃 CONTROL DE MISIÓN — «¿QUÉ LEY APLICAN?» ---------- */
  const LEYES5 = [
    { c: 'cinematica', t: '🚀 Cinemática/MRUA' },
    { c: 'parabolico', t: '🎯 Tiro Parabólico' },
    { c: 'relativa',   t: '🛰️ Velocidad Relativa' },
    { c: 'equilibrio', t: '⚖️ Equilibrio Στ=ΣF=0' },
    { c: 'newton2',    t: '💪 Segunda Ley ΣF=m·a' }
  ];
  SA.Leyes = {
    mazo() {
      const p = PACK().aduanero || [];
      return p.length ? p : [
        { id:'demo1', integral:'Un cohete parte del reposo y acelera uniformes. ¿Velocidad a los t?', clasif:'cinematica', explicacion_corta:'aceleración constante: MRUA' },
        { id:'demo2', integral:'Dos cápsulas se acercan una a la otra. ¿Velocidad de cierre?', clasif:'relativa', explicacion_corta:'v_AB = v_A − v_B por componentes' },
        { id:'demo3', integral:'Una viga cuelga inmóvil de dos cables. ¿Tensiones?', clasif:'equilibrio', explicacion_corta:'ΣF=0 y Στ=0' }
      ];
    },
    nuevo(turnoS = 15, segundos = 90) {
      const mazo = this.mazo().slice().sort(() => Math.random()-0.5);
      return { cola: mazo.slice(0, turnoS), seg: segundos, puntos: 0, combo: 0, confusion: {}, vistos: 0 };
    },
    intentar(estado, eleccion) {
      const c = estado.cola[estado.vistos++]; if (!c) return null;
      const ok = eleccion === c.clasif;
      if (ok) { estado.combo++; estado.puntos += 10 + Math.min(estado.combo,5)*2; }
      else { estado.combo = 0; estado.seg = Math.max(0, estado.seg - 3);
             const k = c.clasif + '→' + eleccion;
             estado.confusion[k] = (estado.confusion[k]||0)+1;
             SA.FichaVuelo.add({ err: 'E-CLASIF', item: c.integral, palabras: 'Clasifiqué mal en Control de Misión: ' + k, correccion: c.explicacion_corta }); }
      return { ok, esperado: c.clasif, explicacion: c.explicacion_corta, caso: c.integral };
    },
    postMortem(estado) {
      const conf = Object.entries(estado.confusion).sort((a,b)=>b[1]-a[1]);
      return { puntos: estado.puntos, confusiones: conf,
               drill: conf.length ? `Micro-drill pedido: practicar el par ${conf[0][0]}` : '🎯 Control impecable: 0 confusiones.' };
    },
    render(target) {
      const el = document.querySelector(target); if (!el) return;
      el.innerHTML = `<h3>🛃 Control de Misión — ¿QUÉ LEY APLICAN?</h3>
        <p class="caption">Pasan casos de vuelo por el escáner de Houston: <b>clasifica la ley ANTES de calcular</b>
        (la ley del examen). 90 s · combo ×5 · fallo = −3 s.</p>
        <div id="ldn-estado"></div><div id="ldn-carta" class="carta"></div>
        <div class="fila-botones">
          ${LEYES5.map(L => `<button class="btn" data-c="${L.c}">${L.t}</button>`).join('')}
        </div><div id="ldn-out"></div>`;
      let E = null, timer = null;
      const $q = q => el.querySelector(q);
      const pintar = () => { $q('#ldn-estado').innerHTML = E
        ? `⏱ ${E.seg}s · 🎯 ${E.puntos} · 🔥 ×${E.combo} · ${E.vistos}/${E.cola.length}` : '';
        const c = E && E.cola[E.vistos];
        $q('#ldn-carta').textContent = c ? c.integral : (E ? '—' : '▶ Toca una clasificación para empezar la ronda.'); };
      const fin = () => { clearInterval(timer); const pm = SA.Leyes.postMortem(E);
        $q('#ldn-carta').textContent = '🏁 TURNO TERMINADO'; $q('#ldn-estado').innerHTML = '';
        $q('#ldn-out').innerHTML = `<p><b>${pm.puntos} puntos.</b> ${s(pm.drill)}</p>` +
          (pm.confusiones.map(([k,n])=>`<p>Confusión: <code>${s(k)}</code> ×${s(String(n))}</p>`).join('') || ''); E = null; };
      el.querySelectorAll('[data-c]').forEach(b => b.onclick = () => {
        if (!E) { E = SA.Leyes.nuevo(); timer = setInterval(() => { E.seg--; pintar(); if (E.seg<=0 || E.vistos>=E.cola.length) fin(); }, 1000); }
        const r = SA.Leyes.intentar(E, b.dataset.c);
        if (r) $q('#ldn-out').innerHTML = (r.ok ? '✅ ' : `❌ era <b>${s(r.esperado)}</b>. `) + s(r.explicacion);
        pintar(); });
      pintar();
    }
  };

  /* ---------- 3 · 🃏 FLASHCARDS SM-2 (dorso con KaTeX preferente) ---------- */
  G.Flash = {
    estado() { return LS.get('sm2', {}); },
    calificar(i, q) {
      const e = this.estado(); const c = e[i] || { ef: 2.5, n: 0, prox: Date.now() };
      c.n = q === 2 ? c.n + 1 : 0;
      c.ef = Math.max(1.3, c.ef + (0.1 - (2 - q) * (0.08 + (2 - q) * 0.02)));
      const paso = c.n === 0 ? 1 : c.n === 1 ? 2 : Math.round(6 * Math.pow(c.ef, c.n - 1));
      c.prox = Date.now() + paso * 864e5;
      e[i] = c; LS.set('sm2', e); return c.prox;
    },
    debiendo() {
      const e = this.estado(), now = Date.now();
      return (PACK().flashcards || []).map((t, i) => ({ t, i })).filter(x => !e[x.i] || e[x.i].prox <= now);
    },
    dorsoHTML(i, t) {
      const l = LATEX()['flashcard.' + i];
      return l && G.texOrLimpio ? G.texOrLimpio(l, t.dorso) : esc(t.dorso);
    },
    render() {
      const el = document.querySelector('#slot-flashcards'); if (!el) return;
      const due = this.debiendo();
      el.innerHTML = `<h3>🃏 Flashcards — repaso espaciado (SM-2)</h3>
        <p class="caption">Se te presentan justo cuando estás por olvidarlas. Repaso del día: <b>${due.length}</b> tarjetas. Fórmulas en tipografía real KaTeX.</p>
        <div id="fc-area">${due.length ? '' : '✅ Sin tarjetas pendientes. Vuelve más tarde (el espaciamiento es el que barre).'}</div>`;
      if (!due.length) return;
      this.mostrar(due[0], due);
      G.autoRender(el);
    },
    mostrar(x) {
      document.querySelector('#fc-area').innerHTML = `<div class="carta"><p><b>${esc(x.t.frente)}</b></p>
        <button class="btn" onclick="G.Flash.voltear(${x.i})">Voltear</button></div>`;
    },
    voltear(i) {
      const t = (PACK().flashcards || [])[i]; if (!t) return;
      document.querySelector('#fc-area').innerHTML = `<div class="carta"><p><b>${esc(t.frente)}</b></p><p>${this.dorsoHTML(i, t)}</p>
        <div class="fila-botones">
        <button class="btn" onclick="G.Flash.responder(${i},0)">✖ Mal</button>
        <button class="btn" onclick="G.Flash.responder(${i},1)">◐ Dudoso</button>
        <button class="btn" onclick="G.Flash.responder(${i},2)">✔ Bien</button></div></div>`;
      const fc = document.querySelector('#slot-flashcards'); if (fc) G.autoRender(fc);
    },
    responder(i, q) {
      this.calificar(i, q);
      if (G.xp) G.xp.add(q === 2 ? 5 : 2);
      this.render();
    }
  };

  /* ---------- 4 · 🔥 JEFE FINAL — mezcla intercalada cronometrada ---------- */
  G.Jefe = {
    armar() {
      const ej = PACK().ejercicios || [];
      const toma = (tema, n) => ej.filter(e => e.tema === tema).sort(() => Math.random() - 0.5).slice(0, n);
      return [].concat(toma('mrua', 2), toma('parabolico', 1), toma('relativa', 1), toma('equilibrio', 1), toma('dcl_newton', 1))
        .sort(() => Math.random() - 0.5).slice(0, 6);
    },
    render() {
      const el = document.querySelector('#slot-jefe-final'); if (!el) return;
      el.innerHTML = `<h3>🔥 EL JEFE — ventana de reentrada</h3>
        <p class="caption">6 ítems intercalados de las 5 fases, cronometrados. Sin pistas mientras respondes: el examen no da pistas. Al terminar: post-mortem con tus error-codes.</p>
        <button class="btn" id="jefe-go">⚔️ Enfrentar al Jefe</button><div id="jefe-out"></div>`;
      let E = null;
      el.querySelector('#jefe-go').onclick = () => { E = { items: this.armar(), v: 0, t0: Date.now(), fallos: [] }; this.paso(); };
      this.paso = () => {
        const it = E.items[E.v];
        document.querySelector('#jefe-out').innerHTML = it ? `<div class="carta"><p><b>${esc(G.limpio(it.enunciado))}</b></p>
          <p><input id="jf-in" placeholder="respuesta…" inputmode="decimal"> <button class="btn" onclick="G.Jefe.responder()">Siguiente</button></p>
          <p class="caption">ítem ${E.v + 1}/6 · ${((Date.now() - E.t0) / 1e3) | 0}s</p></div>` : this.fin();
      };
      this.responder = () => {
        const it = E.items[E.v], d = document.querySelector('#jf-in').value;
        const alts = it.resp_alt && it.resp_alt.length ? [it.resp].concat(it.resp_alt) : [it.resp];
        if (!G.ok(d, alts)) {
          E.fallos.push(it.err || 'E-NORM');
          SA.FichaVuelo.add({ err: it.err || 'E-NORM', item: 'JEFE · ' + G.limpio(it.enunciado).slice(0, 50), palabras: '', correccion: (it.pasos || []).slice(-1)[0] || '' });
        } else if (G.xp) G.xp.add(25);
        E.v++; this.paso();
      };
      this.fin = () => {
        const min = Math.round((Date.now() - E.t0) / 6e4);
        const conteo = {}; E.fallos.forEach(c => conteo[c] = (conteo[c] || 0) + 1);
        const top = Object.entries(conteo).sort((a, b) => b[1] - a[1]);
        const plan = top.map(([c, n]) => `<p>📡 <code>${c}</code> ×${n} → mini-clase disponible en el Inspector de tu fase.</p>`).join('');
        return `<p class="veredicto nivel${E.fallos.length ? 1 : 3}"><b>${E.fallos.length ? 'REPAROS NECESARIOS' : '🟢 JEFE DERROTADO'}</b> · ${min} min · ${6 - E.fallos.length}/6</p>${plan}
          ${top.length ? '<p>Tus últimas 2 h: SOLO eso, en papel.</p>' : '<p>Últimas 2 h: fórmulas + suelta el lápiz 45 min antes. 🛬</p>'}`;
      };
    }
  };

  /* ---------- 5 · 🗓️ CAMPAÑA — protocolo con "¿Qué hago ahora?" ---------- */
  /* Examen REAL confirmado por la cátedra: Control 2 Supervisado Remoto,
     mié 17-dic-2026 19:30, un solo intento. Todo el protocolo se calibra
     contra ESA hora objetiva (H-2:00 = 17-dic 17:30). */
  const EXAMEN_MS = new Date('2026-12-17T19:30:00-03:00').getTime();
  G.Campana = {
    cuenta() {
      const rest = EXAMEN_MS - Date.now();
      if (rest <= 0) return '⏰ La ventana de lanzamiento YA comenzó (o pasó). Revisa tu bitácora y respira.';
      const d = Math.floor(rest / 864e5), h = Math.floor((rest % 864e5) / 36e5), m = Math.floor((rest % 36e5) / 6e4);
      return `⏳ T−${d} d ${h} h ${m} min hasta el despegue — mié 17-dic 19:30 · Control 2 Supervisado Remoto · UN SOLO INTENTO. Preparación H-2:00: ese mismo día 17:30.`;
    },
    render() {
      const el = document.querySelector('#slot-protocolo'); if (!el) return;
      const bloques = ((PACK().protocolo || {}).bloques) || [];
      const pre = ((PACK().protocolo || {}).pre_prueba) || [];
      const hechos = LS.get('campana', {});
      el.innerHTML = `<h3>🗓️ Campaña de vuelo — cuenta regresiva al 17-dic 19:30</h3>
        <p class="veredicto nivel2"><b>${s(this.cuenta())}</b></p>
        <p class="caption">Bloques de 25-45 min con acción específica. Nada de "repasar". Marca al terminar cada uno.</p>
        <ol>${bloques.map((b, i) => `<li class="${hechos[i] ? 'ok' : ''}"><label>
          <input type="checkbox" ${hechos[i] ? 'checked' : ''} onchange="G.Campana.marcar(${i},this.checked)">
          <b>${s(b.dia)} ${s(b.hora || '')}</b> — ${s(b.accion)} <span class="caption">(${s(b.seccion || '')}) · ${s(b.porque || '')}</span></label></li>`).join('')}</ol>
        ${pre.length ? `<details class="detalles"><summary>🎒 Checklist pre-prueba (H-2:00)</summary><ul>${pre.map(p=>`<li>${s(p)}</li>`).join('')}</ul></details>` : ''}
        <button class="btn" onclick="G.Campana.ahora()">🧭 ¿Qué hago ahora?</button><div id="camp-out"></div>`;
      this.ahora = () => {
        const i = bloques.findIndex((b, k) => !hechos[k]);
        document.querySelector('#camp-out').innerHTML = i < 0 ? '<p>🏁 Campaña completa. Cierra 45 min antes y a volar.</p>'
          : `<p>➡️ <b>Siguiente bloque:</b> ${s(bloques[i].accion)} (${s(bloques[i].seccion || '')})</p>`;
      };
    },
    marcar(i, v) { const c = LS.get('campana', {}); c[i] = v; LS.set('campana', c); }
  };

  /* ---------- 6 · 🔍 INSPECTOR CONSOLIDADO (todos los plantados) ---------- */
  SA.Inspector = {
    render(target) {
      const el = document.querySelector(target); if (!el || !G.plantadoHTML) return;
      const temas = [...new Set((PACK().plantados || []).map(p => p.tema))];
      el.innerHTML = `<h3>🔍 Inspector de sistemas — soluciones con error plantado</h3>
        <p class="caption">Soluciones ya hechas CON UN DEFECTO escondido: cazarlo es lo más parecido a detectar una incidencia en tiempo real. Un error por solución; tócalo cuando creas verlo.</p>` +
        temas.map(t => G.plantadoHTML(t, PACK())).join('');
    }
  };

  /* ---------- 7 · 🌗 LABORATORIO — SIMULADOR DE ALUNIZAJE ---------- */
  SA.LabAlunizaje = {
    render(target) {
      const el = document.querySelector(target); if (!el) return;
      const REDUCED = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      el.innerHTML = `<h3>🌗 Laboratorio — simulador de alunizaje</h3>
        <p class="caption">Descensor lunar: altura <b>h(t)</b>, velocidad <b>v(t)</b>, empuje del motor y combustible.
        Aterriza suave: contacto con |v| ≤ 2 m/s o el águila se estrella. Física: a = −g<sub>L</sub> + empuje; g<sub>L</sub> = 1,62 m/s².</p>
        <div id="lab-read" class="readouts"></div>
        <canvas id="lab-cv" height="240" aria-label="Gráficas de altura y velocidad en vivo"></canvas>
        <div class="fila-botones">
          <button class="btn" id="lab-motor">🔥 ENCENDER MOTOR</button>
          <button class="btn" id="lab-paso">⏭ Paso +1 s</button>
          <button class="btn" id="lab-reset">⟲ Reiniciar descenso</button>
        </div>
        <div id="lab-ver"></div>
        <p class="caption" id="lab-form"></p>`;
      const LATEX_LAB = 'a = -g_L + \\dfrac{T}{m} \\qquad v(t) = v_{0} + a\\,t \\qquad h(t) = h_{0} + v_{0}\\,t + \\tfrac{1}{2}\\,a\\,t^{2}';
      const fm = document.querySelector('#lab-form');
      if (fm && G.texOrLimpio) { fm.innerHTML = 'Modelo del simulador: ' + G.texOrLimpio(LATEX_LAB, 'a = −g_L + T/m;  v(t) = v₀ + a·t;  h(t) = h₀ + v₀·t + ½·a·t²'); G.autoRender(fm); }

      const GL = 1.62, H0 = 100, V0 = -18, AT = 10.5, QUEMA = 0.10, VTOQUE = 2;
      let S = null, raf = null, last = 0;
      const reset = () => { S = { h: H0, v: V0, fuel: 100, motor: false, t: 0, fin: null, hist: [{ t: 0, h: H0, v: V0 }] }; document.querySelector('#lab-ver').innerHTML = ''; };
      const step = dt => {
        if (!S || S.fin !== null) return;
        const empuje = S.motor && S.fuel > 0;
        if (empuje) S.fuel = Math.max(0, S.fuel - QUEMA * 100 * dt);
        const a = -GL + (empuje ? AT : 0);
        S.v += a * dt; S.h += S.v * dt; S.t += dt;
        if (S.h <= 0) { S.h = 0;
          S.fin = Math.abs(S.v) <= VTOQUE ? 'ok' : 'crash';
          S.motor = false;
          const v = document.querySelector('#lab-ver');
          if (S.fin === 'ok') { v.innerHTML = '<p class="veredicto nivel3"><b>🦅 ALUNIZAJE SUAVE — el águila posó.</b> Contacto a |v| = ' + Math.abs(S.v).toFixed(2) + ' m/s. +30 XP Houston te felicita.</p>'; if (G.xp) G.xp.add(30); }
          else { v.innerHTML = '<p class="veredicto nivel0"><b>💥 IMPACTO.</b> Tocaste a |v| = ' + Math.abs(S.v).toFixed(2) + ' m/s (límite ' + VTOQUE + ' m/s). Registra E-NORM: planifica el encendido ANTES — la desaceleración también se calcula.</p>';
            SA.FichaVuelo.add({ err: 'E-NORM', item: 'Lab alunizaje: impacto a ' + Math.abs(S.v).toFixed(2) + ' m/s', palabras: '', correccion: 'Anticipa: enciende cuando v₀²/(2·a_empuje) quepa en tu altura restante.' }); }
        }
        S.hist.push({ t: S.t, h: S.h, v: S.v }); if (S.hist.length > 600) S.hist.shift();
      };
      const pintar = () => {
        const cv = document.querySelector('#lab-cv'); if (!cv || !S) return;
        const dpr = window.devicePixelRatio || 1, w = cv.clientWidth || 360, hgt = 240;
        if (cv.width !== Math.round(w*dpr)) { cv.width = Math.round(w*dpr); cv.height = Math.round(hgt*dpr); }
        const ctx = cv.getContext('2d'); ctx.setTransform(dpr,0,0,dpr,0,0);
        ctx.clearRect(0,0,w,hgt);
        const tMax = Math.max(10, S.t*1.1);
        const X = t => 34 + (w-50) * (t/tMax);
        const Yh = hh => 16 + (hgt-52) * (1 - hh/H0);
        // ejes
        ctx.strokeStyle = '#233047'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(34,16); ctx.lineTo(34,hgt-26); ctx.lineTo(w-10,hgt-26); ctx.stroke();
        // línea de aterrizaje suave (|v|<=2 en h=0 implícito) + suelo
        ctx.strokeStyle = '#2f9e63'; ctx.setLineDash([5,4]);
        ctx.beginPath(); ctx.moveTo(34,Yh(0)); ctx.lineTo(w-10,Yh(0)); ctx.stroke(); ctx.setLineDash([]);
        // curva h(t)
        ctx.strokeStyle = '#4fc3f7'; ctx.lineWidth = 2; ctx.beginPath();
        S.hist.forEach((p,i)=>{ const x=X(p.t), y=Yh(Math.max(0,p.h)); i?ctx.lineTo(x,y):ctx.moveTo(x,y); }); ctx.stroke();
        // curva v(t) escalada: v∈[V0, ~0] → mitad inferior
        ctx.strokeStyle = '#ff6a3d'; ctx.lineWidth = 2; ctx.beginPath();
        S.hist.forEach((p,i)=>{ const x=X(p.t); const y = hgt-26 - (Math.max(V0,Math.min(0,p.v))/V0)*(hgt*0.42); i?ctx.lineTo(x,y):ctx.moveTo(x,y); }); ctx.stroke();
        // labels
        ctx.fillStyle = '#9db0c8'; ctx.font = '11px system-ui';
        ctx.fillText('h(t) m', 38, 24); ctx.fillStyle = '#4fc3f7'; ctx.fillText('altura', 78, 24);
        ctx.fillStyle = '#ff6a3d'; ctx.fillText('velocidad (↓ negativo)', 120, 24);
        ctx.fillStyle = '#9db0c8'; ctx.fillText('0', 24, Yh(0)+4); ctx.fillText(S.t.toFixed(1)+'s', w-40, hgt-10);
        // lecturas
        const empuje = S.motor && S.fuel > 0;
        document.querySelector('#lab-read').innerHTML =
          `<div class="readout"><small>altura h</small><strong>${S.h.toFixed(1)} m</strong></div>
           <div class="readout"><small>velocidad v</small><strong>${S.v.toFixed(2)} m/s</strong></div>
           <div class="readout"><small>aceleración</small><strong>${(-GL + (empuje?AT:0)).toFixed(2)} m/s²</strong></div>
           <div class="readout"><small>combustible</small><strong>${S.fuel.toFixed(0)} %</strong></div>`;
        const bm = document.querySelector('#lab-motor');
        if (bm) { bm.textContent = S.motor ? '⛔ APAGAR MOTOR' : '🔥 ENCENDER MOTOR'; bm.disabled = S.fin !== null || S.fuel <= 0; }
      };
      const loop = ts => { if (!S) return;
        if (!last) last = ts; const dt = Math.min(0.05, (ts - last)/1000); last = ts;
        if (S.fin === null && !REDUCED) { step(dt); pintar(); raf = requestAnimationFrame(loop); }
        else { pintar(); } };
      el.querySelector('#lab-motor').onclick = () => { if (S && S.fin === null) { S.motor = !S.motor; pintar(); } };
      el.querySelector('#lab-paso').onclick = () => { if (S) { for (let i=0;i<20 && S.fin===null;i++) step(0.05); pintar(); } };
      el.querySelector('#lab-reset').onclick = () => { reset(); pintar(); };
      reset(); pintar();
      if (!REDUCED) { reset(); raf = requestAnimationFrame(loop); }
      window.addEventListener('resize', () => { if (S) pintar(); });
    }
  };

  /* ---------- Montaje (tolera shell sin algunos slots) ---------- */
  SA.mountAll = function () {
    const asegurar = (id, tras) => {
      let n = document.getElementById(id);
      if (!n) { n = document.createElement('section'); n.id = id; n.className = 'bloque';
        const ref = document.querySelector(tras) || document.body;
        if (ref.nextSibling) ref.parentNode.insertBefore(n, ref.nextSibling); else ref.parentNode.appendChild(n); }
      return '#' + id;
    };
    SA.FichaVuelo.render(asegurar('slot-ficha', '#slot-jefe'));
    SA.LabAlunizaje.render(asegurar('slot-lab', '#slot-ficha'));
    SA.Inspector.render(asegurar('slot-inspector', '#mision-5'));
    SA.Leyes.render('#slot-jefe');
    const jf = document.getElementById('slot-jefe');
    if (jf && !document.getElementById('slot-jefe-final')) {
      const d = document.createElement('div'); d.id = 'slot-jefe-final'; d.style.marginTop = '30px'; jf.appendChild(d);
    }
    G.Flash.render();
    G.Jefe.render();
    G.Campana.render();
    if (G.xp) G.xp.pintar();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', SA.mountAll);
  else SA.mountAll();
})();
