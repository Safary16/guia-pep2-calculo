/* ============================================================
   MODO_PUERTO — Navegación por MAPA y PANTALLAS (la ruptura anti-PDF).
   Autoría: Safari. Convierte el scroll largo en un PUERTO recorrible:
   HUD + mapa del puerto + vistas a pantalla completa con transición.
   Coexiste con los motores (G / SA): solo cambia de PRESENTACIÓN.
   ============================================================ */
(function () {
  'use strict';
  const G = (window.G = window.G || {});
  const $ = (s, r) => (r || document).querySelector(s);

  /* ---- CSS propio: fuentes matemáticas + HUD + transición de pantallas ---- */
  G.Modo = G.Modo || {};
  G.Modo.css = `
    /* FÓRMULAS: una sola familia con glifos matemáticos COMPLETOS (adiós fallback mixto) */
    .carta p, .carta li, .recuadro, .trampa, .carta, .veredicto, .detalles summary,
    #slot-concepto, .slot-concepto, .slot-ejemplos, .pq {
      font-family: 'Latin Modern Math','STIX Two Text','Cambria Math','DejaVu Serif',Georgia,serif;
      line-height:1.65; letter-spacing:.2px;
    }
    /* el 'por qué' de cada paso, con voz distinta */
    .pq { display:block; color:#38bdf8; font-style:italic; margin-top:2px; font-size:.95em; }
    /* HUD superior — brújula, XP y mapa */
    #hud { position:fixed; top:0; left:0; right:0; z-index:50; display:flex; justify-content:space-between;
      align-items:center; padding:8px 12px; background:#0b1220ee; border-bottom:1px solid #f59e0b33;
      backdrop-filter:blur(6px); font-family:ui-sans-serif,system-ui,sans-serif; }
    #hud .marca { color:#f59e0b; font-weight:700; letter-spacing:.5px; } #hud .marca span { color:#38bdf8; }
    #hud button { padding:8px 14px; border-radius:999px; border:1px solid #f59e0b55; background:#12203a;
      color:#f59e0b; font-weight:600; min-height:44px; } #hud button:active { transform:scale(.96); }
    body.modo-puerto { padding-top:58px; }
    /* las vistas viven una a la vez */
    body.modo-puerto > main > section, body.modo-puerto .pantalla { display:none; }
    /* pantalla activa abre a SUS ANCESTROS encerrados (fix qa-slot-vacios) */
    body.modo-puerto > main > section:has(.pantalla.activa) { display:block; }
    body.modo-puerto .pantalla.activa { display:block; animation: desembarco .35s ease; }
    @keyframes desembarco { from { opacity:0; transform:translateY(14px); } to { opacity:1; transform:none; } }
    /* MAPA DEL PUERTO */
    #mapa { max-width:880px; margin:0 auto; padding:12px; } #mapa h2 { text-align:center; color:#f59e0b; }
    #mapa .sub { text-align:center; color:#9fb3c8; margin-top:-8px; margin-bottom:12px; }
    #mapa svg { width:100%; height:auto; border-radius:18px; border:1px solid #f59e0b33; background:#081120; }
    #mapa .nodo { cursor:pointer; } #mapa .nodo:hover .pin { fill:#f59e0b; }
    #mapa .pin { fill:#38bdf8; stroke:#0b1220; stroke-width:1.5; transition:.15s; }
    #mapa .nlbl { font:600 9.5px ui-sans-serif,sans-serif; fill:#dbeafe; text-anchor:middle; pointer-events:none; }
    #mapa .leyenda { display:flex; flex-wrap:wrap; gap:8px; justify-content:center; margin-top:14px; }
    #mapa .leyenda button { padding:10px 14px; border-radius:12px; border:1px solid #38bdf844; background:#0e2233;
      color:#e2e8f0; min-height:44px; } #mapa .leyenda button:active { transform:scale(.95); }
    footer { opacity:.6; padding:18px; text-align:center; }
    /* QA fixes: tacones táctiles, veredicto del Aduanero, dock de audios centrado */
    details summary { min-height:44px; display:flex; align-items:center; padding:8px 4px; }
    #adn-out b { text-transform:uppercase; letter-spacing:.6px; color:#f59e0b; }
    #slot-audios figure { max-width:520px; margin:10px auto; }
    /* impresión: TODO el documento, sin modo */
    @media print { #hud { display:none !important; } body.modo-puerto > main > section, .pantalla { display:block !important; } }
  `;

  /* ---- Mapa del puerto en SVG dibujado a mano ---- */
  G.Modo.mapaSVG = `
  <svg viewBox="0 0 640 300" role="img" aria-label="Mapa del Puerto de las Integrales">
    <defs><linearGradient id="mar" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="#0e2a47"/><stop offset="1" stop-color="#081120"/></linearGradient></defs>
    <rect width="640" height="300" fill="url(#mar)"/>
    <path d="M0 210 Q 80 198 160 210 T 320 210 T 480 210 T 640 210 V300 H0 Z" fill="#0a1a30"/>
    <rect x="0" y="218" width="640" height="10" fill="#12253d"/>
    <!-- grúas pórtico: su mástil + viga forman ∫ gigante -->
    <path d="M300 30 C 300 22 282 18 272 26 C 262 34 266 52 282 58 L 330 74"
          stroke="#f59e0b" stroke-width="4" fill="none" stroke-linecap="round"/>
    <rect x="322" y="66" width="60" height="8" fill="#f59e0b"/>
    <path d="M352 74 v34" stroke="#38bdf8" stroke-width="2"/><rect x="338" y="108" width="30" height="18" rx="2" fill="#38bdf8" opacity=".85"/>
    <!-- barco -->
    <path d="M92 176 l150 0 18 26 8 0 -12 -26 0 0 z" fill="#1d3a5a"/>
    <rect x="230" y="158" width="22" height="18" fill="#f59e0b" opacity=".8"/><rect x="204" y="158" width="22" height="18" fill="#38bdf8" opacity=".8"/>
    <!-- contenedores-apilados (decoración) -->
    <g fill="#f59e0b33"><rect x="420" y="188" width="26" height="16"/><rect x="450" y="188" width="26" height="16"/>
    <rect x="434" y="170" width="26" height="16"/></g>
    <!-- NODOS: [x, y, id, etiqueta] -->
    ${[["120","150","slot-prologo","📖"],["230","150","slot-protocolo","🗓️"],["300","96","mision-1","M1"],["360","120","mision-2","M2"],
      ["420","96","mision-3","M3"],["478","120","mision-4","M4"],["536","150","mision-5","M5"],["536","200","mision-6","M6"],
      ["470","232","mision-7","M7"],["120","232","slot-aduanero","🛃"],["222","252","slot-lab","🏗️"],["330","252","slot-jefe","🔥"],
      ["430","268","slot-torre","🗼"],["370","208","slot-taller","📚"]]
      .map(([x,y,id,l]) => `<g class="nodo" data-ver="${id}"><circle class="pin" cx="${x}" cy="${y}" r="13"/>
        <text x="${x}" y="${Number(y)+4}" text-anchor="middle" font-size="12">${l}</text>
        <text class="nlbl" x="${x}" y="${Number(y)+26}">${id.replace('slot-','').replace('mision-','M')}</text></g>`).join('')}
  </svg>`;

  G.Modo.pantallas = ['mapa','slot-prologo','slot-protocolo','mision-1','mision-2','mision-3','mision-4','mision-5',
                      'mision-6','mision-7','slot-aduanero','slot-lab','slot-minijefe','slot-jefe','slot-torre',
                      'slot-ficha','slot-vuelo','slot-taller','slot-flashcards','slot-audios'];

  G.Modo.ver = function (id) {
    document.querySelectorAll('.pantalla').forEach(p => p.classList.remove('activa'));
    const t = document.getElementById(id);
    if (t) { t.classList.add('activa'); t.classList.add('pantalla'); window.scrollTo(0, 0); }
    else { G.Modo.ver('mapa'); return; }
    history.replaceState(null, '', '#' + id);
  };

  G.Modo.boot = function () {
    document.body.classList.add('modo-puerto');
    const style = document.createElement('style'); style.textContent = G.Modo.css; document.head.appendChild(style);

    // HUD
    const hud = document.createElement('div'); hud.id = 'hud';
    hud.innerHTML = `<button onclick="G.Modo.ver('mapa')">🗺️ Mapa</button>
      <div class="marca">⚓ EL PUERTO <span>DE LAS INTEGRALES</span></div>
      <button id="xp-barra" onclick="G.Modo.ver('slot-ficha')">0 XP</button>`;
    document.body.prepend(hud);

    // MAPA (pantalla 0)
    const mapa = document.createElement('section'); mapa.id = 'mapa'; mapa.className = 'pantalla activa';
    mapa.innerHTML = `<h2>⚓ El Puerto de las Integrales</h2>
      <p class="sub">Toca un muelle. Cada parada = una pantalla, no una montaña de scroll.
      Empieza por 📖 y termina en 🔥.</p>${G.Modo.mapaSVG}
      <div class="leyenda">
        <button onclick="G.Modo.ver('slot-prologo')">📖 Prólogo</button>
        <button onclick="G.Modo.ver('slot-protocolo')">🗓️ Campaña</button>
        <button onclick="G.Modo.ver('mision-1')">M1 ⛓️ Sustitución</button>
        <button onclick="G.Modo.ver('mision-2')">M2 🧰 Por partes</button>
        <button onclick="G.Modo.ver('mision-3')">M3 📡 TFC</button>
        <button onclick="G.Modo.ver('mision-4')">M4 📐 Definida</button>
        <button onclick="G.Modo.ver('mision-5')">M5 🚢 Áreas</button>
        <button onclick="G.Modo.ver('mision-6')">M6 ⛓️ Cadena</button>
        <button onclick="G.Modo.ver('mision-7')">M7 ⛰️ Extremos</button>
        <button onclick="G.Modo.ver('slot-aduanero')">🛃 Aduanero</button>
        <button onclick="G.Modo.ver('slot-lab')">🏗️ Lab</button>
        <button onclick="G.Modo.ver('slot-minijefe')">🎯 Minijefe</button>
        <button onclick="G.Modo.ver('slot-jefe')">🔥 JEFE</button>
        <button onclick="G.Modo.ver('slot-torre')">🗼 Torre</button>
        <button onclick="G.Modo.ver('slot-taller')">📚 Taller</button>
        <button onclick="G.Modo.ver('slot-audios')">🎧 Audios</button>
      </div>`;
    const main = document.body; main.insertBefore(mapa, document.querySelector('#hud').nextSibling);

    // todo el resto se envuelve como 'pantalla'
    G.Modo.pantallas.filter(p => p !== 'mapa').forEach(id => {
      const el = document.getElementById(id); if (el) el.classList.add('pantalla');
    });

    // nodos del mapa
    mapa.querySelectorAll('.nodo').forEach(n =>
      n.addEventListener('click', () => G.Modo.ver(n.getAttribute('data-ver'))));

    // hash inicial
    const h = location.hash.replace('#','');
    G.Modo.ver(G.Modo.pantallas.includes(h) && h !== 'mapa' ? h : (h || 'mapa'));
    window.addEventListener('hashchange', () => {
      const hh = location.hash.replace('#','') || 'mapa';
      G.Modo.ver(G.Modo.pantallas.includes(hh) ? hh : 'mapa');
    });
    if (G.xp) G.xp.pintar();
  };

  document.addEventListener('DOMContentLoaded', () => setTimeout(G.Modo.boot, 300));
})();
