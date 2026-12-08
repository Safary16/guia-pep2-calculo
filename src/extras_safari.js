/* ============================================================
   EXTRAS_SAFARI — Prólogo · Taller · Minijefe · Emblemas
   Autoría: Safari. Última milla del 100% de la guía v2.
   ============================================================ */
(function () {
  'use strict';
  const G = (window.G = window.G || {});
  const $ = (s, r) => (r || document).querySelector(s);
  const _escStr = t => String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const s = v => { if(v==null) return ''; if(typeof v==='string') return _escStr(v); if(Array.isArray(v)) return v.map(x=>s(x)).join(' · '); if(typeof v==='object'){ const pick=v.texto??v.valor??v.hizo??v.porque??v.enunciado??null; if(typeof pick==='string') return _escStr(pick); if ('clase' in v || 'archivo' in v || 'tiempo' in v) return ''; try { const j=JSON.stringify(v); return _escStr(j.length > 300 ? j.slice(0,300)+'…' : j); } catch(e){ return _escStr(String(v)); } } return _escStr(String(v)); };
  const esc = s;

  /* ---- 📖 Prólogo de Safari (lo PRIMERO que se lee) ---- */
  G.Extras = G.Extras || {};
  G.Extras.prologo = function () {
    const P = window.PACK || {}; if (!P.prologo) return;
    let el = $('#slot-prologo');
    if (!el) {
      el = document.createElement('section'); el.id = 'slot-prologo';
      const ancla = $('#slot-protocolo') || $('#mision-1') || document.body;
      ancla.parentNode.insertBefore(el, ancla);
    }
    el.innerHTML = `<h2>📖 Prólogo de Safari</h2>${P.prologo}`;
  };

  /* ---- 📚 Taller: los 62 ejercicios completos con solución ---- */
  G.Extras.taller = function () {
    const el = $('#slot-taller'); if (!el) return;
    const P = window.PACK || {};
    const temas = [];
    (P.ejercicios || []).forEach(e => { if (!temas.includes(e.tema)) temas.push(e.tema); });
    const nombre = t => ({sustitucion:'🔁 Sustitución u', partes:'🧰 Por partes', tfc:'📡 TFC',
      definida:'📐 Integral definida', areas:'🚢 Áreas', cadena:'⛓️ La Cadena', extremos:'⛰️ Extremos'}[t] || t);
    el.innerHTML = `<h2>📚 Taller del Puerto — soluciones completas</h2>
      <p class="caption">Inténtalos en papel ANTES de destapar. La solución paso a paso está para CUANDO te trabes — no antes.</p>` +
      temas.map(t => `<h3>${nombre(t)}</h3>` + (P.ejercicios || []).filter(e => e.tema === t).map(e =>
        `<details class="detalles"><summary>${esc(e.enunciado)} <span class="caption">${esc(e.fuente || '')}</span></summary>
         ${G.pasosHTML(e)}
         <p><b>Respuesta:</b> ${esc(e.resp)} <span class="caption">(error tipo: ${esc(e.err || '—')})</span></p></details>`).join('')).join('');
  };

  /* ---- 🎯 Minijefe: área entre parábolas (y=x² e y=4−x²) ---- */
  G.Extras.minijefe = function () {
    const el = $('#slot-minijefe'); if (!el) return;
    el.innerHTML = `<h2>🎯 Minijefe — la franja de las parábolas</h2>
      <p class="caption">Calentamiento para El Jefe. Región entre y = x² (inferior) e y = 4 − x² (superior).</p>
      <div class="carta"><ol>
        <li><b>Intersecciones:</b> x² = 4 − x² → 2x² = 4 → x = ±√2 (y = 2). Franja entre x = −√2 y x = √2.</li>
        <li><b>Área = ∫ (superior − inferior):</b> ∫(−√2→√2) [(4 − x²) − x²] dx = ∫(−√2→√2) (4 − 2x²) dx.</li>
        <li><b>Primitiva:</b> 4x − (2/3)x³ evaluada de −√2 a √2.</li>
        <li><b>Cuenta:</b> [4√2 − (2/3)·2√2] − [−4√2 + (2/3)·2√2] = 2·(4√2 − (4/3)√2) = 2·(8/3)√2.</li>
        <li><b>Resultado: área = 16√2/3 ≈ 7,54 u²</b> (7,54 TEU de franja).</li>
      </ol></div>
      <p class="recuadro"><b>✍️ Así se escribe en la prueba:</b> "Las curvas se cortan en x = ±√2. Como 4 − x² ≥ x² en [−√2, √2], el área es ∫(−√2→√2)(4 − 2x²)dx = 16√2/3." Una línea de justificación del orden = +punto gratis.</p>`;
  };

  /* ---- 🎖️ Emblemas FLUX en los títulos de misión ---- */
  G.Extras.emblemas = function () {
    const map = ['emblem_m1_sustitucion.png','emblem_m2_partes.png','emblem_m3_tfc.png','emblem_m4_definida.png','emblem_m5_areas.png'];
    map.forEach((f, i) => {
      const sec = document.getElementById('mision-' + (i + 1)); if (!sec) return;
      const img = document.createElement('img');
      img.src = 'media/' + f; img.alt = 'Emblema de misión'; img.className = 'emblema';
      img.style.cssText = 'width:72px;height:72px;object-fit:cover;border-radius:14px;float:right;margin:0 0 8px 12px;border:1px solid #f59e0b55';
      sec.insertBefore(img, sec.firstChild);
    });
  };

  G.Extras.render = function () {
    if (this.__ok) return; this.__ok = true;   // doble-disparo: render UNA vez (P1 auditoría)
    this.prologo(); this.taller(); this.minijefe(); this.emblemas();
  };
  document.addEventListener('DOMContentLoaded', () => G.Extras.render());
  if (document.readyState !== 'loading') G.Extras.render();
})();
