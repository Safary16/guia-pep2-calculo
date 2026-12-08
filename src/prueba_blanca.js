/* ============================================================
   PRUEBA_BLANCA — Simulacro tipo PEP en PAPEL (lo que nadie entrena:
   la vuelta de hoja). Autoría: Safari. Pantalla + impresión A4.
   ============================================================ */
(function () {
  'use strict';
  const G = (window.G = window.G || {});
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = t => (window.G && G.esc ? G.esc(t) : (t==null?'':typeof t==='string'?String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'):Array.isArray(t)?t.map(x=>String(x)).join(' · '):(function(v){const pk=v.texto??v.valor??v.hizo??v.enunciado??null; if(typeof pk==='string') return pk; if('clase' in v||'archivo' in v||'tiempo' in v) return ''; try{return JSON.stringify(v).slice(0,300);}catch(e){return String(v);}})(t)));

  G.Prueba = G.Prueba || {};
  G.Prueba.armar = function () {
    const ej = ((window.PACK || {}).ejercicios || []);
    const toma = (tema, n) => ej.filter(e => e.tema === tema).sort(() => Math.random() - 0.5).slice(0, n);
    return [].concat(toma('definida', 2), toma('areas', 2), toma('tfc', 1), toma('sustitucion', 1),
                     toma('partes', 1), [].concat(toma('cadena', 1), toma('extremos', 1)).slice(0, 1))
            .filter(Boolean).slice(0, 8);
  };

  G.Prueba.t0 = null;
  G.Prueba.reloj = function (el) {
    if (!G.Prueba.t0) G.Prueba.t0 = Date.now();
    const restan = Math.max(0, 75 * 60 - Math.floor((Date.now() - G.Prueba.t0) / 1000));
    const m = String(Math.floor(restan / 60)).padStart(2, '0'), s = String(restan % 60).padStart(2, '0');
    el.textContent = `⏱ ${m}:${s}`;
    if (restan > 0) setTimeout(() => G.Prueba.reloj(el), 1000);
  };

  G.Prueba.render = function () {
    let el = $('#slot-prueba');
    if (!el) { el = document.createElement('section'); el.id = 'slot-prueba'; el.className = 'pantalla'; document.body.appendChild(el); }   // clase pantalla: no fuga bajo el footer (fix qa-slot-vacios)
    if (el.dataset.listo) return; el.dataset.listo = '1';
    el.innerHTML = `
      <h2>🖨️ LA PRUEBA BLANCA — simulacro tipo PEP (papel)</h2>
      <p class="caption">75 minutos, sin mirar la guía, en papel. Imprime la página 1: la PAUTA va al final
      (ciérrala con una hoja). Entrena la vuelta de hoja, no solo la cuenta.</p>
      <p><button class="btn" onclick="window.print()">🖨️ Imprimir prueba + pauta</button>
         <button class="btn" id="pb-reloj-btn" onclick="G.Prueba.t0=Date.now()">🕑 Empezar los 75 min AHORA</button>
         <b id="pb-reloj" style="color:#f59e0b">⏱ 75:00</b></p>
      <div class="carta" id="pb-hoja">
        <p><b>Nombre:</b> ______________________  <b>Fecha:</b> __________  <b>Curso:</b> Cálculo · PEP 2</p>
        <p class="caption">Instrucciones: 8 ítems. Muestre procedimiento; el resultado solo sin procedimiento
        vale 20% del puntaje del ítem. Recuadre el resultado final.</p>
        <div id="pb-items"></div>
        <hr style="border-color:#f59e0b44;margin:24px 0">
        <p class="caption"><b>— VUELTA DE HOJA · NO MIRE HASTA ACÁ —</b></p>
        <h3>PAUTA (romper sello tras los 75 min)</h3><div id="pb-pauta"></div>
      </div>`;
    const items = this.armar();
    $('#pb-items').innerHTML = items.map((e, i) =>
      `<p class="pb-item"><b>${i + 1}.</b> ${esc(e.enunciado)} <span class="caption">(${e.tema})</span>
       <span class="pb-espacio">________________________________________________________________________________</span>
       <span class="pb-espacio">________________________________________________________________________________</span></p>`).join('');
    $('#pb-pauta').innerHTML = items.map((e, i) =>
      `<details class="detalles"><summary>${i + 1}. ${esc(e.enunciado.slice(0, 60))}…</summary>
       ${G.pasosHTML(e)}<p><b>Respuesta:</b> ${esc(e.resp)}</p></details>`).join('');
    G.Prueba.reloj($('#pb-reloj'));
  };

  // estilo de hoja impresa
  const css = `.pb-item{margin:14px 0;page-break-inside:avoid}.pb-espacio{display:block;color:#9fb3c8;letter-spacing:2px}
  @media print{#hud,#mapa footer{display:none!important}body{background:#fff;color:#111}
  .pantalla{display:none!important}#slot-prueba{display:block!important}#pb-hoja{border:none}
  .caption{color:#555!important}#pb-pauta details{page-break-inside:avoid}button{display:none}}`;
  document.addEventListener('DOMContentLoaded', () => {
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    setTimeout(() => {
      G.Prueba.render();
      if (G.Modo) {
        if (!G.Modo.pantallas.includes('slot-prueba')) G.Modo.pantallas.push('slot-prueba');
        const b = document.createElement('button');
        b.textContent = '🖨️ Prueba Blanca'; b.onclick = () => G.Modo.ver('slot-prueba');
        const ley = document.querySelector('#mapa .leyenda'); if (ley) ley.appendChild(b);
      }
    }, 450);
  });
})();
