/* ============================================================
   ENGINE_EXTRA — Flashcards SM-2 · JEFE cronometrado · Campaña
   Autoría: Safari. Complementa engine_core.js. window.PACK: ver contrato.
   ============================================================ */
(function () {
  'use strict';
  const G = (window.G = window.G || {});
  const $ = (s, r) => (r || document).querySelector(s);
  const _escStr = t => String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const s = v => {
    if (v == null) return '';
    if (typeof v === 'string') return _escStr(v);
    if (Array.isArray(v)) return v.map(x => s(x)).join(' · ');
    if (typeof v === 'object') { const pick = v.texto ?? v.valor ?? v.hizo ?? v.porque ?? v.enunciado ?? v.titulo ?? null; if (typeof pick === 'string') return _escStr(pick); if ('clase' in v || 'archivo' in v || 'tiempo' in v) return ''; try { const j=JSON.stringify(v); return _escStr(j.length > 300 ? j.slice(0,300)+'…' : j); } catch(e){ return _escStr(String(v)); } }
    return _escStr(String(v));
  };
  const esc = s; G.esc = G.esc || s;
  const LSa = (k, d) => { try { return JSON.parse(localStorage.getItem('sa_' + k)) ?? d; } catch (e) { return d; } };
  const LSs = (k, v) => { try { localStorage.setItem('sa_' + k, JSON.stringify(v)); } catch (e) { /* modo privado */ } };

  /* ---- 🃏 Flashcards SM-2 lite (espaciado real, no decorativo) ---- */
  G.Flash = {
    estado() { return LSa('sm2', {}); },
    /** q ∈ {0 mal, 1 dudoso, 2 bien}. Devuelve próxima fecha. */
    calificar(i, q) {
      const e = this.estado(); const c = e[i] || { ef: 2.5, n: 0, prox: Date.now() };
      c.n = q === 2 ? c.n + 1 : 0;
      c.ef = Math.max(1.3, c.ef + (0.1 - (2 - q) * (0.08 + (2 - q) * 0.02)));
      const paso = c.n === 0 ? 1 : c.n === 1 ? 2 : Math.round(6 * Math.pow(c.ef, c.n - 1));
      c.prox = Date.now() + paso * 864e5;
      e[i] = c; LSs('sm2', e); return c.prox;
    },
    debiendo() {
      const e = this.estado(), now = Date.now();
      const lista = (window.PACK && window.PACK.flashcards || []);
      return lista.map((t, i) => ({ t, i })).filter(x => !e[x.i] || e[x.i].prox <= now);
    },
    render() {
      const el = $('#slot-flashcards'); if (!el) return;
      const due = this.debiendo();
      el.innerHTML = `<h3>🃏 Flashcards — repaso espaciado</h3>
        <p class="caption">SM-2 real: se te presentan justo cuando estás por olvidarlas. Repaso del día: <b>${due.length}</b> tarjetas.</p>
        <div id="fc-area">${due.length ? '' : '✅ Sin tarjetas pendientes. Vuelve más tarde (el espaciamiento es el que barre).'}</div>`;
      if (!due.length) return;
      this.mostrar(due[0], due);
    },
    mostrar(x, due) {
      $('#fc-area').innerHTML = `<div class="carta"><p><b>${esc(x.t.frente)}</b></p>
        <button class="btn" onclick="G.Flash.voltear(${x.i})">Voltear</button></div>`;
    },
    voltear(i) {
      const t = (window.PACK.flashcards || [])[i]; if (!t) return;
      $('#fc-area').innerHTML = `<div class="carta"><p><b>${esc(t.frente)}</b></p><p>${esc(t.dorso)}</p>
        <div class="fila-botones">
        <button class="btn" onclick="G.Flash.responder(${i},0)">✖ Mal</button>
        <button class="btn" onclick="G.Flash.responder(${i},1)">◐ Dudoso</button>
        <button class="btn" onclick="G.Flash.responder(${i},2)">✔ Bien</button></div></div>`;
    },
    responder(i, q) {
      this.calificar(i, q);
      if (window.G && G.xp) G.xp.add(q === 2 ? 5 : 2);
      this.render();
    }
  };

  /* ---- 🔥 JEFE FINAL — mezcla intercalada cronometrada + post-mortem ---- */
  G.Jefe = {
    armar() {
      const ej = ((window.PACK || {}).ejercicios || []);
      const toma = (tema, n) => ej.filter(e => e.tema === tema).sort(() => Math.random() - 0.5).slice(0, n);
      return [].concat(toma('partes', 2), toma('sustitucion', 1), toma('tfc', 1), toma('definida', 1), toma('areas', 1))
        .sort(() => Math.random() - 0.5).slice(0, 6);
    },
    render() {
      const el = $('#slot-jefe'); if (!el) return;
      el.innerHTML = `<h3>🔥 EL JEFE — ∫x·cos x dx</h3>
        <p class="caption">6 ítems intercalados, cronometrados (20 min). Sin pistas mientras respondes: el examen no da pistas. Al terminar: post-mortem con tus error-codes.</p>
        <button class="btn" id="jefe-go">⚔️ Enfrentar al Jefe</button><div id="jefe-out"></div>`;
      $('#jefe-go').onclick = () => {
        E = { items: this.armar(), v: 0, t0: Date.now(), fallos: [] };
        this.paso();
      };
      let E = null;
      this.paso = () => {
        const it = E.items[E.v];
        $('#jefe-out').innerHTML = it ? `<div class="carta"><p><b>${esc(it.enunciado)}</b></p>
          <p><input id="jf-in" placeholder="respuesta…"> <button class="btn" onclick="G.Jefe.responder()">Siguiente</button></p>
          <p class="caption">ítem ${E.v + 1}/6 · ${(Date.now() - E.t0) / 1e3 | 0}s</p></div>` : this.fin();
      };
      this.responder = () => {
        const it = E.items[E.v], d = $('#jf-in').value;
        const alts = it.resp_alt && it.resp_alt.length ? [it.resp].concat(it.resp_alt) : [it.resp];
        if (!G.ok(d, alts)) {
          E.fallos.push(it.err || 'E-ALG');
          if (window.SA && SA.FichaVuelo) SA.FichaVuelo.add({ err: it.err || 'E-ALG', item: 'JEFE · ' + it.enunciado.slice(0, 50), palabras: '', correccion: (it.pasos || []).slice(-1)[0] || '' });
        } else if (window.G && G.xp) G.xp.add(25);
        E.v++; this.paso();
      };
      this.fin = () => {
        const min = Math.round((Date.now() - E.t0) / 6e4);
        const conteo = {}; E.fallos.forEach(c => conteo[c] = (conteo[c] || 0) + 1);
        const top = Object.entries(conteo).sort((a, b) => b[1] - a[1]);
        const plan = top.map(([c, n]) => `<p>📡 <code>${c}</code> ×${n} → ${esc((G.mini(c).match(/<b>Mini-clase · ([^<]+)<\/b>/) || [, c])[1])}</p>`).join('');
        return `<p class="veredicto nivel${E.fallos.length ? 1 : 3}"><b>${E.fallos.length ? 'REPAROS NECESARIOS' : '🟢 JEFE DERROTADO'}</b> · ${min} min · ${6 - E.fallos.length}/6</p>${plan}
          ${top.length ? '<p>Tus últimas 2 h: SOLO eso, en papel.</p>' : '<p>Últimas 2 h: formulas + suelta el lápiz 45 min antes.</p>'}`;
      };
    }
  };

  /* ---- 🗓️ Campaña: protocolo con "¿Qué hago ahora?" ---- */
  G.Campana = {
    render() {
      const el = $('#slot-protocolo'); if (!el) return;
      const bloques = ((window.PACK || {}).protocolo || {}).bloques || [];
      const hechos = LSa('campana', {});
      el.innerHTML = `<h3>🗓️ Campaña de 3 días</h3>
        <p class="caption">Bloques de 25-45 min con acción específica. Nada de "repasar". Marca al terminar cada uno.</p>
        <ol>${bloques.map((b, i) => `<li class="${hechos[i] ? 'ok' : ''}"><label>
          <input type="checkbox" ${hechos[i] ? 'checked' : ''} onchange="G.Campana.marcar(${i},this.checked)">
          <b>${esc(b.dia)} ${esc(b.hora || '')}</b> — ${esc(b.accion)} <span class="caption">(${esc(b.seccion || '')}) · ${esc(b.porque || '')}</span></label></li>`).join('')}</ol>
        <button class="btn" onclick="G.Campana.ahora()">🧭 ¿Qué hago ahora?</button><div id="camp-out"></div>`;
      this.ahora = () => {
        const i = bloques.findIndex((b, k) => !hechos[k]);
        $('#camp-out').innerHTML = i < 0 ? '<p>🏁 Campaña completa. Cierra 45 min antes y a volar.</p>'
          : `<p>➡️ <b>Siguiente bloque:</b> ${esc(bloques[i].accion)} (${esc(bloques[i].seccion || '')})</p>`;
      };
    },
    marcar(i, v) { const c = LSa('campana', {}); c[i] = v; LSs('campana', c); }
  };

  document.addEventListener('DOMContentLoaded', () => { G.Flash.render(); G.Jefe.render(); G.Campana.render(); });
})();
