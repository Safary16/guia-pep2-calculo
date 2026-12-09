/* ============================================================
   FISICA_EXTRAS — Prólogo · Taller · Prueba Blanca (hoja de Física)
   Última milla de "Misión Apolo — Manual de Vuelo". CERO náutico:
   aquí la vuelta de hoja es una hoja de física con el valor de g
   arriba, como en la prueba real.
   ============================================================ */
(function () {
  'use strict';
  const G = (window.G = window.G || {});
  const $ = (s, r) => (r || document).querySelector(s);
  const _escStr = t => String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const s = v => { if(v==null) return ''; if(typeof v==='string') return _escStr(v); if(Array.isArray(v)) return v.map(x=>s(x)).join(' · '); if(typeof v==='object'){ const pick=v.texto??v.valor??v.hizo??v.porque??v.enunciado??null; if(typeof pick==='string') return _escStr(pick); try { const j=JSON.stringify(v); return _escStr(j.length > 300 ? j.slice(0,300)+'…' : j); } catch(e){ return _escStr(String(v)); } } return _escStr(String(v)); };
  const esc = s;
  const PACK = () => window.PACK_FISICA || {};
  const NOMBRE_TEMA = { mrua:'🚀 MRUA y caída libre', parabolico:'🎯 Tiro parabólico', relativa:'🛰️ Velocidad relativa', equilibrio:'⚖️ Equilibrio y torques', dcl_newton:'💪 DCL y 2ª ley de Newton', energia:'⚡ Energía y Trabajo', colisiones:'💥 Colisiones' };

  G.Extras = G.Extras || {};

  /* ---- 📖 Prólogo (lo PRIMERO que se lee; HTML del pack, tal cual) ---- */
  G.Extras.prologo = function () {
    const P = PACK(); if (!P.prologo) return;
    let el = $('#slot-prologo');
    if (!el) {
      el = document.createElement('section'); el.id = 'slot-prologo'; el.className = 'bloque';
      const ancla = $('#slot-protocolo') || $('#mision-1') || document.body;
      ancla.parentNode.insertBefore(el, ancla);
    }
    el.innerHTML = `<h2>📖 Prólogo — Manual de Vuelo</h2>${P.prologo}`;
  };

  /* ---- 📚 Taller: los 30 ejercicios completos con solución ---- */
  G.Extras.taller = function () {
    const el = $('#slot-taller'); if (!el) return;
    const P = PACK();
    const temas = [];
    (P.ejercicios || []).forEach(e => { if (!temas.includes(e.tema)) temas.push(e.tema); });
    el.innerHTML = `<h2>📚 Taller — soluciones completas</h2>
      <p class="caption">Inténtalos en papel ANTES de destapar. La solución paso a paso está para CUANDO te trabes — no antes.</p>` +
      temas.map(t => `<h3>${s(NOMBRE_TEMA[t] || t)}</h3>` + (P.ejercicios || []).filter(e => e.tema === t).map(e =>
        `<details class="detalles"><summary>${esc(G.limpio(e.enunciado))} <span class="caption">${esc(e.fuente || '')}</span></summary>
         ${G.pasosHTML(e)}
         <p><b>Respuesta:</b> ${esc(G.limpio(e.resp))} <span class="caption">(error tipo: ${esc(e.err || '—')})</span></p></details>`).join('')).join('');
  };

  /* ---- 🖨️ PRUEBA BLANCA — hoja de Física con g arriba ---- */
  G.Prueba = G.Prueba || {};
  G.Prueba.armar = function () {
    const ej = PACK().ejercicios || [];
    const toma = (tema, n) => ej.filter(e => e.tema === tema).sort(() => Math.random() - 0.5).slice(0, n);
    return [].concat(toma('mrua', 2), toma('parabolico', 2), toma('relativa', 1), toma('equilibrio', 1), toma('dcl_newton', 2))
           .filter(Boolean).slice(0, 8);
  };
  G.Prueba.t0 = null;
  G.Prueba.reloj = function (el) {
    if (!G.Prueba.t0) G.Prueba.t0 = Date.now();
    const restan = Math.max(0, 75 * 60 - Math.floor((Date.now() - G.Prueba.t0) / 1000));
    const m = String(Math.floor(restan / 60)).padStart(2, '0'), ss = String(restan % 60).padStart(2, '0');
    el.textContent = `⏱ ${m}:${ss}`;
    if (restan > 0) setTimeout(() => G.Prueba.reloj(el), 1000);
  };
  G.Prueba.render = function () {
    let el = $('#slot-prueba');
    if (!el) { el = document.createElement('section'); el.id = 'slot-prueba'; el.className = 'bloque';
      const ancla = $('#slot-taller') || document.body; ancla.parentNode.insertBefore(el, ancla.nextSibling); }
    if (el.dataset.listo) return; el.dataset.listo = '1';
    el.innerHTML = `
      <h2>🖨️ PRUEBA BLANCA — simulacro de Física (papel)</h2>
      <p class="caption">75 minutos, sin mirar la guía, en papel. Imprime: la PAUTA va al final
      (ciérrala con una hoja). Entrena la vuelta de hoja, no solo la cuenta.</p>
      <p><button class="btn" onclick="window.print()">🖨️ Imprimir prueba + pauta</button>
         <button class="btn" id="pb-reloj-btn" onclick="G.Prueba.t0=Date.now()">🕑 Empezar los 75 min AHORA</button>
         <b id="pb-reloj" style="color:#ff6a3d">⏱ 75:00</b></p>
      <div class="carta" id="pb-hoja">
        <p><b>Nombre:</b> ______________________  <b>Fecha:</b> __________  <b>Curso:</b> PEP · Física I</p>
        <p class="pb-g"><b>Datos para todo el papel:</b> valor de g = 9,8 m/s² (Tierra) · g = 1,62 m/s² (Luna). Calculadora en MODO GRADOS. Si un ítem ocurre en la Luna, usa g_L = 1,62 m/s² y la masa NO cambia.</p>
        <p class="caption">Instrucciones: 8 ítems. Muestra procedimiento (DCL rotulado cuando haya fuerzas); el resultado solo sin procedimiento vale 20% del puntaje del ítem. Recuadra el resultado final y escribe su unidad.</p>
        <div id="pb-items"></div>
        <hr style="border-color:#ff6a3d44;margin:24px 0">
        <p class="caption"><b>— VUELTA DE HOJA · NO MIRE HASTA ACÁ —</b></p>
        <h3>PAUTA (romper sello tras los 75 min)</h3><div id="pb-pauta"></div>
      </div>`;
    const items = this.armar();
    $('#pb-items').innerHTML = items.map((e, i) =>
      `<p class="pb-item"><b>${i + 1}.</b> ${esc(G.limpio(e.enunciado))} <span class="caption">(${s(e.tema)})</span>
       <span class="pb-espacio">________________________________________________________________________________</span>
       <span class="pb-espacio">________________________________________________________________________________</span></p>`).join('');
    $('#pb-pauta').innerHTML = items.map((e, i) =>
      `<details class="detalles"><summary>${i + 1}. ${esc(G.limpio(e.enunciado).slice(0, 60))}…</summary>
       ${G.pasosHTML(e)}<p><b>Respuesta:</b> ${esc(G.limpio(e.resp))}</p></details>`).join('');
    G.Prueba.reloj($('#pb-reloj'));
  };

  const css = `.pb-item{margin:14px 0;page-break-inside:avoid}.pb-espacio{display:block;color:#8fa3bd;letter-spacing:2px}
  .pb-g{margin:10px 0;padding:10px 12px;border:1px solid #ff6a3d55;border-left:5px solid #ff6a3d;border-radius:10px;background:#ff6a3d12}
  @media print{#slot-prueba .btn{display:none!important}body{background:#fff;color:#111}
  .pb-g{border-color:#888;background:#f4f4f4}.caption{color:#555!important}#pb-pauta details{page-break-inside:avoid}button{display:none}}`;

  G.Extras.render = function () {
    if (this.__ok) return; this.__ok = true;
    this.prologo(); this.taller();
  };
  document.addEventListener('DOMContentLoaded', () => {
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    G.Extras.render();
    setTimeout(() => { G.Prueba.render(); if (G.autoRender) G.autoRender(document.querySelector('#slot-taller, #slot-prueba')); }, 300);
  });
})();
