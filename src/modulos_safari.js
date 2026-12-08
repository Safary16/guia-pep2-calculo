/* ============================================================
   MÓDULOS SAFARI — El Aduanero · Ficha de Vuelo · Vuelo de Repaso
   Autoría: Safari. Para "Misión Final: El Puerto de las Integrales".
   Se engancha a window.PACK (ver ARQUITECTURA_ARCADE.md). Todo offline.
   Principio: CLASIFICAR antes que CALCULAR (la ley del examen).
   ============================================================ */
(function () {
  'use strict';
  const SA = (window.SA = window.SA || {});
  const _escStr = t => String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const s = v => { if(v==null) return ''; if(typeof v==='string') return _escStr(v); if(Array.isArray(v)) return v.map(x=>s(x)).join(' · '); if(typeof v==='object'){ const pk=v.texto??v.valor??v.hizo??v.porque??v.enunciado??v.titulo??null; if(typeof pk==='string') return _escStr(pk); if ('clase' in v || 'archivo' in v || 'tiempo' in v) return ''; try { const j=JSON.stringify(v); return _escStr(j.length > 300 ? j.slice(0,300)+'…' : j); } catch(e){ return _escStr(String(v)); } } return _escStr(String(v)); };
  const esc = s;
  const LS = {
    get(k, d) { try { return JSON.parse(localStorage.getItem('sa_' + k)) ?? d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('sa_' + k, JSON.stringify(v)); } catch (e) { /* modo privado */ } }
  };

  /* ---------- 1 · FICHA DE VUELO DE ERRORES (autoexplicación) ---------- */
  SA.FichaVuelo = {
    add(ficha) {                       // {err, item, palabras, correccion, ts}
      const log = LS.get('ficha_vuelo', []);
      log.push(Object.assign({ ts: Date.now() }, ficha));
      LS.set('ficha_vuelo', log);
      return log.length;
    },
    log() { return LS.get('ficha_vuelo', []); },
    /** Grilla de calor error-code × día (últimos 7 días) + dominante de hoy. */
    resumen() {
      const log = this.log(), codes = ['E-FOND','E-BOUND','E-SIGN','E-U','E-LIATE','E-ALG','E-TFC','E-PRIM'];
      const dias = [...new Set(log.map(f => new Date(f.ts).toISOString().slice(0,10)))].slice(-7);
      const grid = codes.map(c => ({ code: c, porDia: dias.map(d => log.filter(f => f.err === c && new Date(f.ts).toISOString().slice(0,10) === d).length) }));
      const hoy = new Date().toISOString().slice(0,10);
      const conteo = {};
      log.filter(f => new Date(f.ts).toISOString().slice(0,10) === hoy).forEach(f => conteo[f.err] = (conteo[f.err]||0)+1);
      const dominante = Object.entries(conteo).sort((a,b)=>b[1]-a[1])[0] || ['—',0];
      return { dias, grid, dominante, total: log.length };
    },
    /** Ficha imprimible estilo incidente operativo. */
    render(target) {
      const r = this.resumen(), el = document.querySelector(target);
      if (!el) return;
      const filas = r.grid.filter(g => g.porDia.some(n => n>0)).map(g =>
        `<tr><td><code>${s(g.code)}</code></td>${g.porDia.map(n => `<td class="${n?'hit':''}">${n||'·'}</td>`).join('')}</tr>`).join('');
      const incidentes = this.log().slice(-8).reverse().map(f =>
        `<li class="ficha"><b>${s(f.err)}</b> · ${s(f.item||'')}<br>Mis palabras: <i>${s(f.palabras||'(en blanco)')}</i><br>Corrección: ${s(f.correccion||'')}</li>`).join('');
      el.innerHTML = `
        <h3>📋 Registro de vuelo — errores</h3>
        <p class="caption">Escribir el error con TUS palabras es lo que más fija la corrección (efecto de autoexplicación).</p>
        <p><b>Error dominante de hoy:</b> <code>${s(r.dominante[0])}</code> (${s(String(r.dominante[1]))} casos) · total histórico: ${s(String(r.total))}</p>
        <table class="grilla"><tr><th>code</th>${r.dias.map(d=>`<th>${s(d.slice(5))}</th>`).join('')}</tr>${filas}</table>
        <button class="btn" onclick="window.print()">🖨️ Imprimir ficha</button>
        <ul>${incidentes}</ul>`;
    }
  };

  /* ---------- 2 · 🛃 EL ADUANERO — clasifica antes de calcular ---------- */
  SA.Aduanero = {
    mazo() {
      const p = (window.PACK && window.PACK.aduanero) || [];
      return p.length ? p : [
        { id:'demo1', integral:'∫ x·eˣ dx', clasif:'partes', explicacion_corta:'polinomio × exponencial: LIATE (u = x)' },
        { id:'demo2', integral:'∫ 2x·(x²+1)⁵ dx', clasif:'sustitucion', explicacion_corta:'aparece la derivada de una subexpresión: u = x²+1' },
        { id:'demo3', integral:'∫ eˣ dx', clasif:'ninguna', explicacion_corta:'directa de la tabla; ninguna técnica' }
      ];
    },
    nuevo(turnoS = 15, segundos = 90) {
      const mazo = this.mazo().slice().sort(() => Math.random()-0.5);
      return { cola: mazo.slice(0, turnoS), seg: segundos, puntos: 0, combo: 0,
               confusion: {}, vistos: 0 };
    },
    /** Clasifica 1 carta. Devuelve {ok, esperado, explicacion}. */
    intentar(estado, eleccion) {
      const c = estado.cola[estado.vistos++]; if (!c) return null;
      const ok = eleccion === c.clasif;
      if (ok) { estado.combo++; estado.puntos += 10 + Math.min(estado.combo,5)*2; }
      else { estado.combo = 0; estado.seg = Math.max(0, estado.seg - 3);
             const k = c.clasif + '→' + eleccion;
             estado.confusion[k] = (estado.confusion[k]||0)+1;
             SA.FichaVuelo.add({ err: c.clasif==='partes'?'E-LIATE':c.clasif==='sustitucion'?'E-U':'E-PRIM',
                                 item: c.integral, palabras: 'Clasifiqué mal en El Aduanero: ' + k,
                                 correccion: c.explicacion_corta }); }
      return { ok, esperado: c.clasif, explicacion: c.explicacion_corta, integral: c.integral };
    },
    /** Fin de turno: tabla de confusiones + micro-drill sugerido. */
    postMortem(estado) {
      const conf = Object.entries(estado.confusion).sort((a,b)=>b[1]-a[1]);
      return { puntos: estado.puntos, confusiones: conf,
               drill: conf.length ? `Micro-drill pedido: practicar el par ${conf[0][0]}` : '🎯 Aduana impecable: 0 confusiones.' };
    },
    render(target) {
      const el = document.querySelector(target); if (!el) return;
      el.innerHTML = `<h3>🛃 El Aduanero</h3>
        <p class="caption">Pasan integrales por el escáner: <b>clasifica antes de calcular</b>.
        90s · combo x5 · fallo = −3s. Es la decisión que gana la prueba.</p>
        <div id="adn-estado"></div><div id="adn-carta" class="carta"></div>
        <div class="fila-botones">
          <button class="btn" data-c="sustitucion">🔁 SUSTITUCIÓN</button>
          <button class="btn" data-c="partes">🧰 POR PARTES</button>
          <button class="btn" data-c="ninguna">🚫 NINGUNA</button>
        </div><div id="adn-out"></div>`;
      let E = null, timer = null;
      const $ = s => el.querySelector(s);
      const pintar = () => { $('#adn-estado').innerHTML = E
        ? `⏱ ${E.seg}s · 🎯 ${E.puntos} · 🔥 x${E.combo} · ${E.vistos}/${E.cola.length}` : '';
        const c = E && E.cola[E.vistos];
        $('#adn-carta').textContent = c ? c.integral : (E ? '—' : '▶ Toca una clasificación para empezar la ronda.'); };
      const fin = () => { clearInterval(timer); const pm = SA.Aduanero.postMortem(E);
        $('#adn-carta').textContent = '🏁 TURNO TERMINADO'; $('#adn-estado').innerHTML = '';
        $('#adn-out').innerHTML = `<p><b>${pm.puntos} puntos.</b> ${pm.drill}</p>` +
          (pm.confusiones.map(([k,n])=>`<p>Confusión: <code>${s(k)}</code> ×${s(String(n))}</p>`).join('') || ''); E = null; };
      el.querySelectorAll('[data-c]').forEach(b => b.onclick = () => {
        if (!E) { E = SA.Aduanero.nuevo(); timer = setInterval(() => { E.seg--; pintar(); if (E.seg<=0 || E.vistos>=E.cola.length) fin(); }, 1000); }
        const r = SA.Aduanero.intentar(E, b.dataset.c);
        if (r) $('#adn-out').innerHTML = (r.ok ? '✅ ' : `❌ era <b>${s(r.esperado)}</b>. `) + s(r.explicacion);
        pintar(); });
      pintar();
    }
  };

  /* ---------- 3 · 🛫 VUELO DE REPASO (mié 08:30) ---------- */
  SA.VueloRepaso = {
    armar() {
      const ej = ((window.PACK && window.PACK.ejercicios) || []).slice().sort(() => Math.random()-0.5).slice(0, 12);
      return ej;
    },
    /** Top-3 puntos calientes desde el Registro de vuelo. */
    calientes() {
      const conteo = {};
      SA.FichaVuelo.log().slice(-30).forEach(f => conteo[f.err] = (conteo[f.err]||0)+1);
      return Object.entries(conteo).sort((a,b)=>b[1]-a[1]).slice(0,3);
    },
    brief() {
      const cal = this.calientes();
      return { items: this.armar(), calientes: cal,
               ultimas2h: cal.length
                 ? `Últimas 2 h: SOLO repasa ${cal.map(c=>c[0]).join(', ')} en papel. Nada nuevo.`
                 : 'Últimas 2 h: repaso ligero de fórmulas + suelta el lápiz 45 min antes. Sueño > cram.' };
    },
    render(target) {
      const el = document.querySelector(target); if (!el) return;
      el.innerHTML = `<h3>🛫 Vuelo de Repaso — mié 08:30</h3>
        <p class="caption">12 ítems intercalados + tus 3 puntos calientes del historial. No estudies nada nuevo este día.</p>
        <button class="btn" id="vr-go">Despegar (12 ítems mezclados)</button><div id="vr-out"></div>`;
      el.querySelector('#vr-go').onclick = () => {
        const b = SA.VueloRepaso.brief();
        el.querySelector('#vr-out').innerHTML =
          `<ol class="vuelo">${b.items.map(i => `<li>${i.enunciado || '(ítem del banco)'}</li>`).join('')}</ol>
           <p><b>Tus 3 puntos calientes:</b> ${b.calientes.map(c=>`<code>${s(c[0])}</code>`).join(', ') || '(registro limpio)'}</p>
           <p>📡 ${s(b.ultimas2h)}</p>
           <p class="caption">Decisión de vuelo: cerrar 45 min antes de entrar. 🛬</p>`;
      };
    }
  };

  /* ---------- 4 · 🗼 LA TORRE — ¿APTO PARA RENDIR? (calibración honesta) ---------- */
  SA.Torre = {
    dictamen() {
      const log = SA.FichaVuelo.log();
      const h24 = log.filter(f => Date.now() - f.ts < 864e5);
      const porErr = {};
      h24.forEach(f => porErr[f.err] = (porErr[f.err]||0)+1);
      const aduanas = h24.filter(f => (f.palabras||'').includes('Aduanero'));
      const maxErr = Math.max(0, ...Object.values(porErr));
      let veredicto, nivel;
      if (h24.length === 0)          { veredicto = 'SIN DATOS DE VUELO'; nivel = 0; }
      else if (maxErr >= 4)          { veredicto = '⛔ NO AUTORIZADO PARA RENDIR (por ahora)'; nivel = 1; }
      else if (maxErr >= 2 || aduanas.length >= 3) { veredicto = '🟡 RENDIBLE CON REPAROS'; nivel = 2; }
      else                           { veredicto = '🟢 AUTORIZADO PARA DESPEGAR'; nivel = 3; }
      const ordenes = [];
      if (maxErr >= 2) ordenes.push(`Torre ordena: micro-drill de ${Object.entries(porErr).sort((a,b)=>b[1]-a[1])[0][0]} en papel, 20 min.`);
      if (aduanas.length >= 3) ordenes.push('Torre ordena: 2 turnos más de El Aduanero hasta ≤1 confusión.');
      if (h24.length >= 10) ordenes.push('Torre ordena: basta de volumen — duerme. El sueño consolida; el cram destruye.');
      if (!ordenes.length) ordenes.push('Torre ordena: mantenimiento ligero — flashcards y a descansar.');
      return { veredicto, nivel, porErr, n24: h24.length, ordenes };
    },
    render(target) {
      const el = document.querySelector(target); if (!el) return;
      const d = this.dictamen();
      el.innerHTML = `<h3>🗼 CONTROL DE APTITUD — La Torre</h3>
        <p class="caption">No te dice lo que quieres oír: te dice si volás. (Calibración honesta.)</p>
        <p class="veredicto nivel${s(String(d.nivel))}"><b>${s(d.veredicto)}</b></p>
        <p>Errores últimas 24 h: ${s(String(d.n24))} · ${Object.entries(d.porErr).map(([k,n])=>`<code>${s(k)}</code>×${s(String(n))}`).join(' ') || '—'}</p>
        ${d.ordenes.map(o => `<p>📡 ${s(o)}</p>`).join('')}
        <button class="btn" onclick="window.print()">🖨️ Ficha de aptitud</button>`;
    }
  };

  /* ---------- Montaje (tolera que el shell tenga o no los slots) ---------- */
  SA.mountAll = function () {
    const asegurar = (id, tras) => {
      let n = document.getElementById(id);
      if (!n) { n = document.createElement('section'); n.id = id;
        const ref = document.querySelector(tras) || document.body;
        ref.parentNode.insertBefore(n, ref.nextSibling); }
      return '#' + id;
    };
    SA.FichaVuelo.render(asegurar('slot-ficha', '#slot-taller'));
    SA.Aduanero.render(asegurar('slot-aduanero', '#mision-5'));
    SA.VueloRepaso.render(asegurar('slot-vuelo', '#slot-jefe'));
    SA.Torre.render(asegurar('slot-torre', '#slot-aduanero'));
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', SA.mountAll);
  else SA.mountAll();
})();
