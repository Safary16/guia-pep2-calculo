/* ============================================================
   SA.LAB — 🧪 Laboratorio de Sensores del Puerto
   "Misión Final: El Puerto de las Integrales" · PEP 2 Cálculo USACH
   Instrumentos:
     1 · 🏗️ Grúa acumuladora   v(t) = 1,2·t m/s  →  h(t) = ∫₀ᵗ v ds = 0,6·t² m
     2 · 🌊 Canal del contador  f(x) = 2 + sin(x) m³/s → A(x) = ∫₀ˣ f ds = 2x + 1 − cos(x) TEU
   Contrato: window.SA.Lab.render(target) monta los dos instrumentos;
   si no existe #slot-lab lo crea después de #mision-5 (mismo patrón de
   montaje que modulos_safari.js). Vanilla JS + canvas, sin dependencias,
   tema oscuro #0b1220 · ámbar #f59e0b · agua #38bdf8 · legible en 390 px.
   Ley del TFC que predica todo el módulo: la derivada del acumulado
   vuelve exactamente a la tasa original.
   ============================================================ */
(function () {
  'use strict';
  const SA = (window.SA = window.SA || {});
  SA.Lab = SA.Lab || {};

  /* ---------- Tema + utilidades ---------- */
  const C = { bg:'#0b1220', line:'#2b3c55', text:'#e8eef7', muted:'#9fb0c7',
              amber:'#f59e0b', water:'#38bdf8', panel:'#0a1525' };
  const REDUCED = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const fmt = (n, d) => (n < -1e-12 ? '−' : '') + Math.abs(n).toFixed(d).replace('.', ',');
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));

  /** canvas HiDPI: devuelve {w,h,ctx} en px CSS, listo para dibujar. */
  function cv(el) {
    if (!el) return null;
    const w = el.clientWidth; if (!w) return null;
    const dpr = window.devicePixelRatio || 1;
    const baseH = el.dataset.saBaseH || (el.dataset.saBaseH = el.getAttribute('height') || '160');
    const H = parseInt(baseH, 10);
    const W = Math.round(w * dpr), Ph = Math.round(H * dpr);
    if (el.width !== W || el.height !== Ph) { el.width = W; el.height = Ph; }
    const ctx = el.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { w, h: H, ctx };
  }

  function ensureStyle() {
    if (document.getElementById('sa-lab-css')) return;
    const st = document.createElement('style');
    st.id = 'sa-lab-css';
    st.textContent =
      '#slot-lab{margin-top:28px}' +
      '.sa-lab-w{position:relative;margin-top:20px;padding:18px 16px;background:' + C.panel + ';border:1px solid #28425d;border-radius:14px}' +
      '.sa-lab-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px}' +
      '.sa-lab-w h3{margin:0 0 4px;color:' + C.water + ';font-size:20px}' +
      '.sa-lab-head .tag{color:' + C.amber + ';font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}' +
      '.sa-lab-w .note{color:' + C.muted + ';font-size:14px;margin:8px 0 0}' +
      '.sa-lab-w canvas{display:block;width:100%;margin-top:10px;background:#091321;border:1px solid #28425d;border-radius:12px}' +
      '#sa-grua-gauge{height:150px}' +
      '#sa-grua-stack{height:230px}' +
      '#sa-canal-curve{height:210px}' +
      '.sa-lab-w .slider-row{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:12px;margin-top:12px}' +
      '.sa-lab-w .slider-row label{font-weight:700;white-space:nowrap}' +
      '.sa-lab-w .slider-row output{min-width:76px;text-align:right;color:' + C.amber + ';font-weight:800;font-variant-numeric:tabular-nums}' +
      '.sa-lab-w input[type=range]{width:100%;height:38px;accent-color:' + C.amber + '}' +
      '.sa-lab-w .readouts{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}' +
      '.sa-lab-w .readout{padding:10px;background:#132238;border-radius:10px;text-align:center}' +
      '.sa-lab-w .readout small{display:block;color:' + C.muted + ';font-size:12px}' +
      '.sa-lab-w .readout strong{display:block;font-size:19px;color:' + C.water + ';font-variant-numeric:tabular-nums}' +
      '.sa-lab-w .riemann{margin-top:12px;padding:12px 14px;border:1px dashed #72591d;border-radius:12px;background:rgba(245,158,11,.06);color:#e9dcc0;font-size:14px;line-height:1.5}' +
      '.sa-lab-w .riemann b{color:' + C.amber + '}' +
      '.sa-lab-w .teu{margin-top:12px;padding:14px 12px;background:linear-gradient(135deg,#0d2136,#0e2233);border:1px solid #2b5274;border-radius:14px;text-align:center}' +
      '.sa-lab-w .teu small{display:block;color:' + C.muted + ';font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}' +
      '.sa-lab-w .teu strong{display:block;font-size:clamp(42px,11vw,58px);font-weight:900;line-height:1.05;color:' + C.water + ';font-variant-numeric:tabular-nums}' +
      '.sa-lab-w .teu span{color:' + C.muted + ';font-weight:800;font-size:15px}' +
      '.sa-lab-w .tfc{margin:12px 0 0;font-size:14px;color:' + C.muted + '}' +
      '.sa-lab-w .btns{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}' +
      '.sa-lab-w .btn{border:1px solid ' + C.line + ';border-radius:12px;background:#203047;color:' + C.text + ';min-height:44px;padding:9px 14px;font-weight:750;font-size:14px;transition:transform .08s,background .08s}' +
      '.sa-lab-w .btn:hover{background:#2b405d}' +
      '.sa-lab-w .btn:active{transform:translateY(1px)}' +
      '.sa-lab-w .btn-primary{background:' + C.amber + ';border-color:' + C.amber + ';color:#241704}' +
      '.sa-lab-w .btn-primary:hover{background:#fbb42e}' +
      '.sa-lab-w .btn-water{background:' + C.water + ';border-color:' + C.water + ';color:#071827}' +
      '.sa-lab-w .btn-water:hover{background:#7dd3fc}' +
      '.sa-lab-w .btn-ghost{background:transparent}' +
      '@media(max-width:480px){.sa-lab-w .slider-row{grid-template-columns:1fr;gap:4px}.sa-lab-w .slider-row output{text-align:left}}';
    (document.head || document.documentElement).appendChild(st);
  }

  /* estado compartido del laboratorio */
  const S = {
    st: { grua: { t: 0 }, canal: { x: 1.57 } },
    playing: { grua: false, canal: false },
    ui: { grua: null, canal: null },
    raf: null
  };

  /* ---------- Instrumento 1 · 🏗️ Grúa acumuladora ---------- */
  SA.Lab.Grua = {
    v: t => 1.2 * t,      // m/s   · tasa
    h: t => 0.6 * t * t,  // m     · acumulado: ∫₀ᵗ 1,2·s ds = 0,6·t²
    DT: 1,                // paso de Riemann (s)
    TMAX: 10, HMAX: 60, VMAX: 12
  };

  /** Velocímetro semicircular con aguja (0 → 12 m/s). */
  function drawGauge(el, t) {
    const G = SA.Lab.Grua, v = G.v(t);
    const s = cv(el); if (!s) return;
    const { w, h, ctx } = s;
    ctx.clearRect(0, 0, w, h);
    const cx = w / 2, cy = h * 0.80, R = Math.min(w * 0.40, h * 0.68);
    ctx.lineCap = 'round';
    ctx.lineWidth = 10;
    ctx.strokeStyle = '#1c2b44';
    ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI, 2 * Math.PI); ctx.stroke();
    const frac = clamp(v / G.VMAX, 0, 1);
    ctx.strokeStyle = 'rgba(56,189,248,.30)';
    ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI, Math.PI + frac * Math.PI); ctx.stroke();
    ctx.font = '10px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (let i = 0; i <= 12; i++) {
      const a = Math.PI + (i / 12) * Math.PI, maj = i % 2 === 0;
      const r1 = R - 14, r2 = R - (maj ? 24 : 19);
      ctx.strokeStyle = maj ? C.text : C.muted; ctx.lineWidth = maj ? 2 : 1;
      ctx.beginPath();
      ctx.moveTo(cx + r1 * Math.cos(a), cy + r1 * Math.sin(a));
      ctx.lineTo(cx + r2 * Math.cos(a), cy + r2 * Math.sin(a));
      ctx.stroke();
      if (maj) { ctx.fillStyle = C.muted; ctx.fillText(String(i), cx + (R - 36) * Math.cos(a), cy + (R - 36) * Math.sin(a)); }
    }
    const a = Math.PI + frac * Math.PI;
    ctx.strokeStyle = C.amber; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx, cy);
    ctx.lineTo(cx + (R - 26) * Math.cos(a), cy + (R - 26) * Math.sin(a)); ctx.stroke();
    ctx.fillStyle = C.text; ctx.beginPath(); ctx.arc(cx, cy, 6, 0, 7); ctx.fill();
    ctx.fillStyle = C.bg; ctx.beginPath(); ctx.arc(cx, cy, 2.5, 0, 7); ctx.fill();
    ctx.fillStyle = C.text; ctx.font = '800 18px system-ui';
    ctx.fillText(fmt(v, 1), cx, cy - R * 0.52);
    ctx.fillStyle = C.muted; ctx.font = '10px system-ui';
    ctx.fillText('m/s', cx, cy - R * 0.52 + 14);
  }

  /** Pila de contenedores (caja = 5 m) + grúa portal con gancho a h(t). */
  function drawStack(el, t) {
    const G = SA.Lab.Grua, hgt = G.h(t);
    const s = cv(el); if (!s) return;
    const { w, h, ctx } = s;
    ctx.clearRect(0, 0, w, h);
    const padL = 34, padR = 58, padT = 16, padB = 22;
    const yB = h - padB, yT = padT, H = yB - yT;
    const Y = m => yB - (m / G.HMAX) * H;
    ctx.fillStyle = '#0e1929'; ctx.fillRect(0, yB, w, padB);
    ctx.strokeStyle = C.line; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, yB + 0.5); ctx.lineTo(w, yB + 0.5); ctx.stroke();
    ctx.font = '10px system-ui'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    for (let m = 0; m <= G.HMAX; m += 10) {
      const y = Y(m);
      ctx.strokeStyle = 'rgba(43,60,85,.9)';
      ctx.beginPath(); ctx.moveTo(padL - 4, y); ctx.lineTo(padL, y); ctx.stroke();
      ctx.fillStyle = C.muted; ctx.fillText(String(m), padL - 6, y);
    }
    const areaW = w - padL - padR;
    const bw = Math.min(areaW * 0.85, 220);
    const gx = padL + (areaW - bw) / 2;
    for (let k = 0; k < 12; k++) {
      const lo = k * 5, hi = (k + 1) * 5;
      if (hgt <= lo + 1e-9) break;
      const full = hgt >= hi - 1e-9;
      const y1 = Y(hi) + 1, y2 = Y(lo);
      ctx.globalAlpha = full ? 1 : 0.55;
      ctx.fillStyle = full ? 'rgba(245,158,11,.92)' : 'rgba(245,158,11,.40)';
      ctx.fillRect(gx, y1, bw, y2 - y1 - 2);
      ctx.globalAlpha = 1;
      ctx.strokeStyle = full ? C.amber : 'rgba(245,158,11,.55)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(gx + 0.5, y1 + 0.5, bw - 1, y2 - y1 - 3);
      ctx.strokeStyle = full ? 'rgba(11,18,32,.45)' : 'rgba(245,158,11,.30)';
      ctx.lineWidth = 1;
      for (let px = gx + bw * 0.18; px < gx + bw - 4; px += bw * 0.18) {
        ctx.beginPath(); ctx.moveTo(px, y1 + 3); ctx.lineTo(px, y2 - 5); ctx.stroke();
      }
    }
    const mx = w - padR + 18;
    ctx.strokeStyle = '#8fa3bd'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(mx, yT); ctx.lineTo(mx, yB); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(gx - 6, yT); ctx.lineTo(mx + 8, yT); ctx.stroke();
    const yh = Y(hgt);
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(mx, yT); ctx.lineTo(mx, yh); ctx.stroke();
    ctx.fillStyle = 'rgba(56,189,248,.85)';
    ctx.fillRect(mx - 16, yh, 26, 12);
    ctx.strokeStyle = C.water; ctx.lineWidth = 1;
    ctx.strokeRect(mx - 15.5, yh + 0.5, 25, 11);
    ctx.fillStyle = C.amber; ctx.font = '800 13px system-ui'; ctx.textAlign = 'left';
    ctx.fillText('h = ' + fmt(hgt, 1) + ' m', gx, clamp(yh - 10, 12, yB - 8));
  }

  function syncGrua() {
    const ui = S.ui.grua; if (!ui) return;
    const G = SA.Lab.Grua, t = S.st.grua.t;
    const v = G.v(t), h = G.h(t), aport = v * G.DT;
    ui.slider.value = t;
    ui.tOut.textContent = fmt(t, 1) + ' s';
    ui.vOut.textContent = fmt(v, 2) + ' m/s';
    ui.hOut.textContent = fmt(h, 2) + ' m';
    const nPasos = Math.floor(t / G.DT + 1e-9);
    ui.riemann.innerHTML =
      '<b>Rectángulo de Riemann del paso actual</b> (Δt = ' + G.DT + ' s): v(t)·Δt = 1,2·' + fmt(t, 1) + ' × ' + G.DT + ' = <b>' + fmt(aport, 2) + ' m</b> → este contenedor aporta ' + fmt(aport, 2) + ' m al acopio.<br>' +
      'Sumando los ' + nPasos + ' pasos finados (y el actual al cerrarse) sale el área exacta: ∫₀ᵗ 1,2·s ds = 0,6·t² = <b>' + fmt(h, 2) + ' m</b>.';
  }

  SA.Lab.Grua.render = function (scope) {
    scope.innerHTML =
      '<section class="sa-lab-w" aria-label="Grúa acumuladora">' +
      '<div class="sa-lab-head"><h3>🏗️ Grúa acumuladora</h3><span class="tag">v(t) → ∫v = h(t)</span></div>' +
      '<p class="note">La grúa jala contenedores con velocidad <b>v(t) = 1,2·t m/s</b>. La altura de la pila es la integral de la velocidad: <b>h(t) = 0,6·t² m</b>.</p>' +
      '<canvas id="sa-grua-gauge" height="150" role="img" aria-label="Velocímetro de la grúa"></canvas>' +
      '<div class="slider-row">' +
      '<label for="sa-grua-t">t (s)</label>' +
      '<input type="range" id="sa-grua-t" min="0" max="10" step="0.1" value="0" aria-label="tiempo t en segundos">' +
      '<output id="sa-grua-t-out" for="sa-grua-t">0,0 s</output>' +
      '</div>' +
      '<div class="readouts">' +
      '<div class="readout"><small>v(t) = 1,2·t</small><strong id="sa-grua-v">0,00 m/s</strong></div>' +
      '<div class="readout"><small>h(t) = 0,6·t²</small><strong id="sa-grua-h">0,00 m</strong></div>' +
      '</div>' +
      '<canvas id="sa-grua-stack" height="230" role="img" aria-label="Pila de contenedores según altura acumulada"></canvas>' +
      '<div class="riemann" id="sa-grua-riemann"></div>' +
      '<div class="btns">' +
      '<button class="btn btn-primary" id="sa-grua-play" type="button">▶ Jalar grúa (0 → 10 s)</button>' +
      '<button class="btn" id="sa-grua-step" type="button">⏩ +1 s</button>' +
      '<button class="btn btn-ghost" id="sa-grua-reset" type="button">↺ 0 s</button>' +
      '</div>' +
      '<p class="tfc">🔁 TFC: la derivada del acumulado, h′(t) = 1,2·t, vuelve exactamente a v(t). Integrar deshace derivar.</p>' +
      '</section>';
    const $ = id => scope.querySelector('#' + id);
    const ui = S.ui.grua = {
      gauge: $('sa-grua-gauge'), stack: $('sa-grua-stack'),
      slider: $('sa-grua-t'), tOut: $('sa-grua-t-out'),
      vOut: $('sa-grua-v'), hOut: $('sa-grua-h'),
      riemann: $('sa-grua-riemann'), play: $('sa-grua-play')
    };
    ui.play.textContent = REDUCED ? '▶ Jalar grúa (sin auto-play)' : '▶ Jalar grúa (0 → 10 s)';
    ui.slider.addEventListener('input', e => { S.st.grua.t = parseFloat(e.target.value) || 0; S.playing.grua = false; syncGrua(); });
    $('sa-grua-step').addEventListener('click', () => { S.playing.grua = false; S.st.grua.t = Math.min(SA.Lab.Grua.TMAX, Math.round(S.st.grua.t * 10) / 10 + 1); syncGrua(); });
    $('sa-grua-reset').addEventListener('click', () => { S.playing.grua = false; S.st.grua.t = 0; syncGrua(); });
    ui.play.addEventListener('click', () => {
      if (S.st.grua.t >= SA.Lab.Grua.TMAX) S.st.grua.t = 0;
      S.playing.grua = !S.playing.grua;
      ui.play.textContent = S.playing.grua ? '⏸ Pausar' : '▶ Jalar grúa (0 → 10 s)';
    });
    syncGrua();
  };

  /* ---------- Instrumento 2 · 🌊 Canal del contador ---------- */
  const TP = 2 * Math.PI;
  SA.Lab.Canal = {
    f: x => 2 + Math.sin(x),           // m³/s · caudal (tasa)
    A: x => 2 * x + 1 - Math.cos(x)    // TEU  · acumulado: ∫₀ˣ (2 + sin s) ds = 2x + 1 − cos(x)
  };

  /** Curva f(x) con zona bajo la curva 0→x en agua animada + corte vertical. */
  function drawCurve(el, x, phase) {
    const K = SA.Lab.Canal, s = cv(el); if (!s) return;
    const { w, h, ctx } = s;
    ctx.clearRect(0, 0, w, h);
    const padL = 30, padR = 12, padT = 14, padB = 24;
    const x0 = padL, x1 = w - padR, yB = h - padB, yT = padT;
    const X = t => x0 + (t / TP) * (x1 - x0);
    const Y = v => yB - (v / 3.2) * (yB - yT);
    ctx.font = '10px system-ui'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    for (let v = 0; v <= 3; v++) {
      ctx.strokeStyle = 'rgba(43,60,85,.7)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x0, Y(v) + 0.5); ctx.lineTo(x1, Y(v) + 0.5); ctx.stroke();
      ctx.fillStyle = C.muted; ctx.fillText(String(v), x0 - 5, Y(v));
    }
    ctx.strokeStyle = C.line;
    ctx.beginPath(); ctx.moveTo(x0, yT); ctx.lineTo(x0, yB); ctx.lineTo(x1, yB); ctx.stroke();
    const nx = Math.max(1, Math.ceil(60 * (x / TP)));
    ctx.beginPath(); ctx.moveTo(X(0), Y(0));
    for (let i = 0; i <= nx; i++) { const tt = x * i / nx; ctx.lineTo(X(tt), Y(K.f(tt))); }
    ctx.lineTo(X(x), Y(0)); ctx.closePath();
    ctx.fillStyle = 'rgba(56,189,248,.30)'; ctx.fill();
    ctx.save(); ctx.clip();
    ctx.strokeStyle = 'rgba(56,189,248,.55)'; ctx.lineWidth = 1.2;
    for (let k = 0; k < 3; k++) {
      const yw = yB - (k + 0.7) * ((yB - yT) / 4.6);
      ctx.beginPath();
      for (let px = x0; px <= X(x) + 1; px += 5) {
        const yy = yw + Math.sin(px * 0.055 + phase * (k % 2 ? -1 : 1) + k * 1.7) * 2.4;
        if (px === x0) ctx.moveTo(px, yy); else ctx.lineTo(px, yy);
      }
      ctx.stroke();
    }
    ctx.restore();
    ctx.beginPath();
    for (let i = 0; i <= 120; i++) {
      const tt = TP * i / 120, px = X(tt), py = Y(K.f(tt));
      if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py);
    }
    ctx.strokeStyle = C.water; ctx.lineWidth = 2.5; ctx.stroke();
    const fx = K.f(x);
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = C.amber; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(X(x), yB); ctx.lineTo(X(x), Y(fx)); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = C.amber; ctx.strokeStyle = C.bg; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(X(x), Y(fx), 5.5, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = C.text; ctx.font = '700 11px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    ctx.fillText('x = ' + fmt(x, 2), clamp(X(x), x0 + 26, x1 - 26), yB + 3);
    ctx.fillStyle = C.amber;
    ctx.fillText('f(x) = ' + fmt(fx, 2), clamp(X(x), x0 + 34, x1 - 34), Math.max(yT + 2, Y(fx) - 20));
    ctx.fillStyle = C.muted; ctx.font = '10px system-ui'; ctx.textBaseline = 'alphabetic';
    ctx.fillText('0', X(0), yB + 17);
    ctx.fillText('π', X(Math.PI), yB + 17);
    ctx.fillText('2π', clamp(X(TP), x1 - 14, x1 - 6), yB + 17);
  }

  function syncCanal() {
    const ui = S.ui.canal; if (!ui) return;
    const K = SA.Lab.Canal, x = S.st.canal.x;
    const A = K.A(x), f = K.f(x);
    ui.slider.value = x;
    ui.xOut.textContent = fmt(x, 2) + ' s';
    ui.aVal.textContent = fmt(A, 2);
    ui.aOut.textContent = fmt(A, 2) + ' TEU';
    ui.fOut.textContent = fmt(f, 2) + ' m³/s';
  }

  SA.Lab.Canal.render = function (scope) {
    scope.innerHTML =
      '<section class="sa-lab-w" aria-label="Canal del contador">' +
      '<div class="sa-lab-head"><h3>🌊 Canal del contador</h3><span class="tag">f(x) → ∫f = A(x)</span></div>' +
      '<p class="note">El canal vierte al patio con caudal <b>f(x) = 2 + sin(x) m³/s</b>. El agua acumulada (en TEU) es la integral: <b>A(x) = 2x + 1 − cos(x)</b>.</p>' +
      '<canvas id="sa-canal-curve" height="210" role="img" aria-label="Curva de caudal f(x) con zona bajo la curva sombreada de agua"></canvas>' +
      '<div class="slider-row">' +
      '<label for="sa-canal-x">x (s)</label>' +
      '<input type="range" id="sa-canal-x" min="0" max="6.2832" step="0.01" value="1.57" aria-label="instante x en segundos">' +
      '<output id="sa-canal-x-out" for="sa-canal-x">1,57 s</output>' +
      '</div>' +
      '<div class="teu">' +
      '<small>Patio de contenedores · TEU acumulados = A(x) = 2x + 1 − cos(x)</small>' +
      '<strong id="sa-canal-alue">4,14</strong>' +
      '<span>TEU</span>' +
      '</div>' +
      '<div class="readouts">' +
      '<div class="readout"><small>A(x) = 2x + 1 − cos(x)</small><strong id="sa-canal-a">4,14 TEU</strong></div>' +
      '<div class="readout"><small>a(x) = f(x) = 2 + sin(x)</small><strong id="sa-canal-f">3,00 m³/s</strong></div>' +
      '</div>' +
      '<p class="tfc">🔁 TFC: flujo instantáneo = derivada del acumulado: A′(x) = 2 + sin(x) = f(x). El contador crece a la velocidad del caudal.</p>' +
      '<div class="btns">' +
      '<button class="btn btn-water" id="sa-canal-play" type="button">▶ Abrir compuerta (0 → 2π)</button>' +
      '<button class="btn btn-ghost" id="sa-canal-reset" type="button">↺ Vaciar patio (0 s)</button>' +
      '</div>' +
      '</section>';
    const $ = id => scope.querySelector('#' + id);
    const ui = S.ui.canal = {
      curve: $('sa-canal-curve'), slider: $('sa-canal-x'), xOut: $('sa-canal-x-out'),
      aVal: $('sa-canal-alue'), aOut: $('sa-canal-a'), fOut: $('sa-canal-f'), play: $('sa-canal-play')
    };
    ui.play.textContent = REDUCED ? '▶ Abrir compuerta (sin auto-play)' : '▶ Abrir compuerta (0 → 2π)';
    ui.slider.addEventListener('input', e => { S.st.canal.x = parseFloat(e.target.value) || 0; S.playing.canal = false; syncCanal(); });
    $('sa-canal-reset').addEventListener('click', () => { S.playing.canal = false; S.st.canal.x = 0; syncCanal(); });
    ui.play.addEventListener('click', () => {
      if (S.st.canal.x >= TP - 1e-6) S.st.canal.x = 0;
      S.playing.canal = !S.playing.canal;
      ui.play.textContent = S.playing.canal ? '⏸ Pausar' : '▶ Abrir compuerta (0 → 2π)';
    });
    syncCanal();
  };

  /* ---------- Bucle de animación (agua sutil + auto-play) ---------- */
  let lastTs = 0;
  function loop(ts) {
    const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0;
    lastTs = ts;
    if (S.playing.grua) {
      S.st.grua.t = Math.min(SA.Lab.Grua.TMAX, S.st.grua.t + dt * 2.0);
      syncGrua();
      if (S.st.grua.t >= SA.Lab.Grua.TMAX) {
        S.playing.grua = false;
        if (S.ui.grua) S.ui.grua.play.textContent = '▶ Jalar grúa (0 → 10 s)';
      }
    }
    if (S.playing.canal) {
      S.st.canal.x = Math.min(TP, S.st.canal.x + dt * 0.9);
      syncCanal();
      if (S.st.canal.x >= TP - 1e-9) {
        S.playing.canal = false;
        if (S.ui.canal) S.ui.canal.play.textContent = '▶ Abrir compuerta (0 → 2π)';
      }
    }
    const phase = REDUCED ? 0 : ts / 1000;
    if (S.ui.grua) { drawGauge(S.ui.grua.gauge, S.st.grua.t); drawStack(S.ui.grua.stack, S.st.grua.t); }
    if (S.ui.canal) drawCurve(S.ui.canal.curve, S.st.canal.x, phase);
    requestAnimationFrame(loop);
  }
  function startLoop() { if (!S.raf) S.raf = requestAnimationFrame(loop); }

  /* ---------- Montaje ---------- */
  SA.Lab.render = function (target) {
    const el = typeof target === 'string' ? document.querySelector(target) : target;
    if (!el) return;
    ensureStyle();
    el.innerHTML = '';
    const g = document.createElement('div');
    const c = document.createElement('div');
    el.appendChild(g); el.appendChild(c);
    SA.Lab.Grua.render(g);
    SA.Lab.Canal.render(c);
    startLoop();
  };

  SA.Lab.mount = function () {
    let n = document.getElementById('slot-lab');
    if (!n) {
      n = document.createElement('section');
      n.id = 'slot-lab';
      n.className = 'slot deck-section';
      const head = document.createElement('div');
      head.className = 'section-head';
      head.innerHTML = '<h2>🧪 Laboratorio de Sensores del Puerto</h2><p>Dos instrumentos, una ley: derivar e integrar son inversos (TFC). Muévelos con el dedo.</p>';
      n.appendChild(head);
      const ref = document.querySelector('#mision-5') || document.body;
      ref.parentNode.insertBefore(n, ref.nextSibling);
    }
    SA.Lab.render(n);
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', SA.Lab.mount);
  else SA.Lab.mount();
})();
