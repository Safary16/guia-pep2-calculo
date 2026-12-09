/* ===== Laboratorio de Fuerzas — Misión Apolo (PEP Física 17-dic-2026) =====
 * Portado de Guia_Fisica_I_S2_2026_V4.html: DCL QUEST (Cazador de Fuerzas) + DCL BUILDER.
 * IDs prefijados apole-* / apole-q-* / apole-b-*: CERO colisión con los scripts de fisica/.
 * Física: problemas reales del profe SIN alterar (valores re-verificados con sympy 09-12-2026,
 *   incl. corrección de redacción del nudo: 60°/25° medidos desde la HORIZONTAL) + 2 escenarios
 *   Apolo validados con sympy: módulo lunar en llano (g_L=1,62) y microgravedad en cabina orbital.
 * Autocontenido: sin dependencias; monta en #slot-fuerzas (lo crea si falta).
 */
(function () {
  'use strict';
  if (window.ApoloFuerzas) return;
  window.ApoloFuerzas = { version: '1.0', mounted: false };

  var CSS = "\n\n/* ===== DCL QUEST: Cazador de Fuerzas ===== */\n.apole-q-wrap{--q-bg:#0b1329;--q-card:#1e293b;--q-border:#334155;--q-text:#e2e8f0;--q-mut:#94a3b8;\n--q-gold:#fbbf24;--q-cyan:#38bdf8;--q-red:#f87171;--q-green:#4ade80;--q-purple:#c084fc;\nbackground:linear-gradient(160deg,#0b1329,#0f1f3d);border:1px solid var(--q-border);border-radius:14px;\npadding:1.2rem;margin:1.2rem 0;color:var(--q-text);font-family:system-ui,-apple-system,sans-serif}\n.apole-q-wrap h3{margin:.2rem 0 .6rem;color:var(--q-cyan);font-size:1.25rem}\n.apole-q-hud{display:flex;gap:.6rem;flex-wrap:wrap;align-items:center;margin-bottom:.8rem}\n.apole-q-hud div{background:var(--q-card);border:1px solid var(--q-border);border-radius:10px;padding:.35rem .7rem;font-size:.85rem}\n.apole-q-hud b{color:var(--q-gold)}\n.apole-q-lives{color:var(--q-red);letter-spacing:2px}\n.apole-q-stage{display:flex;gap:1rem;flex-wrap:wrap}\n.apole-q-scene{flex:1 1 260px;background:var(--q-card);border:1px solid var(--q-border);border-radius:12px;padding:.8rem;text-align:center}\n.apole-q-scene svg{max-width:100%;height:auto}\n.apole-q-panel{flex:2 1 360px;background:var(--q-card);border:1px solid var(--q-border);border-radius:12px;padding:.9rem}\n.apole-q-prompt{font-size:.95rem;margin-bottom:.6rem;color:var(--q-text)}\n.apole-q-prompt b{color:var(--q-gold)}\n.apole-q-forces{display:flex;flex-direction:column;gap:.45rem;margin:.5rem 0}\n.apole-q-force{display:flex;align-items:center;gap:.6rem;background:#0f172a;border:1.5px solid var(--q-border);border-radius:10px;padding:.5rem .7rem;cursor:pointer;user-select:none;transition:transform .08s,border-color .12s}\n.apole-q-force:hover{border-color:var(--q-cyan);transform:translateX(3px)}\n.apole-q-force.on{border-color:var(--q-green);background:#052e16}\n.apole-q-force.off{border-color:var(--q-red);background:#2a1216}\n.apole-q-fdot{width:14px;height:14px;border-radius:50%;flex:0 0 auto;border:2px solid #64748b}\n.apole-q-fdot.on{background:var(--q-green);border-color:#86efac}\n.apole-q-force .apole-q-ftag{font-weight:700;font-size:.95rem}\n.apole-q-btns{display:flex;gap:.6rem;margin-top:.6rem;flex-wrap:wrap}\n.apole-q-btn{background:#1d4ed8;border:none;color:#fff;font-weight:700;padding:.55rem 1.1rem;border-radius:10px;cursor:pointer;font-size:.9rem}\n.apole-q-btn:hover{background:#2563eb}\n.apole-q-btn.green{background:#059669}.apole-q-btn.green:hover{background:#10b981}\n.apole-q-btn.dim{background:#334155}.apole-q-btn.dim:hover{background:#475569}\n.apole-q-fb{margin-top:.7rem;padding:.6rem .8rem;border-radius:10px;font-size:.9rem;display:none}\n.apole-q-fb.ok{display:block;background:#052e16;border:1px solid var(--q-green)}\n.apole-q-fb.no{display:block;background:#2a1216;border:1px solid var(--q-red)}\n.apole-q-fb.boss{display:block;background:#3b0764;border:1px solid #a855f7}\n.apole-q-fb ul{margin:.35rem 0 0;padding-left:1.1rem}\n.apole-q-fb li{margin:.15rem 0}\n.apole-q-eq{display:none;margin-top:.7rem;background:#0f172a;border:1px dashed var(--q-border);border-radius:10px;padding:.7rem}\n.apole-q-eq.show{display:block}\n.apole-q-eqrow{display:flex;align-items:center;gap:.45rem;margin:.45rem 0;flex-wrap:wrap}\n.apole-q-eqlabel{color:var(--q-cyan);font-weight:700;min-width:88px}\n.apole-q-chips{display:flex;gap:.4rem;flex-wrap:wrap;margin:.35rem 0}\n.apole-q-chip{font-family:inherit;background:#1e293b;border:1.5px solid var(--q-border);color:var(--q-text);border-radius:8px;padding:.35rem .6rem;cursor:pointer;font-size:.85rem}\n.apole-q-chip:hover{border-color:var(--q-cyan)}\n.apole-q-chip.sel{background:#052e16;border-color:var(--q-green)}\n.apole-q-eqline{display:flex;align-items:center;gap:.35rem;flex-wrap:wrap;min-height:2rem;background:#0b1329;border:1.5px solid var(--q-border);border-radius:10px;padding:.4rem .6rem}\n.apole-q-term{background:#312e81;border:1px solid #818cf8;border-radius:8px;padding:.25rem .55rem;font-size:.88rem;cursor:pointer}\n.apole-q-term:hover{border-color:#a5b4fc}\n.apole-q-final{display:none;text-align:center;padding:1rem}\n.apole-q-final.show{display:block}\n.apole-q-grade{font-size:2.4rem;font-weight:900;margin:.4rem 0}\n.apole-q-review{text-align:left;background:#0f172a;border-radius:10px;padding:.7rem;margin:.6rem auto;max-width:620px}\n.apole-q-intro{background:#0f172a;border:1px solid var(--q-border);border-radius:12px;padding:.8rem;margin-bottom:.8rem;font-size:.9rem}\n.apole-q-intro b{color:var(--q-gold)}\n\n\n/* ===== Laboratorio de Fuerzas (Apolo) ===== */\n.rp-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:12px 16px;\nborder:none;border-radius:12px;font-weight:700;cursor:pointer;min-height:48px;font-size:1em}\n#slot-fuerzas{margin-top:8px}\n#slot-fuerzas .apolo-lab-intro{background:var(--panel,#0a1424);border:1px solid var(--line,#1e3050);\nborder-left:5px solid #ff6a3d;border-radius:14px;padding:14px 16px;margin:12px 0}\n#slot-fuerzas .apolo-lab-intro b{color:#ffd166}\n";

  var QUEST_HTML = "<div class=\"apole-q-wrap\" id=\"apole-q-app\">\n  <h3>🎮 DCL QUEST — Cazador de Fuerzas</h3>\n  <div class=\"apole-q-intro\" id=\"apole-q-intro\">\n    <b>¿Cómo juega la ciencia? </b> Las investigaciones (Clement, 1983; Physics Classroom) muestran que los errores al armar DCL no son de fórmula: son <i>ideas previas</i> — \"el movimiento implica una fuerza\", \"la fuerza se gasta\", dibujar la reacción en el cuerpo equivocado. Este juego te entrena contra <b>esos</b> errores: ① aísla el cuerpo, ② marca SOLO las fuerzas reales que actúan sobre él, ③ arma la ecuación de equilibrio. Feedback inmediato en cada decisión.\n  </div>\n  <div class=\"apole-q-hud\">\n    <div>Nivel <b id=\"apole-q-lvl\">1</b>/<span id=\"apole-q-lvltotal\">14</span></div>\n    <div>Puntos <b id=\"apole-q-score\">0</b></div>\n    <div>Racha <b id=\"apole-q-streak\">0</b>🔥</div>\n    <div class=\"apole-q-lives\" id=\"apole-q-lives\">♥♥♥</div>\n    <div><b id=\"apole-q-stage-name\">Identifica las fuerzas</b></div>\n  </div>\n\n  <div class=\"apole-q-stage\" id=\"apole-q-stage\"></div>\n\n  <div class=\"apole-q-final\" id=\"apole-q-final\"></div>\n</div>";

  var BUILDER_HTML = "\n    <h3 style=\"color:#6ee7b7; margin-top:0;\">🧩 DCL BUILDER — construye el diagrama de cuerpo libre</h3>\n    <p style=\"color:#e2e8f0;\">La mecánica más importante de la estática: <strong style=\"color:#fde68a;\">identificar TODAS las fuerzas que actúan sobre el cuerpo</strong>. Problemas reales del profe. Elige las fuerzas correctas (y en la dirección correcta). El sistema dibuja tu DCL y valida contra el real del profe — más 2 escenarios Apolo (llano lunar y microgravedad en cabina).</p>\n    <div id=\"apole-b-status\" style=\"display:flex; gap:12px; flex-wrap:wrap; margin-bottom:10px;\">\n      <span id=\"apole-b-prob\" style=\"padding:4px 12px; border-radius:20px; background:#1e293b; color:#6ee7b7; font-weight:800; font-size:.9em;\">Problema 1/8</span>\n      <span id=\"apole-b-score\" style=\"padding:4px 12px; border-radius:20px; background:#1e293b; color:#34d399; font-weight:800;\">⭐ 0/8</span>\n      <span id=\"apole-b-racha\" style=\"padding:4px 12px; border-radius:20px; background:#1e293b; color:#fbbf24; font-weight:800;\"></span>\n    </div>\n    <div id=\"apole-b-en\" style=\"background:#101735; border:1px solid #232a47; border-radius:10px; padding:14px; color:#e2e8f0; font-size:1.02em; line-height:1.55; min-height:52px;\"></div>\n    <div style=\"margin-top:12px;\">\n      <div style=\"color:#6ee7b7; font-weight:700; margin-bottom:8px;\">🔧 Paleta de fuerzas — click para añadir al DCL:</div>\n      <div id=\"apole-b-paleta\" style=\"display:flex; gap:8px; flex-wrap:wrap; margin-bottom:8px;\"></div>\n      <div id=\"apole-b-dir\" style=\"display:flex; gap:8px; flex-wrap:wrap; margin-bottom:8px; min-height:38px;\">\n        <span style=\"color:#94a3b8; align-self:center; font-size:.9em;\">Dirección: <span id=\"apole-b-dirsel\" style=\"color:#6ee7b7; font-weight:800;\">— elige un tipo de fuerza primero —</span></span>\n      </div>\n    </div>\n    <div style=\"display:flex; gap:14px; flex-wrap:wrap; margin-top:10px;\">\n      <div style=\"flex:1; min-width:250px;\">\n        <div style=\"color:#94a3b8; font-size:.9em; margin-bottom:6px;\">🎨 Tu DCL construido <span style=\"color:#64748b;\">(1. elige fuerza en paleta · 2. clic en canvas)</span>:</div>\n        <div id=\"apole-b-canvas\" style=\"background:#0b1329; border:1px solid #334155; border-radius:10px; min-height:200px; position:relative; overflow:hidden;\"></div>\n      </div>\n      <div style=\"flex:1; min-width:220px;\">\n        <div style=\"color:#94a3b8; font-size:.9em; margin-bottom:6px;\">Seleccionadas:</div>\n        <div id=\"apole-b-sel\" style=\"background:#0b1329; border:1px solid #334155; border-radius:10px; min-height:140px; padding:8px;\"></div>\n        <button id=\"apole-b-verif\" class=\"rp-btn apole-b-btn\" style=\"background:#34d399; color:#0f1420; margin-top:10px; width:100%;\">✅ Verificar DCL</button>\n        <div id=\"apole-b-fb\" style=\"margin-top:8px; font-weight:700; min-height:24px;\"></div>\n      </div>\n    </div>\n    <div id=\"apole-b-hist\" style=\"margin-top:10px; display:none; max-height:300px; overflow-y:auto; border-top:1px dashed #2a2f4a; padding-top:10px;\"></div>";

  var LAB_INTRO = "<div class='apolo-lab-intro'><b>🧪 Laboratorio de Fuerzas.</b> Dos juegos auditados: <b>QUEST</b> (identifica las fuerzas reales entre distractores de concepciones alternativas — Clement 1983 — y arma la ecuación de equilibrio) y <b>BUILDER</b> (construye tú el DCL de problemas reales del profe, más 2 escenarios lunares/orbitales). Colores canónicos: <b style='color:#ef4444'>rojo = peso</b> · <b style='color:#34d399'>verde = normal</b> · <b style='color:#f97316'>naranja = tensión/aplicada</b> · <b style='color:#facc15'>amarillo = roce</b> · <b style='color:#38bdf8'>cian = reacción/articulación</b>.</div>";

  function inject() {
    if (window.ApoloFuerzas.mounted) return;
    var host = document.getElementById('slot-fuerzas');
    if (!host) {
      host = document.createElement('div'); host.id = 'slot-fuerzas'; host.className = 'slot';
      var ref = document.getElementById('slot-lab');
      if (ref && ref.parentNode) ref.parentNode.insertBefore(host, ref.nextSibling);
      else { var m = document.querySelector('main'); (m || document.body).appendChild(host); }
    }
    var st = document.createElement('style'); st.id = 'apole-fuerzas-css'; st.textContent = CSS;
    document.head.appendChild(st);
    host.innerHTML = LAB_INTRO + QUEST_HTML + '<h3 style="color:#6ee7b7;margin:1.4rem 0 .4rem">🧩 DCL BUILDER — construye el diagrama de cuerpo libre</h3>' + BUILDER_HTML;

    /* ---- DCL QUEST ---- */
    (function () {
      var DCLQ = {
  score:0, streak:0, best:0, lives:3, idx:0, picks:{}, eqPick:{x:[],y:[]}, solved:false,
  wrongs:[], // revisión al final
  levels:[
    {t:"Bloque en piso horizontal (reposo)", body:"el BLOQUE", scene:function(s){return '<svg viewBox="0 0 260 150" xmlns="http://www.w3.org/2000/svg"><line x1="20" y1="120" x2="240" y2="120" stroke="#64748b" stroke-width="3"/><rect x="85" y="70" width="90" height="50" rx="6" fill="#fde68a" stroke="#a16207" stroke-width="2"/><text x="130" y="98" fill="#78350f" font-size="12" font-weight="700" text-anchor="middle">15 kg</text></svg>';},
      prompt:"Un bloque de 15 kg descansa sobre un piso horizontal (reposo estricto). Marca TODAS las fuerzas que actúan SOBRE el BLOQUE.",
      forces:[
        {k:'W', tag:'Peso W = mg (hacia abajo)', c:'#ef4444', on:true, why:'El peso actúa SIEMPRE, vertical hacia el centro de la Tierra. Es la única fuerza "pura" del DCL.'},
        {k:'N', tag:'Normal N (hacia arriba)', c:'#34d399', on:true, why:'El piso ejerce una fuerza de contacto perpendicular a la superficie: la normal, que equilibra al peso.'},
        {k:'fM', tag:'Fuerza del movimiento (hacia adelante)', c:'#c084fc', on:false, why:'"El movimiento implica una fuerza" es el error clásico (Clement, 1983). El bloque está QUIETO: no hay fuerza horizontal alguna; no se necesita una fuerza para "mantenerlo".'},
        {k:'Wsp', tag:'Fuerza que el bloque ejerce sobre el piso (hacia abajo)', c:'#94a3b8', on:false, why:'Es la REACCIÓN (3ª ley): actúa sobre el PISO, no sobre el bloque. En el DCL del bloque NO va. Solo va la que el piso ejerce sobre él: N.'},
        {k:'f', tag:'Fuerza de roce (horizontal)', c:'#facc15', on:false, why:'¿Hay tendencia a deslizar? No: no hay fuerza horizontal aplicada. Sin tendencia al movimiento, no hay roce estático (f ≤ μsN es una desigualdad; aquí f = 0).'}
      ],
      eq:{label:"ΣFy = 0 (equilibrio vertical)", terms:[
        {id:'N', t:'N'},{id:'-W', t:'− W'},{id:'-N', t:'− N'},{id:'W', t:'+ W'},
        {id:'f', t:'+ f'},{id:'fM', t:'+ Fmov'},{id:'0', t:'= 0'}
      ], solve:['N','-W'], signMat:[['N','-W'],['-W','N']]}
    },
    {t:"Bloque en plano inclinado SIN roce", body:"el BLOQUE", scene:function(s){return '<svg viewBox="0 0 260 150" xmlns="http://www.w3.org/2000/svg"><polygon points="30,125 230,55 230,125" fill="#0f172a" stroke="#64748b" stroke-width="2"/><text x="150" y="115" fill="#94a3b8" font-size="10">30°</text><rect x="120" y="70" width="42" height="34" rx="4" fill="#fde68a" stroke="#a16207" stroke-width="2" transform="rotate(30 141 87)"/><text x="141" y="91" fill="#78350f" font-size="9" font-weight="700" text-anchor="middle" transform="rotate(30 141 87)">10 kg</text></svg>';},
      prompt:"Un bloque de 10 kg descansa en un plano inclinado 30° SIN fricción. Marca las fuerzas SOBRE el BLOQUE.",
      forces:[
        {k:'W', tag:'Peso W = 98 N (vertical hacia abajo)', c:'#ef4444', on:true, why:'El peso SIEMPRE va vertical hacia abajo, aunque haya un plano inclinado. Nunca "a lo largo del plano".'},
        {k:'N', tag:'Normal N (perpendicular al plano)', c:'#34d399', on:true, why:'La normal es siempre perpendicular a la superficie de contacto. Aquí forma 30° con la vertical.'},
        {k:'f', tag:'Fuerza de roce (paralela al plano)', c:'#facc15', on:false, why:'El enunciado dice SIN fricción (μ = 0). No inventes roce: problema sin roce = DCL sin flecha amarilla.'},
        {k:'Wx', tag:'W·sen30° y W·cos30° como dos fuerzas extra', c:'#c084fc', on:false, why:'Son COMPONENTES del peso, no fuerzas nuevas. En el DCL va UNA sola flecha W; las componentes son cálculo, no fuerzas que se dibujan aparte.'},
        {k:'T', tag:'Tensión de una cuerda (a lo largo del plano)', c:'#fb923c', on:false, why:'No hay ninguna cuerda en este problema. Solo la fuerza externa real: peso + normal.'}
      ],
      eq:{label:"ΣF (eje ⊥ al plano) = 0", terms:[
        {id:'N', t:'+ N'},{id:'-N', t:'− N'},{id:'Wy', t:'+ W·cos30°'},{id:'-Wy', t:'− W·cos30°'},{id:'Wx', t:'+ W·sen30°'},{id:'-Wx', t:'− W·sen30°'},{id:'f', t:'+ f'},{id:'0', t:'= 0'}
      ], solve:['N','-Wy']} // nota: a lo largo del plano NO hay equilibrio (bloque se desliza, a = g·sen30°); la normal anula la componente perpendicular.
    },
    {t:"Saco colgado de dos cuerdas", body:"el SACO", scene:function(s){return '<svg viewBox="0 0 260 150" xmlns="http://www.w3.org/2000/svg"><line x1="20" y1="20" x2="240" y2="20" stroke="#64748b" stroke-width="3"/><line x1="90" y1="20" x2="130" y2="90" stroke="#fb923c" stroke-width="2.5"/><line x1="170" y1="20" x2="130" y2="90" stroke="#fb923c" stroke-width="2.5"/><circle cx="130" cy="108" r="26" fill="#cbd5e1" stroke="#475569" stroke-width="2"/><text x="130" y="113" fill="#1e293b" font-size="11" font-weight="700" text-anchor="middle">90 N</text></svg>';},
      prompt:"Un saco de 90 N cuelga en equilibrio de dos cuerdas simétricas (37° con la horizontal). Marca las fuerzas que actúan SOBRE el SACO.",
      forces:[
        {k:'W', tag:'Peso W = 90 N (hacia abajo)', c:'#ef4444', on:true, why:'El peso del saco, vertical hacia abajo. Actúa sobre el saco.'},
        {k:'T1', tag:'Tensión T₁ de la cuerda izquierda (a lo largo de la cuerda, tirando del saco)', c:'#fb923c', on:true, why:'Cada cuerda que tira del cuerpo aporta su tensión a lo largo de ella y apuntando hacia el anclaje. Aquí hay DOS cuerdas → dos tensiones.'},
        {k:'T2', tag:'Tensión T₂ de la cuerda derecha', c:'#fb923c', on:true, why:'La segunda cuerda ejerce su propia tensión. En equilibrio estático, ΣT y + ΣT y = W.'},
        {k:'R', tag:'Fuerza "resultante" que empuja el saco hacia arriba', c:'#c084fc', on:false, why:'La resultante NO es una fuerza adicional: es el EFECTO NETO de las fuerzas reales. Nunca se dibuja en el DCL.'},
        {k:'N', tag:'Normal del aire sobre el saco', c:'#34d399', on:false, why:'No hay contacto con una superficie: la normal no existe. El aire no ejerce una "normal".'}
      ],
      eq:{label:"ΣFy = 0", terms:[
        {id:'T1y', t:'+ T₁·sen37°'},{id:'T2y', t:'+ T₂·sen37°'},{id:'-W', t:'− 90 N'},{id:'W', t:'+ 90 N'},{id:'-T1y', t:'− T₁·sen37°'},{id:'0', t:'= 0'}
      ], solve:['T1y','T2y','-W'], signMat:[['T1y','T2y','-W'],['T1y','-W','T2y'],['T2y','T1y','-W'],['T2y','-W','T1y'],['-W','T1y','T2y'],['-W','T2y','T1y']]}
    },
    {t:"Caja empujada, a punto de moverse", body:"la CAJA", scene:function(s){return '<svg viewBox="0 0 260 150" xmlns="http://www.w3.org/2000/svg"><line x1="20" y1="120" x2="240" y2="120" stroke="#64748b" stroke-width="3"/><rect x="70" y="70" width="90" height="50" rx="5" fill="#fde68a" stroke="#a16207" stroke-width="2"/><text x="115" y="98" fill="#78350f" font-size="11" font-weight="700" text-anchor="middle">20 kg</text><line x1="175" y1="95" x2="225" y2="95" stroke="#f97316" stroke-width="3.5"/><polygon points="225,95 215,89 215,101" fill="#f97316"/><text x="200" y="85" fill="#f97316" font-size="10" font-weight="700">F</text></svg>';},
      prompt:"Una caja de 20 kg está en reposo sobre un piso con roce (μs = 0,4). Se empuja con F = 50 N, y NO se mueve. Marca las fuerzas SOBRE la caja.",
      forces:[
        {k:'W', tag:'Peso W = 196 N (hacia abajo)', c:'#ef4444', on:true, why:'El peso, siempre presente y vertical.'},
        {k:'N', tag:'Normal N (hacia arriba)', c:'#34d399', on:true, why:'El piso empuja perpendicular: N = 196 N aquí (sin componente vertical de F).'},
        {k:'F', tag:'Fuerza aplicada F = 50 N (horizontal)', c:'#f97316', on:true, why:'Es la fuerza externa que empuja la caja. Va hacia la derecha.'},
        {k:'fs', tag:'Roce estático f (hacia la izquierda)', c:'#facc15', on:true, why:'La caja TIENDE a moverse hacia la derecha ⇒ el roce estático se opone, hacia la izquierda. Como NO se mueve: f = F = 50 N (no el máximo).'},
        {k:'fsMax', tag:'Fuerza f = μs·N = 78,4 N (hacia la izquierda)', c:'#c084fc', on:false, why:'f ≤ μs·N es una DESIGUALDAD. El roce real es el que mantiene el equilibrio (50 N); μs·N es solo el LÍMITE superior. Usar 78,4 N en el DCL es el error típico de la Ayudantía 3.'},
        {k:'Freact', tag:'Fuerza de reacción que la caja ejerce sobre la mano', c:'#94a3b8', on:false, why:'Esa reacción actúa sobre la MANO, no sobre la caja. 3ª ley: los pares acción-reacción van en cuerpos DISTINTOS.'}
      ],
      eq:{label:"ΣFx = 0 (no se mueve)", terms:[
        {id:'F', t:'+ 50 N'},{id:'-f', t:'− f'},{id:'f', t:'+ f'},{id:'fsmax', t:'− 78,4 N'},{id:'-F', t:'− 50 N'},{id:'0', t:'= 0'}
      ], solve:['F','-f'], signMat:[['F','-f'],['-f','F']]}
    },
    {t:"Herramienta en caída libre (el clásico)", body:"la HERRAMIENTA", scene:function(s){return '<svg viewBox="0 0 260 150" xmlns="http://www.w3.org/2000/svg"><line x1="20" y1="30" x2="240" y2="30" stroke="#475569" stroke-width="2"/><text x="20" y="20" fill="#94a3b8" font-size="9">techo 20 m</text><rect x="115" y="60" width="30" height="18" rx="3" fill="#cbd5e1" stroke="#475569" stroke-width="2"/><text x="130" y="94" fill="#94a3b8" font-size="9" text-anchor="middle">cae (sin roce del aire)</text></svg>';},
      prompt:"Un albañil suelta una herramienta: cae libremente. Despreciamos el roce del aire. Marca las fuerzas SOBRE la herramienta.",
      forces:[
        {k:'W', tag:'Peso W = mg (hacia abajo)', c:'#ef4444', on:true, why:'En caída libre actúa UNA sola fuerza: el peso. Por eso todos los cuerpos caen con la misma aceleración g.'},
        {k:'sol', tag:'Fuerza de la mano que la soltó (la "empuja" mientras cae)', c:'#c084fc', on:false, why:'La fuerza de la mano dejó de actuar en el instante de soltarla. La idea de que "el impulso se transfiere y sigue empujando" es la concepción clásica de Clement (1983) — la trampa del helicóptero/paquete de la guía.'},
        {k:'aire', tag:'Fuerza del aire hacia arriba', c:'#94a3b8', on:false, why:'Se desprecia el roce del aire en este problema (enunciado). Sin roce, sin fuerza del aire.'},
        {k:'N', tag:'Normal (hacia arriba)', c:'#34d399', on:false, why:'No hay superficie de contacto: la normal no existe en caída libre.'}
      ]
    },
    {t:"Viga con cargas (equilibrio rotacional)", body:"la VIGA completa", scene:function(s){return '<svg viewBox="0 0 260 150" xmlns="http://www.w3.org/2000/svg"><rect x="40" y="75" width="180" height="16" rx="3" fill="#94a3b8" stroke="#475569" stroke-width="2"/><polygon points="38,91 62,91 50,110" fill="#34d399"/><polygon points="198,91 222,91 210,110" fill="#34d399"/><text x="25" y="80" fill="#94a3b8" font-size="9">A</text><text x="228" y="80" fill="#94a3b8" font-size="9">B</text><text x="130" y="68" fill="#ef4444" font-size="9">W (en el centro)</text><line x1="110" y1="75" x2="110" y2="58" stroke="#ef4444" stroke-width="2.5"/><polygon points="110,58 105,68 115,68" fill="#ef4444"/><text x="165" y="120" fill="#94a3b8" font-size="9">L = 6 m</text></svg>';},
      prompt:"Una viga uniforme (30 kg) apoyada en A y B. Marca las fuerzas SOBRE la viga (considera el peso de la viga en el centro).",
      forces:[
        {k:'NA', tag:'Reacción N_A en el apoyo A (hacia arriba)', c:'#34d399', on:true, why:'Cada apoyo ejerce su reacción vertical sobre la viga: es la fuerza de contacto del soporte.'},
        {k:'NB', tag:'Reacción N_B en el apoyo B (hacia arriba)', c:'#34d399', on:true, why:'El segundo apoyo también reacciona. Las dos reacciones + el peso son las fuerzas externas.'},
        {k:'Wv', tag:'Peso de la viga W_v = 294 N (en el centro, hacia abajo)', c:'#ef4444', on:true, why:'Para una viga uniforme, todo el peso se concentra en el centro geométrico (L/2).'},
        {k:'tau', tag:'Torque τ (una fuerza que "rota" el extremo)', c:'#c084fc', on:false, why:'El torque NO es una fuerza: es el efecto de rotación de las fuerzas. Se calcula con τ = F·d⊥, no se dibuja en el DCL.'},
        {k:'Nair', tag:'Normal del aire / empuje del suelo hacia abajo', c:'#94a3b8', on:false, why:'Los apoyos empujan hacia ARRIBA. No hay fuerza external hacia abajo aparte del peso.'}
      ],
      eq:{label:"Στ (respecto a A) = 0", terms:[
        {id:'NBd', t:'+ N_B·6'},{id:'-Wvd', t:'− W·3'},{id:'Wvd', t:'+ W·3'},{id:'NAd', t:'+ N_A·0'},{id:'torq', t:'+ τ'},{id:'0', t:'= 0'}
      ], solve:['NBd','-Wvd','NAd'], signMat:[['NBd','-Wvd','NAd'],['NBd','NAd','-Wvd'],['NAd','NBd','-Wvd'],['NAd','-Wvd','NBd'],['-Wvd','NBd','NAd'],['-Wvd','NAd','NBd']]}
    },
    {t:"Proyectil en la cima (2D)", body:"el PROYECTIL", scene:function(s){return '<svg viewBox="0 0 260 150" xmlns="http://www.w3.org/2000/svg"><path d="M 30 130 Q 130 20 240 130" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="6 4"/><circle cx="130" cy="52" r="10" fill="#cbd5e1" stroke="#475569" stroke-width="2"/><text x="130" y="45" fill="#94a3b8" font-size="9" text-anchor="middle">cima</text><line x1="20" y1="130" x2="250" y2="130" stroke="#64748b" stroke-width="3"/></svg>';},
      prompt:"Un proyectil está justo en la cima de su trayectoria (solo actúa la gravedad, sin roce). Marca las fuerzas SOBRE el proyectil en ese instante.",
      forces:[
        {k:'W', tag:'Peso W = mg (hacia abajo)', c:'#ef4444', on:true, why:'Después del lanzamiento, la ÚNICA fuerza es el peso. En la cima, v_y = 0 pero g sigue actuando: por eso cambia de sentido.'},
        {k:'vx', tag:'Fuerza horizontal que mantiene v_x (empuja hacia adelante)', c:'#c084fc', on:false, why:'v_x es constante por INERCIA (1ª ley), NO porque una fuerza la mantenga. "Todo lo que se mueve lleva una fuerza" es la idea previa del momentum (Clement).'},
        {k:'N', tag:'Normal / sustentación del aire', c:'#34d399', on:false, why:'Sin contacto con superficie y sin roce del aire: no hay normal ni sustentación.'},
        {k:'F', tag:'Fuerza del cañón que sigue empujándolo', c:'#f97316', on:false, why:'La fuerza del cañón actuó solo durante el lanzamiento. En vuelo libre no existe. Trampa idéntica al paquete del helicóptero (v₀ heredada ≠ fuerza).'}
      ]
    },
    {t:"JEFE — Plano inclinado con roce y tensión", body:"el BLOQUE", scene:function(s){return '<svg viewBox="0 0 260 160" xmlns="http://www.w3.org/2000/svg"><polygon points="30,135 230,75 230,135" fill="#0f172a" stroke="#64748b" stroke-width="2"/><text x="140" y="125" fill="#94a3b8" font-size="10">30°</text><rect x="150" y="78" width="42" height="34" rx="4" fill="#fde68a" stroke="#a16207" stroke-width="2" transform="rotate(30 171 95)"/><text x="171" y="99" fill="#78350f" font-size="9" font-weight="700" text-anchor="middle" transform="rotate(30 171 95)">10 kg</text><line x1="150" y1="88" x2="80" y2="48" stroke="#fb923c" stroke-width="2.5"/><line x1="20" y1="25" x2="60" y2="38" stroke="#64748b" stroke-width="3"/><text x="60" y="33" fill="#94a3b8" font-size="9">techo</text></svg>';},
      prompt:"JEFE: bloque de 10 kg en plano inclinado 30° con roce estático, amarrado con una cuerda al techo. En equilibrio. Marca las fuerzas SOBRE el bloque.",
      forces:[
        {k:'W', tag:'Peso W = 98 N (vertical, hacia abajo)', c:'#ef4444', on:true, why:'El peso siempre vertical. Se descompondrá en W·sen30° (∥) y W·cos30° (⊥), pero en el DCL va una sola flecha W.'},
        {k:'N', tag:'Normal N (perpendicular al plano)', c:'#34d399', on:true, why:'Normal perpendicular a la superficie de contacto.'},
        {k:'T', tag:'Tensión T de la cuerda (a lo largo de la cuerda, hacia el techo)', c:'#fb923c', on:true, why:'La cuerda tira del bloque en su propia dirección. Aquí la cuerda va paralela al plano.'},
        {k:'fs', tag:'Roce estático f (opuesto a la tendencia a deslizar)', c:'#facc15', on:true, why:'El bloque tiende a bajar por el plano ⇒ el roce apunta hacia arriba, oponiéndose. Con cuerda + roce, el equilibrio lo decide la suma vectorial.'},
        {k:'Wx2', tag:'W·sen30° como fuerza adicional (además de W)', c:'#c084fc', on:false, why:'Otra vez: componente ≠ fuerza. Si dibujaras W y W·sen30° estarías contando el peso dos veces. Las componentes son matemáticas de cálculo, no fuerzas nuevas.'},
        {k:'R', tag:'Fuerza "hacia el centro del plano"', c:'#c084fc', on:false, why:'No existe ninguna fuerza hacia "el centro del plano". Solo contactos y la cuerda.'}
      ],
      eq:{label:"Σ (eje x, a lo largo del plano) = 0", terms:[
        {id:'Wx', t:'+ W·sen30°'},{id:'-Wx', t:'− W·sen30°'},{id:'T', t:'− T'},{id:'-fs', t:'− f'},{id:'fs', t:'+ f'},{id:'N', t:'+ N'},{id:'0', t:'= 0'}
      ], solve:['Wx','T','-fs'], signMat:[['Wx','-T','-fs'],['Wx','-fs','-T'],['-T','Wx','-fs'],['-T','-fs','Wx'],['-fs','Wx','-T'],['-fs','-T','Wx']]}
    },

    {t:"Viga con pintor (torque) — la clásica del control", body:"la VIGA completa", scene:function(s){return '<svg viewBox="0 0 260 160" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="80" width="200" height="16" rx="3" fill="#94a3b8" stroke="#475569" stroke-width="2"/><polygon points="28,96 58,96 43,120" fill="#34d399"/><polygon points="202,96 232,96 217,120" fill="#34d399"/><text x="33" y="92" fill="#94a3b8" font-size="9">A</text><text x="228" y="92" fill="#94a3b8" font-size="9">B</text><line x1="115" y1="80" x2="115" y2="60" stroke="#ef4444" stroke-width="2.5"/><polygon points="115,60 110,70 120,70" fill="#ef4444"/><text x="125" y="64" fill="#ef4444" font-size="8">Wv</text><line x1="95" y1="80" x2="95" y2="45" stroke="#f97316" stroke-width="2.5"/><polygon points="95,45 90,55 100,55" fill="#f97316"/><text x="58" y="42" fill="#f97316" font-size="8">Wp=686N(2m)</text><text x="130" y="145" fill="#94a3b8" font-size="9">L = 6 m</text></svg>';},
      prompt:"Viga homogénea L=6 m, M=30 kg (peso W=294 N en el centro x=3), pintor de 70 kg parado en x=2 m. Marca las fuerzas SOBRE la viga.",
      forces:[
        {k:'NA', tag:'Reacción N_A en el apoyo A (x=0, hacia arriba)', c:'#34d399', on:true, why:'Cada apoyo ejerce su reacción vertical sobre la viga.'},
        {k:'NB', tag:'Reacción N_B en el apoyo B (x=6, hacia arriba)', c:'#34d399', on:true, why:'Segundo apoyo que sostiene. Las dos reacciones son las incógnitas.'},
        {k:'Wv', tag:'Peso de la viga W_v = 294 N (en el CENTRO x=3, hacia abajo)', c:'#ef4444', on:true, why:'Viga uniforme: el peso se concentra en L/2 = 3 m.'},
        {k:'Wp', tag:'Peso del pintor W_p = 686 N (en x=2, hacia abajo)', c:'#f97316', on:true, why:'El pintor entra como carga puntual externa en su posición (x=2 m).'},
        {k:'tau', tag:'Torque τ (una fuerza que rota la viga)', c:'#c084fc', on:false, why:'El torque NO es una fuerza: es el efecto de rotación (τ = F·d⊥). Nunca se dibuja en el DCL.'},
        {k:'Wpc', tag:'Peso del pintor en el centro (x=3)', c:'#94a3b8', on:false, why:'El pintor está en x=2, NO en el centro. Su posición define el brazo de palanca en los torques.'}
      ],
      eq:{label:"Στ (pivote en A) = 0", terms:[
        {id:'NB6', t:'+ N_B·6'},{id:'-NB6', t:'− N_B·6'},{id:'Wp2', t:'+ W_p·2'},{id:'-Wp2', t:'− W_p·2'},{id:'Wv3', t:'+ W_v·3'},{id:'-Wv3', t:'− W_v·3'},{id:'tau2', t:'+ τ'},{id:'0', t:'= 0'}
      ], solve:['NB6','-Wp2','-Wv3']}
    },
    {t:"Saco asimétrico de 400 N (tensión)", body:"el SACO", scene:function(s){return '<svg viewBox="0 0 260 150" xmlns="http://www.w3.org/2000/svg"><line x1="20" y1="20" x2="240" y2="20" stroke="#64748b" stroke-width="3"/><line x1="80" y1="20" x2="130" y2="100" stroke="#fb923c" stroke-width="2.5"/><line x1="180" y1="20" x2="130" y2="100" stroke="#fb923c" stroke-width="2.5"/><text x="100" y="66" fill="#fb923c" font-size="9">T1</text><text x="168" y="66" fill="#fb923c" font-size="9">T2</text><circle cx="130" cy="115" r="24" fill="#cbd5e1" stroke="#475569" stroke-width="2"/><text x="130" y="120" fill="#1e293b" font-size="10" font-weight="700" text-anchor="middle">400 N</text></svg>';},
      prompt:"Un saco de 400 N cuelga de DOS cuerdas: T₁ a 50° de la vertical (izquierda) y T₂ a 30° de la vertical (derecha). Marca las fuerzas SOBRE el SACO.",
      forces:[
        {k:'W', tag:'Peso W = 400 N (vertical, hacia abajo)', c:'#ef4444', on:true, why:'El peso del saco, vertical. Cierra el equilibrio.'},
        {k:'T1', tag:'Tensión T₁ de la cuerda izquierda (a lo largo de ella, hacia el techo)', c:'#fb923c', on:true, why:'Cuerda 1, a 50° de la vertical, tirando del saco hacia arriba-izquierda.'},
        {k:'T2', tag:'Tensión T₂ de la cuerda derecha (a lo largo de ella, hacia el techo)', c:'#fb923c', on:true, why:'Cuerda 2, a 30° de la vertical. Por ser MÁS vertical, lleva más tensión (T₂ > T₁).'},
        {k:'T3', tag:'Tensión extra T₃ (cuerda central)', c:'#c084fc', on:false, why:'El problema dice DOS cuerdas, sin cordón central. No inventar una tercera tensión.'},
        {k:'comp', tag:'Las componentes T₁·sen50° y T₂·sen30° como fuerzas separadas', c:'#c084fc', on:false, why:'Las componentes NO son fuerzas nuevas: son proyecciones de T₁ y T₂. En el DCL van solo T₁, T₂ y W.'},
        {k:'R', tag:'Fuerza resultante (suma de todo, dibujada como vector)', c:'#94a3b8', on:false, why:'La resultante es el EFECTO neto, no una interacción real. En equilibrio ni se dibuja.'}
      ],
      eq:{label:"ΣFx = 0 (horizontal)", terms:[
        {id:'T1s50', t:'+ T₁·sen50°'},{id:'-T1s50', t:'− T₁·sen50°'},{id:'T2s30', t:'+ T₂·sen30°'},{id:'-T2s30', t:'− T₂·sen30°'},{id:'T1c50', t:'+ T₁·cos50°'},{id:'T2c30', t:'+ T₂·cos30°'},{id:'Wn', t:'− 400 N'},{id:'0', t:'= 0'}
      ], solve:['T1s50','-T2s30']}
    },
    {t:"Bíceps: palanca de 3ª clase (torque)", body:"el ANTEBRAZO + mano", scene:function(s){return '<svg viewBox="0 0 260 130" xmlns="http://www.w3.org/2000/svg"><circle cx="40" cy="70" r="10" fill="#cbd5e1" stroke="#475569" stroke-width="2"/><text x="40" y="64" fill="#94a3b8" font-size="8" text-anchor="middle">O</text><line x1="50" y1="70" x2="215" y2="70" stroke="#94a3b8" stroke-width="7" stroke-linecap="round"/><line x1="75" y1="70" x2="75" y2="30" stroke="#f97316" stroke-width="3"/><polygon points="75,30 69,42 81,42" fill="#f97316"/><text x="82" y="38" fill="#f97316" font-size="9">Fb</text><line x1="170" y1="70" x2="170" y2="88" stroke="#ef4444" stroke-width="3"/><polygon points="170,88 164,78 176,78" fill="#ef4444"/><circle cx="215" cy="70" r="13" fill="#fde68a" stroke="#a16207" stroke-width="2"/><text x="215" y="74" fill="#78350f" font-size="8" font-weight="700" text-anchor="middle">5kg</text><text x="90" y="115" fill="#94a3b8" font-size="8">4cm · 15cm · 35cm</text></svg>';},
      prompt:"El antebrazo (2 kg) sostiene una esfera de 5 kg; el bíceps tira hacia arriba a 4 cm del codo O; la mano está a 35 cm. Marca las fuerzas SOBRE el ANTEBRAZO (sistema rígido).",
      forces:[
        {k:'Fb', tag:'Fuerza del bíceps F_b (hacia arriba, a 4 cm del codo)', c:'#f97316', on:true, why:'El bíceps tira hacia arriba insertándose a 4 cm del pivote: ese brazo pequeño exige F_b enorme (≈502 N).'},
        {k:'Wa', tag:'Peso del antebrazo W_a = 19,6 N (en su centro, hacia abajo)', c:'#ef4444', on:true, why:'El antebrazo tiene masa 2 kg: su peso actúa en su centroide (~15 cm del codo).'},
        {k:'Wm', tag:'Peso de la esfera W_m = 49 N (en la mano, hacia abajo)', c:'#ef4444', on:true, why:'La carga de 5 kg en la mano: el brazo de 35 cm multiplica su efecto de giro.'},
        {k:'R', tag:'Reacción R en la articulación del codo (hacia abajo)', c:'#34d399', on:true, why:'Como F_b (502 N) supera los pesos, la articulación debe tirar hacia ABAJO para equilibrar (típico de palanca de 3ª clase): R ≈ 433 N ↓.'},
        {k:'N', tag:'Normal de un apoyo horizontal', c:'#c084fc', on:false, why:'El codo no es un apoyo de piso: es una articulación. No hay normal de mesa alguna.'},
        {k:'tau', tag:'Torque como fuerza aplicada en O', c:'#c084fc', on:false, why:'El torque es el efecto calculado (τ = F·d⊥), no una fuerza que se dibuja.'}
      ],
      eq:{label:"Στ (pivote en el codo O) = 0", terms:[
        {id:'Fb04', t:'+ F_b·0,04'},{id:'-Fb04', t:'− F_b·0,04'},{id:'Wa15', t:'+ W_a·0,15'},{id:'-Wa15', t:'− W_a·0,15'},{id:'Wm35', t:'+ W_m·0,35'},{id:'-Wm35', t:'− W_m·0,35'},{id:'tau3', t:'+ τ'},{id:'0', t:'= 0'}
      ], solve:['Fb04','-Wa15','-Wm35']}
    },
    {t:"JEFE 2 — Viga con dos personas (rotacional completo)", body:"la VIGA completa", scene:function(s){return '<svg viewBox="0 0 260 160" xmlns="http://www.w3.org/2000/svg"><rect x="25" y="85" width="210" height="16" rx="3" fill="#94a3b8" stroke="#475569" stroke-width="2"/><polygon points="23,101 53,101 38,125" fill="#34d399"/><polygon points="207,101 237,101 222,125" fill="#34d399"/><text x="28" y="97" fill="#94a3b8" font-size="9">A</text><text x="233" y="97" fill="#94a3b8" font-size="9">B</text><line x1="80" y1="85" x2="80" y2="55" stroke="#f97316" stroke-width="2.5"/><polygon points="80,55 75,65 85,65" fill="#f97316"/><text x="48" y="52" fill="#f97316" font-size="8">60kg(2m)</text><line x1="180" y1="85" x2="180" y2="55" stroke="#f97316" stroke-width="2.5"/><polygon points="180,55 175,65 185,65" fill="#f97316"/><text x="152" y="52" fill="#f97316" font-size="8">80kg(6m)</text><line x1="130" y1="85" x2="130" y2="68" stroke="#ef4444" stroke-width="2.5"/><polygon points="130,68 125,78 135,78" fill="#ef4444"/><text x="135" y="72" fill="#ef4444" font-size="8">Wv</text><text x="130" y="150" fill="#94a3b8" font-size="9" text-anchor="middle">L = 8 m · 40 kg</text></svg>';},
      prompt:"JEFE 2: viga de 8 m y 40 kg en dos apoyos A y B. Persona de 60 kg en x=2 m y otra de 80 kg en x=6 m. Marca las fuerzas SOBRE la viga.",
      forces:[
        {k:'NA', tag:'Reacción N_A (apoyo izquierdo, hacia arriba)', c:'#34d399', on:true, why:'Reacción del soporte A.'},
        {k:'NB', tag:'Reacción N_B (apoyo derecho, hacia arriba)', c:'#34d399', on:true, why:'Reacción del soporte B.'},
        {k:'Wv', tag:'Peso de la viga W_v = 392 N (centro x=4, hacia abajo)', c:'#ef4444', on:true, why:'40 kg ⇒ 392 N en el centro geométrico (x=4).'},
        {k:'W1', tag:'Peso persona 1: 588 N (x=2, hacia abajo)', c:'#f97316', on:true, why:'60 kg ⇒ 588 N aplicada a 2 m del extremo A.'},
        {k:'W2', tag:'Peso persona 2: 784 N (x=6, hacia abajo)', c:'#f97316', on:true, why:'80 kg ⇒ 784 N aplicada a 6 m del extremo A.'},
        {k:'tau', tag:'Torque resultante (vector dibujado en A)', c:'#c084fc', on:false, why:'El torque es cálculo, no fuerza dibujable en el DCL.'},
        {k:'fx', tag:'Fuerza de roce horizontal en los apoyos', c:'#facc15', on:false, why:'La viga no tiende a deslizar: los apoyos verticales no generan roce horizontal relevante.'}
      ],
      eq:{label:"Στ (pivote en A) = 0", terms:[
        {id:'NB8', t:'+ N_B·8'},{id:'-NB8', t:'− N_B·8'},{id:'W1d2', t:'− 588·2'},{id:'W1d2p', t:'+ 588·2'},{id:'Wvd4', t:'− 392·4'},{id:'Wvd4p', t:'+ 392·4'},{id:'W2d6', t:'− 784·6'},{id:'W2d6p', t:'+ 784·6'},{id:'tau4', t:'+ τ'},{id:'0', t:'= 0'}
      ], solve:['NB8','W1d2','Wvd4','W2d6']}
    },
    {t:"Módulo lunar en el llano de alunizaje (reposo)", body:"el MÓDULO LUNAR", scene:function(s){return '<svg viewBox="0 0 260 150" xmlns="http://www.w3.org/2000/svg"><line x1="20" y1="120" x2="240" y2="120" stroke="#8fa3bd" stroke-width="3"/><circle cx="60" cy="132" r="6" fill="none" stroke="#8fa3bd" stroke-width="1.5" opacity=".5"/><circle cx="200" cy="135" r="9" fill="none" stroke="#8fa3bd" stroke-width="1.5" opacity=".5"/><rect x="95" y="76" width="70" height="44" rx="5" fill="#cbd5e1" stroke="#475569" stroke-width="2"/><line x1="95" y1="108" x2="78" y2="120" stroke="#94a3b8" stroke-width="3"/><line x1="165" y1="108" x2="182" y2="120" stroke="#94a3b8" stroke-width="3"/><text x="130" y="102" fill="#1e293b" font-size="11" font-weight="700" text-anchor="middle">2500 kg</text><text x="130" y="30" fill="#8fa3bd" font-size="9" text-anchor="middle">Luna · g_L = 1,62 m/s²</text><circle cx="40" cy="30" r="1.5" fill="#f2f7ff"/><circle cx="220" cy="45" r="1.5" fill="#f2f7ff"/><circle cx="190" cy="18" r="1" fill="#f2f7ff"/></svg>';},
      prompt:"Un módulo lunar de 2500 kg está EN REPOSO sobre el llano lunar (motores apagados, sin atmósfera). Marca TODAS las fuerzas que actúan SOBRE el MÓDULO.",
      forces:[
        {k:'WL', tag:'Peso lunar W_L = m·g_L = 4050 N (vertical hacia abajo)', c:'#ef4444', on:true, why:'En la Luna la gravedad vale g_L = 1,62 m/s²: W_L = 2500 × 1,62 = 4050 N. El peso sigue siendo vertical (hacia el centro de la Luna), pero con la gravedad LOCAL.'},
        {k:'N', tag:'Normal del regolito N = 4050 N (hacia arriba)', c:'#34d399', on:true, why:'El suelo lunar empuja perpendicular a la superficie: en equilibrio vertical N = W_L = 4050 N.'},
        {k:'Wt', tag:'Peso "terrestre" W = mg = 24 500 N', c:'#c084fc', on:false, why:'Usar g = 9,8 m/s² en la Luna infla el peso ×6. El peso depende de la gravedad del astro: allí g_L = 1,62 m/s², no 9,8.'},
        {k:'Thr', tag:'Empuje de los motores (hacia arriba)', c:'#f97316', on:false, why:'El módulo está EN REPOSO con los motores APAGADOS: sin combustión no hay empuje. No inventes fuerzas de propulsión.'},
        {k:'Rl', tag:'Fuerza que el módulo ejerce sobre la Luna (hacia abajo)', c:'#94a3b8', on:false, why:'3ª ley: esa reacción actúa sobre la LUNA, no sobre el módulo. En el DCL del módulo solo van las fuerzas que los OTROS cuerpos ejercen sobre él.'}
      ],
      eq:{label:"ΣFy = 0 (equilibrio vertical lunar)", terms:[
        {id:'N', t:'+ N'},{id:'-N', t:'− N'},{id:'WL', t:'+ W_L'},{id:'-WL', t:'− W_L'},
        {id:'Wt', t:'+ W(g=9,8)'},{id:'0', t:'= 0'}
      ], solve:['N','-WL'], signMat:[['N','-WL'],['-WL','N']]}
    },
    {t:"Herramienta dentro de la cabina orbital (microgravedad) — TRAMPA DE ORO", body:"la HERRAMIENTA", scene:function(s){return '<svg viewBox="0 0 260 150" xmlns="http://www.w3.org/2000/svg"><rect x="45" y="25" width="170" height="100" rx="16" fill="#0f172a" stroke="#64748b" stroke-width="3"/><circle cx="185" cy="55" r="16" fill="none" stroke="#4fc3f7" stroke-width="2"/><path d="M 176 64 A 13 13 0 0 1 194 64" fill="#38bdf8" opacity=".7"/><rect x="95" y="65" width="26" height="12" rx="3" fill="#cbd5e1" stroke="#475569" stroke-width="1.5" transform="rotate(-12 108 71)"/><line x1="70" y1="71" x2="90" y2="71" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/><line x1="126" y1="69" x2="146" y2="69" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/><text x="108" y="95" fill="#94a3b8" font-size="8" text-anchor="middle">flota (reposo relativo)</text><text x="130" y="140" fill="#8fa3bd" font-size="9" text-anchor="middle">cabina en órbita ~400 km · banda "restraint" SUELTA</text></svg>';},
      prompt:"Una herramienta flota en reposo relativo dentro de la cabina de la estación (órbita ~400 km); la banda 'restraint' está SUELTA. En el MARCO DE LA CABINA, marca las fuerzas reales sobre la herramienta. ⚠️ Si ninguna fuerza actúa, verifica SIN marcar nada.",
      forces:[
        {k:'W', tag:'Peso mg hacia la Tierra (aún existe la gravedad)', c:'#ef4444', on:false, why:'A 400 km la gravedad vale ≈8,7 m/s²: NO es cero (la "gravedad cero" es un nombre engañoso). En el marco INERCIAL el peso existe y es justo lo que curva la órbita. Pero este DCL es en el marco de la CABINA: ahí cabina y herramienta caen juntas y el peso no aparece como fuerza que dibujar.'},
        {k:'N', tag:'Normal del piso de la cabina (hacia arriba)', c:'#34d399', on:false, why:'La herramienta NO toca el piso: flota. Sin superficie de contacto no hay normal, ni en la cabina ni en ningún marco.'},
        {k:'T', tag:'Tensión de la banda restraint (tirante)', c:'#fb923c', on:false, why:'La banda está SUELTA: una cuerda o banda solo tira si está estirada. Sin estiramiento, T = 0. No hay tensión que dibujar.'},
        {k:'Fc', tag:'Fuerza centrífuga que la "empuja" hacia el piso', c:'#c084fc', on:false, why:'La centrífuga es una fuerza FICTICIA (solo aparece en marcos rotantes). En caída libre orbital se cancela exactamente con el peso: por eso hay microgravedad real, no una fuerza que empuje.'},
        {k:'Z', tag:'Fuerza de "gravedad cero" que la sostiene', c:'#94a3b8', on:false, why:'No existe ninguna fuerza que la sostenga: simplemente NO hay fuerzas sobre ella dentro de la cabina. Flota porque todo cae junto, no porque algo la sujete.'}
      ]
    }
  ]
      };
/* ===== RENDER ===== */
var app = document.getElementById('apole-q-app');
var $=function(id){return document.getElementById(id);};
function cargar(){
  $('apole-q-stage-name').textContent = DCLQ.solved ? 'Verificación' : 'Identifica las fuerzas';
}
function nivelActual(){return DCLQ.levels[DCLQ.idx];}
function heart(){
  var h='';for(var i=0;i<3;i++){h+= (i<DCLQ.lives)?'♥':'<span style="opacity:.25">♥</span>';}return h;
}
function renderStage(){
  var lv=nivelActual();
  $('apole-q-lvl').textContent=DCLQ.idx+1;
  $('apole-q-lvltotal').textContent=DCLQ.levels.length;
  $('apole-q-score').textContent=DCLQ.score;
  $('apole-q-streak').textContent=DCLQ.streak;
  $('apole-q-lives').innerHTML=heart();
  $('apole-q-final').className='apole-q-final';
  $('apole-q-final').innerHTML='';

  var st=$('apole-q-stage'); st.innerHTML='';
  var scene=document.createElement('div'); scene.className='apole-q-scene';
  scene.innerHTML='<div style="color:#94a3b8;font-size:.78rem;margin-bottom:.3rem">Situación</div>'+lv.scene();
  var panel=document.createElement('div'); panel.className='apole-q-panel';
  var prompt=document.createElement('div'); prompt.className='apole-q-prompt';
  prompt.innerHTML='<b>'+lv.t+'</b><br>'+lv.prompt;
  panel.appendChild(prompt);

  var forces=document.createElement('div'); forces.className='apole-q-forces';
  DCLQ.picks={};
  lv.forces.forEach(function(f,i){
    DCLQ.picks[f.k]=false;
    var b=document.createElement('div'); b.className='apole-q-force';
    b.innerHTML='<span class="apole-q-fdot"></span><span style="width:10px;height:10px;border-radius:50%;background:'+f.c+';flex:0 0 auto"></span><span class="apole-q-ftag">'+f.tag+'</span>';
    b.onclick=function(){
      DCLQ.picks[f.k]=!DCLQ.picks[f.k];
      b.classList.toggle('on',DCLQ.picks[f.k]);
      b.classList.toggle('off',!DCLQ.picks[f.k]);
      b.querySelector('.apole-q-fdot').classList.toggle('on',DCLQ.picks[f.k]);
    };
    forces.appendChild(b);
  });
  panel.appendChild(forces);

  var btns=document.createElement('div'); btns.className='apole-q-btns';
  var ver=document.createElement('button'); ver.className='apole-q-btn green'; ver.textContent='✔ Verificar fuerzas';
  ver.onclick=function(){verificarFuerzas();};
  var reset=document.createElement('button'); reset.className='apole-q-btn dim'; reset.textContent='Reiniciar nivel';
  reset.onclick=function(){renderStage();};
  btns.appendChild(ver); btns.appendChild(reset);
  panel.appendChild(btns);

  var fb=document.createElement('div'); fb.className='apole-q-fb'; fb.id='apole-q-fb';
  panel.appendChild(fb);
  var eqzone=document.createElement('div'); eqzone.className='apole-q-eq'; eqzone.id='apole-q-eq';
  panel.appendChild(eqzone);

  st.appendChild(scene); st.appendChild(panel);
  cargar();
}

function verificarFuerzas(){
  var lv=nivelActual(), fb=$('apole-q-fb');
  var acierto=true, msgs=[], errs=0;
  lv.forces.forEach(function(f){
    var p=DCLQ.picks[f.k];
    if(p===f.on){ DCLQ.streak++; DCLQ.score+=10*(1+Math.floor(DCLQ.streak/3)); }
    else{
      acierto=false; errs++; DCLQ.streak=0;
      msgs.push('<li><b style="color:'+(f.on? '#f87171':'#4ade80')+'">'+(f.on?'FALTÓ: ':'SOBRA: ')+'</b>'+f.tag+' — '+f.why+'</li>');
    }
  });
  DCLQ.best=Math.max(DCLQ.best,DCLQ.streak);
  if(acierto){
    fb.className='apole-q-fb ok';
    fb.innerHTML='<b>✅ ¡DCL correcto!</b> Todas las fuerzas reales identificadas. (+'+ (10*3) +' pts base)';
    DCLQ.score+=30;
  }else{
    DCLQ.lives-=1;
    fb.className='apole-q-fb no';
    fb.innerHTML='<b>'+ (DCLQ.lives>0?'❌ Casi... mira estas pistas:':'❤️ ¡Sin vidas! Repasa y vuelve a intentar:')+'</b><ul>'+msgs.join('')+'</ul>';
    DCLQ.wrongs.push({t:lv.t, msgs:msgs});
  }
  $('apole-q-score').textContent=DCLQ.score;
  $('apole-q-streak').textContent=DCLQ.streak;
  $('apole-q-lives').innerHTML=heart();
  if(DCLQ.lives<=0){ mostrarFinal(false); return; }
  if(acierto){
    DCLQ.solved=true;
    cargar();
    if(lv.eq){ mostrarEq(); }
    else{ siguienteNivel(); }
  }
}

function mostrarEq(){
  var lv=nivelActual(), eq=$('apole-q-eq');
  eq.className='apole-q-eq show';
  eq.innerHTML='<b style="color:#4ade80">Fase 2 — Arma la ecuación de equilibrio</b><div style="color:#94a3b8;font-size:.85rem;margin:.2rem 0">Haz clic en los términos correctos (con su signo). Clic de nuevo para quitarlos.</div>';
  eq.innerHTML+='<div class="apole-q-eqrow"><span class="apole-q-eqlabel">'+lv.eq.label+'</span><div class="apole-q-eqline" id="apole-q-eqline"></div></div>';
  var chips=document.createElement('div'); chips.className='apole-q-chips';
  DCLQ.eqSel=[];
  lv.eq.terms.forEach(function(t){
    if(t.id==='0') return; // "= 0" se añade solo, no es seleccionable
    var c=document.createElement('button'); c.className='apole-q-chip'; c.textContent=t.t; c.dataset.id=t.id;
    c.onclick=function(){
      var i=DCLQ.eqSel.indexOf(t.id);
      if(i>=0){ DCLQ.eqSel.splice(i,1); c.classList.remove('sel'); }
      else { DCLQ.eqSel.push(t.id); c.classList.add('sel'); }
      rebuildEqLine(lv);
    };
    chips.appendChild(c);
  });
  eq.appendChild(chips);
  var b=document.createElement('div'); b.className='apole-q-btns';
  var vb=document.createElement('button'); vb.className='apole-q-btn green'; vb.textContent='✔ Verificar ecuación';
  vb.onclick=function(){ verificarEq(lv); };
  b.appendChild(vb);
  eq.appendChild(b);
}
function rebuildEqLine(lv){
  var line=$('apole-q-eqline'); if(!line) return;
  line.innerHTML='';
  DCLQ.eqSel.forEach(function(id){
    var term=lv.eq.terms.find(function(t){return t.id===id;});
    if(!term) return;
    var d=document.createElement('div'); d.className='apole-q-term'; d.textContent=term.t;
    d.onclick=function(){
      DCLQ.eqSel.splice(DCLQ.eqSel.indexOf(id),1);
      rebuildEqLine(lv);
      var chips=document.querySelectorAll('.apole-q-chip');
      chips.forEach(function(c){ if(c.dataset.id===id) c.classList.remove('sel'); });
    };
    line.appendChild(d);
  });
  var eq0=document.createElement('div'); eq0.className='apole-q-term'; eq0.textContent='= 0'; eq0.style.cursor='default'; eq0.style.borderColor='#64748b';
  line.appendChild(eq0);
}
function verificarEq(lv){
  var fb=$('apole-q-fb');
  // comparar multiconjunto (orden no importa; signo sí)
  var sel = DCLQ.eqSel.concat().sort();
  var sol = lv.eq.solve.concat().sort();
  var ok = sel.length===sol.length;
  if(ok){ for(var i=0;i<sel.length;i++){ if(sel[i]!==sol[i]){ok=false;break;} } }
  if(ok){
    fb.className='apole-q-fb ok';
    fb.innerHTML='<b>✅ Ecuación correcta!</b> '+lv.eq.label+' se cumple con esos términos. (+30 pts)';
    DCLQ.score+=30; $('apole-q-score').textContent=DCLQ.score;
    DCLQ.solved=true; cargar();
    setTimeout(siguienteNivel, 700);
  }else{
    DCLQ.lives-=1; DCLQ.streak=0;
    fb.className='apole-q-fb no';
    fb.innerHTML='<b>❌ La ecuación no está balanceada.</b> Revisa los signos: en equilibrio, lo que apunta a un lado se compensa con el lado opuesto (ΣF = 0). Pista: fuerzas en +x van con +, en −x con −; en y es igual.<ul><li>Si tienes dudas, vuelve al bloque "Razonamiento Previo" del problema equivalente en la guía.</li></ul>';
    $('apole-q-lives').innerHTML=heart();
    if(DCLQ.lives<=0){ mostrarFinal(false); }
  }
}
function siguienteNivel(){
  DCLQ.idx++;
  if(DCLQ.idx>=DCLQ.levels.length){ mostrarFinal(true); return; }
  DCLQ.solved=false;
  renderStage();
}
function mostrarFinal(completo){
  $('apole-q-stage').innerHTML='';
  var fin=$('apole-q-final'); fin.className='apole-q-final show';
  var grade, color;
  var pct=Math.min(100,Math.round(DCLQ.score/ (DCLQ.levels.length*70+60) *100));
  if(!completo){grade='REPASA'; color='#f87171';}
  else if(pct>=90){grade='S — Listo para la PEP1'; color='#4ade80';}
  else if(pct>=70){grade='A — Muy bien'; color='#4ade80';}
  else if(pct>=50){grade='B — Bien, repasa lo rojo'; color='#fbbf24';}
  else {grade='C — Repasa los DCL de la guía'; color='#fb923c';}
  var review='';
  if(DCLQ.wrongs.length){
    review='<div class="apole-q-review"><b style="color:#fbbf24">Errores que cometiste (los enemigos reales del examen):</b><ul>';
    DCLQ.wrongs.forEach(function(w){
      review+='<li><i>'+w.t+'</i><ul>'+w.msgs.join('')+'</ul></li>';
    });
    review+='</ul></div>';
  }
  fin.innerHTML='<div class="apole-q-grade" style="color:'+color+'">'+(completo?'🏆':'❤️')+'</div>'+
    '<div style="font-size:1.6rem;font-weight:800;color:'+color+'">'+grade+'</div>'+
    '<div style="color:#94a3b8;margin:.4rem 0">Puntos: <b style="color:#fbbf24">'+DCLQ.score+'</b> · Mejor racha: <b>'+DCLQ.best+'</b> 🔥</div>'+
    review+
    '<div class="apole-q-btns" style="justify-content:center"><button class="apole-q-btn" id="apole-q-replay">🔄 Jugar de nuevo</button></div>'+
    '<div style="color:#94a3b8;font-size:.8rem;margin-top:.6rem">Basado en: Clement (1983) conceptos alternativos en mecánica · Physics Classroom (reglas de DCL) · práctica de recuperación con feedback inmediato.</div>';
  fin.querySelector('#apole-q-replay').onclick=function(){ DCLQ.score=0;DCLQ.streak=0;DCLQ.best=0;DCLQ.lives=3;DCLQ.idx=0;DCLQ.solved=false;DCLQ.wrongs=[]; renderStage(); };
}

      renderStage();
      /* hook de QA/dev: salta a un nivel (1-based) sin jugar los anteriores */
      window.ApoloFuerzas.gotoQuestLevel = function (n) {
        var fin = $('apole-q-final');
        DCLQ.idx = Math.max(0, Math.min(DCLQ.levels.length - 1, n - 1));
        DCLQ.solved = false; DCLQ.picks = {}; DCLQ.lives = 3;
        if (fin) { fin.className = 'apole-q-final'; }
        renderStage();
      };
    })();

    /* ---- DCL BUILDER ---- */
    (function () {
      var FZA = {
        "P":  { icono:"⬇️", nombre:"Peso (mg)", color:"#ef4444" },
        "WL": { icono:"🌕", nombre:"Peso lunar (mg_L)", color:"#ef4444" },
        "N":  { icono:"⬆️", nombre:"Normal (N)", color:"#34d399" },
        "Np": { icono:"➡️", nombre:"Normal pared (Np)", color:"#34d399" },
        "Ns": { icono:"⬆️", nombre:"Normal suelo (Ns)", color:"#34d399" },
        "T":  { icono:"↗️", nombre:"Tensión (T)", color:"#f97316" },
        "T1": { icono:"↗️", nombre:"Tensión T₁", color:"#f97316" },
        "T2": { icono:"↘️", nombre:"Tensión T₂", color:"#f97316" },
        "f":  { icono:"⬅️", nombre:"Roce (f)", color:"#facc15" },
        "f2": { icono:"⬅️", nombre:"Roce (f₂)", color:"#facc15" },
        "F":  { icono:"↗️", nombre:"Fuerza aplicada (F)", color:"#f97316" },
        "R":  { icono:"↗️", nombre:"Reacción articulación (R)", color:"#38bdf8" }
      };
      var DB = {
        probs: [
 {
  "en": "📦 Caja 20 kg sobre piso, tirada con F=60 N a 30°. μₛ=0,45. ¿Qué fuerzas actúan SOBRE la caja?",
  "fuerzas": [
   [
    "P",
    "Peso W = mg (196 N) ↓"
   ],
   [
    "N",
    "Normal N = 166 N ↑"
   ],
   [
    "F",
    "Fuerza aplicada 60 N a 30° ↗"
   ],
   [
    "f",
    "Roce estático fₛ = 52 N ←"
   ]
  ],
  "correctas": [
   "P",
   "N",
   "F",
   "f"
  ],
  "dcl_desc": "W=196 N ↓ · N=166 N ↑ · F=60 N a 30° ↗ · fₛ=52 N ← (roce real, no máximo)",
  "src": "Clase 2 E.R.1 · Ayudantía 3",
  "escena": "<svg viewBox=\"0 0 200 90\" width=\"200\"><line x1=\"10\" y1=\"75\" x2=\"190\" y2=\"75\" stroke=\"#64748b\" stroke-width=\"4\"/><rect x=\"60\" y=\"40\" width=\"55\" height=\"35\" fill=\"#fde68a\" stroke=\"#a16207\" rx=\"4\"/><text x=\"87\" y=\"62\" fill=\"#78350f\" font-size=\"10\" text-anchor=\"middle\">caja 20 kg</text><line x1=\"115\" y1=\"50\" x2=\"150\" y2=\"28\" stroke=\"#f97316\" stroke-width=\"3\" marker-end=\"url(#apolebA1)\"/><defs><marker id=\"apolebA1\" markerWidth=\"7\" markerHeight=\"7\" refX=\"5\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 z\" fill=\"#f97316\"/></marker></defs><text x=\"152\" y=\"20\" fill=\"#f97316\" font-size=\"10\">F=60N</text><text x=\"142\" y=\"88\" fill=\"#94a3b8\" font-size=\"9\">30°</text><path d=\"M 120 72 A 40 40 0 0 0 131 62\" fill=\"none\" stroke=\"#94a3b8\" stroke-dasharray=\"2 2\"/></svg>"
 },
 {
  "en": "🧺 Saco de 325 N colgando de un nudo con 2 cuerdas (60° y 25° con la HORIZONTAL). Sobre el NUDO actúan:",
  "fuerzas": [
   [
    "T1",
    "Tensión T₁ (60°) ↗"
   ],
   [
    "T2",
    "Tensión T₂ (25°) ↘"
   ],
   [
    "P",
    "Peso del saco (325 N) ↓ (transmitido por la cuerda vertical)"
   ]
  ],
  "correctas": [
   "T1",
   "T2",
   "P"
  ],
  "dcl_desc": "Sobre el nudo: T₁=295,7 N (60°) · T₂=163,1 N (25°) · y la cuerda vertical transmite 325 N ↓ (ángulos medidos desde la horizontal — verificado con sympy)",
  "src": "Clase 2 anexo D (semáforo análogo)",
  "escena": "<svg viewBox=\"0 0 200 100\" width=\"200\"><rect x=\"80\" y=\"25\" width=\"40\" height=\"30\" fill=\"#fde68a\" stroke=\"#a16207\" rx=\"4\"/><text x=\"100\" y=\"45\" fill=\"#78350f\" font-size=\"9\" text-anchor=\"middle\">saco</text><line x1=\"100\" y1=\"55\" x2=\"100\" y2=\"80\" stroke=\"#ef4444\" stroke-width=\"3\" marker-end=\"url(#apolebA2)\"/><line x1=\"100\" y1=\"30\" x2=\"40\" y2=\"8\" stroke=\"#fb923c\" stroke-width=\"3\" marker-end=\"url(#apolebA2)\"/><line x1=\"100\" y1=\"30\" x2=\"165\" y2=\"10\" stroke=\"#fb923c\" stroke-width=\"3\" marker-end=\"url(#apolebA2)\"/><defs><marker id=\"apolebA2\" markerWidth=\"7\" markerHeight=\"7\" refX=\"5\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 z\" fill=\"#fb923c\"/></marker></defs><text x=\"30\" y=\"4\" fill=\"#fb923c\" font-size=\"9\">60°</text><text x=\"140\" y=\"4\" fill=\"#fb923c\" font-size=\"9\">25°</text><circle cx=\"100\" cy=\"30\" r=\"4\" fill=\"#0f172a\" stroke=\"#94a3b8\"/><text x=\"105\" y=\"88\" fill=\"#ef4444\" font-size=\"9\">325 N</text></svg>"
 },
 {
  "en": "🪨 Bloque 10 kg en plano inclinado 30° SIN roce, sostenido por una cuerda paralela al plano. Sobre el bloque:",
  "fuerzas": [
   [
    "P",
    "Peso W = mg (98 N) ↓"
   ],
   [
    "N",
    "Normal N = 84,9 N ⊥ plano ↗"
   ],
   [
    "T",
    "Tensión T = 49 N ∥ plano ↗"
   ]
  ],
  "correctas": [
   "P",
   "N",
   "T"
  ],
  "dcl_desc": "W=98 N ↓ · N=mg·cos30°=84,9 N ⊥ · T=mg·sen30°=49 N ∥ (tensión equilibra la componente)",
  "src": "Clase 2 (plano inclinado)",
  "escena": "<svg viewBox=\"0 0 200 100\" width=\"200\"><polygon points=\"15,85 185,30 185,85\" fill=\"#0f172a\" stroke=\"#64748b\" stroke-width=\"3\"/><rect x=\"75\" y=\"42\" width=\"55\" height=\"30\" fill=\"#fde68a\" stroke=\"#a16207\" rx=\"4\" transform=\"rotate(-17 102 57)\"/><text x=\"102\" y=\"60\" fill=\"#78350f\" font-size=\"9\" text-anchor=\"middle\" transform=\"rotate(-17 102 57)\">10 kg</text><line x1=\"130\" y1=\"50\" x2=\"175\" y2=\"38\" stroke=\"#f97316\" stroke-width=\"3\" marker-end=\"url(#apolebA3)\"/><defs><marker id=\"apolebA3\" markerWidth=\"7\" markerHeight=\"7\" refX=\"5\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 z\" fill=\"#f97316\"/></marker></defs><text x=\"160\" y=\"30\" fill=\"#f97316\" font-size=\"9\">T</text><text x=\"30\" y=\"96\" fill=\"#94a3b8\" font-size=\"9\">30°</text></svg>"
 },
 {
  "en": "🛠️ Viga uniforme 8 m, 200 N, articulada en A, cable a 53° en el extremo, persona 600 N a 2 m. Sobre la VIGA:",
  "fuerzas": [
   [
    "P",
    "Peso de la viga 200 N ↓ (CM)"
   ],
   [
    "F",
    "Peso de la persona 600 N ↓"
   ],
   [
    "T",
    "Tensión del cable T=313 N ↗"
   ],
   [
    "R",
    "Reacción de la articulación R (Rₓ+Rᵧ)"
   ]
  ],
  "correctas": [
   "P",
   "F",
   "T",
   "R"
  ],
  "dcl_desc": "W_viga=200 N ↓ · W_persona=600 N ↓ · T=313 N a 53° · R=(188, 550) N en la articulación",
  "src": "Clase 3 E.R.3",
  "escena": "<svg viewBox=\"0 0 220 80\" width=\"220\"><rect x=\"12\" y=\"6\" width=\"10\" height=\"75\" fill=\"#475569\"/><line x1=\"22\" y1=\"70\" x2=\"215\" y2=\"70\" stroke=\"#e2e8f0\" stroke-width=\"5\"/><line x1=\"215\" y1=\"70\" x2=\"170\" y2=\"18\" stroke=\"#fb923c\" stroke-width=\"3\" marker-end=\"url(#apolebA4)\"/><defs><marker id=\"apolebA4\" markerWidth=\"7\" markerHeight=\"7\" refX=\"5\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 z\" fill=\"#fb923c\"/></marker></defs><rect x=\"45\" y=\"45\" width=\"18\" height=\"25\" fill=\"#64748b\"/><circle cx=\"54\" cy=\"42\" r=\"7\" fill=\"#64748b\"/><text x=\"62\" y=\"38\" fill=\"#94a3b8\" font-size=\"9\">600N</text><text x=\"150\" y=\"12\" fill=\"#fb923c\" font-size=\"9\">53°</text><line x1=\"118\" y1=\"70\" x2=\"118\" y2=\"78\" stroke=\"#ef4444\" stroke-width=\"3\"/></svg>"
 },
 {
  "en": "🪜 Escalera 5 m, 150 N, apoyada en pared LISA (sin roce) a 60° con el suelo, μₛ suelo=0,40. Sobre la escalera:",
  "fuerzas": [
   [
    "P",
    "Peso W = 150 N ↓ (centro)"
   ],
   [
    "Np",
    "Normal de la pared N_p = 43,3 N →"
   ],
   [
    "Ns",
    "Normal del suelo N_s = 150 N ↑"
   ],
   [
    "f",
    "Roce del suelo f = 43,3 N ←"
   ]
  ],
  "correctas": [
   "P",
   "Np",
   "Ns",
   "f"
  ],
  "dcl_desc": "W=150 N ↓ · N_p=43,3 N → (pared lisa normal) · N_s=150 N ↑ · f=43,3 N ← (equilibra a N_p)",
  "src": "Clase 3 E.R.4",
  "escena": "<svg viewBox=\"0 0 200 100\" width=\"200\"><line x1=\"12\" y1=\"90\" x2=\"190\" y2=\"90\" stroke=\"#64748b\" stroke-width=\"4\"/><line x1=\"165\" y1=\"10\" x2=\"165\" y2=\"90\" stroke=\"#64748b\" stroke-width=\"4\"/><line x1=\"35\" y1=\"90\" x2=\"155\" y2=\"35\" stroke=\"#e2e8f0\" stroke-width=\"5\"/><text x=\"72\" y=\"60\" fill=\"#94a3b8\" font-size=\"9\">5m·150N</text><text x=\"118\" y=\"100\" fill=\"#94a3b8\" font-size=\"9\">60°</text></svg>"
 },
 {
  "en": "🧱 Bloques m₁=6 kg y m₂=4 kg en contacto, empujados con F. μₛ=0,30. Sobre el bloque m₂:",
  "fuerzas": [
   [
    "P",
    "Peso W₂ = 39,2 N ↓"
   ],
   [
    "N",
    "Normal N₂ = 39,2 N ↑"
   ],
   [
    "F",
    "Fuerza de contacto R = 11,8 N →"
   ],
   [
    "f",
    "Roce f₂ = 11,8 N ←"
   ]
  ],
  "correctas": [
   "P",
   "N",
   "F",
   "f"
  ],
  "dcl_desc": "W₂=39,2 N ↓ · N₂=39,2 N ↑ · R=11,8 N → (m₁ empuja a m₂) · f₂=11,8 N ← (se opone al movimiento)",
  "src": "Ayudantía 4, 12:11–32:00",
  "escena": "<svg viewBox=\"0 0 220 80\" width=\"220\"><line x1=\"10\" y1=\"70\" x2=\"210\" y2=\"70\" stroke=\"#64748b\" stroke-width=\"4\"/><rect x=\"60\" y=\"52\" width=\"30\" height=\"18\" fill=\"#fde68a\" stroke=\"#a16207\" rx=\"3\"/><text x=\"75\" y=\"65\" fill=\"#78350f\" font-size=\"8\" text-anchor=\"middle\">m₁</text><rect x=\"92\" y=\"52\" width=\"25\" height=\"18\" fill=\"#fde68a\" stroke=\"#a16207\" rx=\"3\"/><text x=\"104\" y=\"65\" fill=\"#78350f\" font-size=\"8\" text-anchor=\"middle\">m₂</text><line x1=\"40\" y1=\"70\" x2=\"58\" y2=\"70\" stroke=\"#38bdf8\" stroke-width=\"3\" marker-end=\"url(#apolebA6)\"/><defs><marker id=\"apolebA6\" markerWidth=\"7\" markerHeight=\"7\" refX=\"5\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 z\" fill=\"#38bdf8\"/></marker></defs><text x=\"20\" y=\"64\" fill=\"#38bdf8\" font-size=\"9\">F</text></svg>"
 },
 {
  "en": "🌕 Módulo lunar de 2500 kg en REPOSO sobre el llano lunar (g_L = 1,62 m/s², motores apagados). Sobre el MÓDULO:",
  "fuerzas": [
   [
    "WL",
    "Peso lunar W_L = m·g_L = 4050 N ↓"
   ],
   [
    "N",
    "Normal del regolito N = 4050 N ↑"
   ]
  ],
  "correctas": [
   "WL",
   "N"
  ],
  "dcl_desc": "W_L = 2500·1,62 = 4050 N ↓ · N = 4050 N ↑ (¡en la Luna NO se usa g=9,8! Peso con gravedad LOCAL)",
  "src": "Escenario Apolo (física verificada con sympy)",
  "escena": "<svg viewBox=\"0 0 200 90\" width=\"200\"><line x1=\"10\" y1=\"75\" x2=\"190\" y2=\"75\" stroke=\"#8fa3bd\" stroke-width=\"4\"/><circle cx=\"40\" cy=\"82\" r=\"5\" fill=\"none\" stroke=\"#8fa3bd\" stroke-width=\"1.5\" opacity=\".5\"/><rect x=\"75\" y=\"45\" width=\"50\" height=\"30\" fill=\"#cbd5e1\" stroke=\"#475569\" rx=\"4\"/><line x1=\"75\" y1=\"68\" x2=\"62\" y2=\"75\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><line x1=\"125\" y1=\"68\" x2=\"138\" y2=\"75\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><text x=\"100\" y=\"64\" fill=\"#1e293b\" font-size=\"9\" text-anchor=\"middle\">2500 kg</text><text x=\"160\" y=\"20\" fill=\"#8fa3bd\" font-size=\"9\">g_L=1,62</text></svg>"
 },
 {
  "en": "🛰️ Una herramienta flota en reposo relativo DENTRO de la cabina orbital (banda 'restraint' SUELTA). En el marco de la cabina, sobre la herramienta:",
  "fuerzas": [
   [
    "P",
    "Peso mg hacia la Tierra ↓ (¿hay peso en la cabina?)"
   ],
   [
    "N",
    "Normal del piso de la cabina ↑"
   ],
   [
    "T",
    "Tensión de la banda restraint ↗"
   ],
   [
    "F",
    "Fuerza centrífuga → el piso"
   ]
  ],
  "correctas": [],
  "dcl_desc": "DCL VACÍO: microgravedad. Cabina y herramienta están en caída libre orbital: N=0 (sin contacto), T=0 (banda suelta), y el peso NO se dibuja en el marco de la cabina. Ojo: la gravedad NO es cero (≈8,7 m/s² a 400 km) — es justo la causa de la órbita.",
  "src": "Escenario Apolo — trampa de oro (física verificada con sympy)",
  "escena": "<svg viewBox=\"0 0 200 100\" width=\"200\"><rect x=\"30\" y=\"15\" width=\"140\" height=\"70\" rx=\"12\" fill=\"#0f172a\" stroke=\"#64748b\" stroke-width=\"3\"/><circle cx=\"140\" cy=\"40\" r=\"12\" fill=\"none\" stroke=\"#4fc3f7\" stroke-width=\"2\"/><path d=\"M 133 47 A 10 10 0 0 1 147 47\" fill=\"#38bdf8\" opacity=\".7\"/><rect x=\"75\" y=\"45\" width=\"22\" height=\"10\" rx=\"3\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"1.5\" transform=\"rotate(-10 86 50)\"/><line x1=\"55\" y1=\"50\" x2=\"72\" y2=\"50\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"3 3\"/><text x=\"86\" y=\"72\" fill=\"#94a3b8\" font-size=\"8\" text-anchor=\"middle\">flota · banda suelta</text></svg>"
 }
],
        idx: 0, puntos: 0, racha: 0,
        sel: [],  // ids de fuerzas seleccionadas
        dirSel: null, // tipo de fuerza a añadir
        start: function(){
          this.idx = 0; this.puntos = 0; this.racha = 0;
          this.render();
        },
        renderProblema: function(){
          var p = this.probs[this.idx];
          document.getElementById('apole-b-prob').textContent = 'Problema ' + (this.idx+1) + '/' + this.probs.length;
          document.getElementById('apole-b-score').textContent = '⭐ ' + this.puntos + '/' + this.probs.length;
          document.getElementById('apole-b-racha').innerHTML = this.racha >= 3 ? '🔥 Racha ' + this.racha : '';
          document.getElementById('apole-b-en').innerHTML = "<span style='color:#fde68a; font-weight:700;'>🧠 " + this.probs[this.idx].src + "</span><br>" + p.en + "<br><br><div style='text-align:center; background:#0b1329; border-radius:8px; padding:6px; margin-top:8px;'>" + p.escena + "</div>";
          this.sel = []; this.dirSel = null;
          this.pintarPaleta();
          this.pintarSel();
          this.pintarCanvas();
          document.getElementById('apole-b-fb').innerHTML = '';
          document.getElementById('apole-b-dirsel').textContent = '— elige un tipo de fuerza primero —';
        },
        pintarPaleta: function(){
          var p = this.probs[this.idx];
          var pal = document.getElementById('apole-b-paleta');
          pal.innerHTML = '';
          var self = this;
          // paleta: solo los tipos de fuerza disponibles en este problema (opciones)
          var tipos = [];
          for (var i=0;i<p.fuerzas.length;i++){
            if (tipos.indexOf(p.fuerzas[i][0]) === -1) tipos.push(p.fuerzas[i][0]);
          }
          // más distractor: un tipo falso por problema
          var falsos = [["P","Peso (mg)","⬇️"],["N","Normal (N)","⬆️"],["f","Roce (f)","⬅️"],["T","Tensión (T)","↗️"],["Np","Normal pared","➡️"]];
          for (var ti=0; ti<falsos.length; ti++){
            if (tipos.indexOf(falsos[ti][0]) === -1) { tipos.push(falsos[ti][0]); break; }
          }
          for (var t=0;t<tipos.length;t++){
            var id = tipos[t];
            if (id === 'P' || id === 'N' || id === 'Np' || id === 'Ns' || id === 'T' || id === 'T1' || id === 'T2' || id === 'f' || id === 'f2' || id === 'F' || id === 'R' || id === 'WL') {
              var info = FZA[id];
              var b = document.createElement('button');
              b.style.cssText = 'padding:9px 14px; border-radius:9px; border:1.5px solid ' + info.color + '; background:#0f1731; color:#e2e8f0; cursor:pointer; font-size:.9em;';
              b.innerHTML = info.icono + ' ' + info.nombre;
              (function(bb, t){
                bb.addEventListener('click', function(){
                  self.dirSel = t;
                  var todos = document.querySelectorAll('#apole-b-paleta button');
                  for (var ti=0;ti<todos.length;ti++){ todos[ti].style.background = '#0f1731'; todos[ti].style.color = '#e2e8f0'; todos[ti].style.borderWidth = '1.5px'; }
                  bb.style.background = info.color; bb.style.color = '#0f1420'; bb.style.borderWidth = '3px';
                  document.getElementById('apole-b-dirsel').textContent = info.icono + ' ' + info.nombre + ' — clic en el canvas para colocar la flecha';
                });
              })(b, id);
              pal.appendChild(b);
            }
          }
        },
        pintarSel: function(){
          var sel = document.getElementById('apole-b-sel');
          sel.innerHTML = '';
          var self = this;
          if (this.sel.length === 0) {
            sel.innerHTML = "<span style='color:#64748b;'>Ninguna fuerza añadida todavía.</span>";
            return;
          }
          for (var i=0;i<this.sel.length;i++){
            var info = FZA[this.sel[i]];
            var chip = document.createElement('span');
            chip.style.cssText = 'display:inline-block; margin:3px; padding:4px 10px; border-radius:14px; border:1.5px solid ' + info.color + '; color:#e2e8f0; font-size:.85em; cursor:pointer;';
            chip.innerHTML = info.icono + ' ' + info.nombre + ' ✕';
            (function(cc, idx){
              cc.addEventListener('click', function(){ self.sel.splice(idx,1); self.pintarSel(); self.pintarCanvas(); });
            })(chip, i);
            sel.appendChild(chip);
          }
        },
        pintarCanvas: function(){
          var cv = document.getElementById('apole-b-canvas');
          var self = this;
          cv.onclick = function(ev){
            if (!self.dirSel) { document.getElementById('apole-b-dirsel').textContent = '⚠️ Primero elige un tipo de fuerza en la paleta'; return; }
            self.sel.push(self.dirSel);
            self.pintarSel(); self.pintarCanvas();
          };
          cv.innerHTML = '<div style="position:absolute; top:46%; width:100%; text-align:center; color:#334155; font-size:2em;">⬜</div>';
          var self = this;
          var pos = {P:[48,72],WL:[48,72],N:[32,20],Np:[85,40],Ns:[55,15],T:[82,18],T1:[82,18],T2:[82,30],f:[15,62],f2:[15,62],F:[85,40],R:[70,20]};
          for (var i=0;i<this.sel.length;i++){
            var id = this.sel[i];
            var info = FZA[id];
            if (!info || !pos[id]) continue;
            var x = pos[id][0], y = pos[id][1];
            var fl = document.createElement('div');
            fl.style.cssText = 'position:absolute; left:' + x + '%; top:' + y + '%; color:' + info.color + '; font-size:1.5em; transform:translate(-50%,-50%);';
            fl.innerHTML = info.icono;
            cv.appendChild(fl);
            var lab = document.createElement('div');
            lab.style.cssText = 'position:absolute; left:' + x + '%; top:' + (y+6) + '%; color:' + info.color + '; font-size:.72em; transform:translateX(-50%);';
            lab.textContent = info.nombre.split('(')[0].trim();
            cv.appendChild(lab);
          }
        },
        verificar: function(){
          var p = this.probs[this.idx];
          var fb = document.getElementById('apole-b-fb');
          var hist = document.getElementById('apole-b-hist');
          // comparar sets
          var okSet = p.correctas.slice().sort().join(',');
          var miSet = this.sel.slice().sort().join(',');
          var correcto = (okSet === miSet);
          if (correcto) {
            this.puntos++; this.racha++;
            fb.innerHTML = "<span style='color:#34d399;'>✅ ¡DCL correcto! Coincide con las fuerzas del profe.</span>";
          } else {
            this.racha = 0;
            // faltantes y sobrantes
            var faltan = p.correctas.filter(function(x){ return DB.sel.indexOf(x) === -1; });
            var sobran = this.sel.filter(function(x){ return p.correctas.indexOf(x) === -1; });
            var msg = "<span style='color:#f87171;'>❌ Tu DCL no coincide.</span>";
            if (faltan.length) msg += "<br><span style='color:#fca5a5;'>Faltan: " + faltan.map(function(x){return FZA[x].nombre;}).join(', ') + "</span>";
            if (sobran.length) msg += "<br><span style='color:#fca5a5;'>Sobran: " + sobran.map(function(x){return FZA[x].nombre;}).join(', ') + "</span>";
            fb.innerHTML = msg;
          }
          // historial
          var entrada = document.createElement('div');
          entrada.style.cssText = 'margin:8px 0; padding:8px 12px; background:#0f1731; border-left:4px solid ' + (correcto?'#34d399':'#f87171') + '; border-radius:6px; font-size:.95em;';
          entrada.innerHTML = "<strong style='color:" + (correcto?'#34d399':'#f87171') + ";'>Problema " + (this.idx+1) + " (" + p.src + ")</strong><br><span style='color:#a5f3fc;'>🧮 DCL real del profe: " + p.dcl_desc + "</span>";
          hist.appendChild(entrada);
          hist.style.display = 'block';
          // siguiente
          var btnSiguiente = document.getElementById('apole-b-verif'); btnSiguiente.dataset.mode = 'avanzar';
        },
        clickVerif: function(){
          var btn = document.getElementById('apole-b-verif');
          if (btn.dataset.mode === 'avanzar') {
            this.idx++;
            if (this.idx >= this.probs.length) { this.pantallaFinal(); return; }
            this.renderProblema();
            btn.dataset.mode = '';
            btn.disabled = false; btn.style.opacity = 1;
            btn.textContent = '✅ Verificar DCL';
          } else {
            this.verificar();
          }
        },
        pantallaFinal: function(){
          var p = this.probs.length;
          var fb = document.getElementById('apole-b-fb');
          var cv = document.getElementById('apole-b-canvas');
          var msg = this.puntos === p ? "¡PERFECTO " + p + "/" + p + "! Construyes DCL como un ingeniero. 🏆" :
                    this.puntos >= 4 ? "¡Excelente! " + this.puntos + "/" + p + " — domina las fuerzas. 🎉" :
                    this.puntos >= 2 ? "Bien — repasa qué fuerzas actúan sobre cada cuerpo." : "Revisa las lecciones de DCL y reintenta.";
          fb.innerHTML = "<span style='color:#6ee7b7; font-size:1.1em;'>🏁 ¡Entrenamiento DCL terminado! Estrellas: " + this.puntos + "/" + p + "</span><br><span style='color:#e2e8f0;'>" + msg + "</span><br><br>" +
            "<button class='rp-btn' style='background:#34d399; color:#0f1420;' onclick='window.apoleBuilder.start()'>🔄 Reintentar</button>";
          cv.innerHTML = '';
        },
        render: function(){ this.renderProblema();

        }
      };
      document.getElementById('apole-b-verif').addEventListener('click', function(){ DB.clickVerif(); });
      DB.start();
      window.apoleBuilder = DB;
    })();

    window.ApoloFuerzas.mounted = true;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inject);
  else inject();
})();
