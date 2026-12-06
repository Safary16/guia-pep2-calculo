/* ==================================================================
   MODO ESCUELA 🎓 (v12, 06-12) — la guía ahora ENSEÑA, no solo evalúa.
   - Lecciones por KC (datos en window.ESCUELA, verificados con sympy por tools/escuela_build.py)
   - «Practicar este KC»: turno filtrado a ese KC con el motor existente (mismo patrón que v11Refuerzo)
   - «¿Por qué?» en el feedback de error: mini-clase del método aplicado a ESE ítem
   Aditivo: no modifica BKT, cajas, simulacro, paseo, arcade ni jefe; solo envuelve
   v2FeedbackError / v2Confirmar / v2Fin (patrón de wrappers ya usado en v6/v11).
   ================================================================== */
const ESC_K='pep2_escuela_v1';
let ESC_ST={leida:{},practicada:{}};
try{const s=JSON.parse(localStorage.getItem(ESC_K));if(s&&typeof s==='object'){ESC_ST.leida=s.leida||{};ESC_ST.practicada=s.practicada||{}}}catch(e){}
function escSave(){try{localStorage.setItem(ESC_K,JSON.stringify(ESC_ST))}catch(e){}}
function escLec(kc){return ((window.ESCUELA&&ESCUELA.lecciones)||[]).find(l=>l.kc===kc)||null}
function escLecs(){return (window.ESCUELA&&ESCUELA.lecciones)||[]}
let ESC_ACTUAL=null;
const ESC_PRIORIDAD=['K17','K19','K20','K01','K04','K07','K08','K09','K10','K12','K13','K16','K18','K02','K03','K05','K06','K11','K14','K15'];
function escEsc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function escDom(kc){try{return (typeof pDom==='function')?pDom(kc):0}catch(e){return 0}}
function escPill(kc){return (typeof pillKC==='function')?pillKC(kc):'<span class="pill p1">'+kc+'</span>'}
function escErrNom(m){const E=(typeof ERRORES==='object'&&ERRORES&&ERRORES[m])||(window.ERRORESV2&&ERRORESV2[m]);return E?E.nombre:''}

/* ---------- índice ---------- */
function escRenderIndice(){
  const box=document.getElementById('escIndice');if(!box)return;
  const L=escLecs();
  const nL=L.filter(l=>ESC_ST.leida[l.kc]).length,nP=L.filter(l=>ESC_ST.practicada[l.kc]).length;
  const prog=document.getElementById('escProg');
  if(prog)prog.innerHTML='<b>'+nL+'</b>/'+L.length+' leídas · <b>'+nP+'</b>/'+L.length+' practicadas'+
    '<div class="esc-bar"><i style="width:'+Math.round(100*(nL+nP)/(2*Math.max(1,L.length)))+'%"></i></div>';
  const sig=ESC_PRIORIDAD.map(escLec).find(l=>l&&!ESC_ST.leida[l.kc]);
  const ruta=document.getElementById('escRuta');
  if(ruta)ruta.innerHTML=sig?'👉 <b>Siguiente lección sugerida:</b> '+iconKC(sig.kc)+' '+sig.titulo+' <button class="btn" style="margin-left:6px;padding:6px 12px" onclick="escAbrir(\''+sig.kc+'\')">Abrir →</button>'
    :'✅ Leíste todas las lecciones. Ahora: <b>Practicar</b> las que tengan menos dominio, o el <b>👑 Jefe Final</b>.';
  const temas=(window.ESCUELA&&ESCUELA.temas)||{};
  box.innerHTML=Object.keys(temas).sort().map(t=>{
    const [ic,nom]=temas[t];
    const ls=L.filter(l=>String(l.tema)===t);
    return '<div class="card esc-tema" style="border-left:4px solid var(--t'+t+')"><h2>'+ic+' Tema '+t+' · '+nom+'</h2><div class="esc-grid">'+
      ls.map(l=>{
        const d=Math.round(100*escDom(l.kc));
        return '<button class="esc-card'+(l.pep?' pep':'')+'" data-kc="'+l.kc+'" onclick="escAbrir(\''+l.kc+'\')">'+
          '<span class="esc-ci">'+iconKC(l.kc)+'</span>'+
          '<b>'+l.titulo+'</b>'+
          '<span class="small mut">'+l.resumen+'</span>'+
          '<span class="esc-badges">'+(l.pep?'<span class="esc-b pep">⭐ pauta PEP</span>':'')+
            '<span class="esc-b">'+l.ejemplos.length+' ejemplos</span>'+
            (ESC_ST.leida[l.kc]?'<span class="esc-b ok">✓ leída</span>':'')+
            (ESC_ST.practicada[l.kc]?'<span class="esc-b ok">🎯 practicada</span>':'')+
          '</span>'+
          '<span class="esc-dom" title="dominio estimado por el motor (BKT)"><i style="width:'+d+'%"></i></span><span class="small mut">dominio '+d+'%</span>'+
        '</button>';
      }).join('')+'</div></div>';
  }).join('');
}

/* ---------- lección ---------- */
function escPaso(p,i){
  return '<li class="esc-paso" data-i="'+i+'"><div class="esc-r"><span class="esc-n">'+(i+1)+'</span>'+p.r+'</div>'+
    '<div class="f esc-m">'+p.m+'</div>'+(p.w?'<div class="esc-w">💬 '+p.w+'</div>':'')+'</li>';
}
function escEjemplo(e,j,kc){
  return '<details class="esc-ej" data-ej="'+j+'"'+(j===0?' open':'')+'><summary>'+(e.pauta?'⭐ ':'')+'Ejemplo '+(j+1)+' · '+e.tit+'</summary><div class="inner">'+
    '<div class="esc-enun">'+e.enun+'</div>'+
    '<div class="esc-tutbar"><button class="btn sec esc-tutbtn" type="button" onclick="escTutorial(this)">🙈 Tapar pasos y revelar de a uno</button></div>'+
    '<ol class="esc-pasos">'+e.pasos.map(escPaso).join('')+'</ol>'+
    '<div class="esc-res">✅ <b>Resultado:</b> '+e.res+(e.ok?' <span class="esc-sympy" title="Comprobado con sympy (diff/integrate) antes de publicar">✔ verificado sympy</span>':'')+'</div>'+
  '</div></details>';
}
function escHtmlLeccion(l,enModal){
  const temas=(window.ESCUELA&&ESCUELA.temas)||{};const tm=temas[l.tema]||['',''];
  const idx=escLecs().indexOf(l),sig=escLecs()[idx+1];
  const errs=(l.errores||[]).map(([m,t])=>'<li>'+(m?'<span class="esc-m-code">'+m+'</span> <b>'+escEsc(escErrNom(m))+'</b> — ':'')+t+'</li>').join('');
  return '<div class="esc-lec" data-kc="'+l.kc+'">'+
    (enModal?'':'<button class="btn sec esc-back" onclick="escIndice()">← Índice de lecciones</button>')+
    '<div class="esc-head"><div>'+escPill(l.kc)+' <span class="small mut">Tema '+l.tema+' · '+tm[0]+' '+tm[1]+'</span>'+(l.pep?' <span class="esc-b pep">⭐ pauta PEP</span>':'')+'</div>'+
    '<h2>'+iconKC(l.kc)+' '+l.titulo+'</h2><div class="esc-resumen">'+l.resumen+'</div></div>'+
    '<div class="card"><h3>💡 La intuición</h3><p>'+l.intuicion+'</p><h3>🧠 La lógica</h3><p>'+l.logica+'</p></div>'+
    '<div class="card"><h3>📐 La regla</h3>'+l.regla.map(r=>'<div class="f esc-regla">'+r+'</div>').join('')+
      (l.tabla?'<h3>📋 Tabla que necesitas (derivada de afuera)</h3><div class="esc-tabla">'+l.tabla.map(r=>'<div class="f">'+r+'</div>').join('')+'</div>':'')+
    '</div>'+
    '<div class="card"><h3>🧭 El método, paso a paso</h3><ol class="pasos">'+l.receta.map(r=>'<li>'+String(r).replace(/^\d+\s*·\s*/,'')+'</li>').join('')+'</ol>'+(l.nota?'<p class="small esc-nota">📌 '+l.nota+'</p>':'')+'</div>'+
    '<div class="card"><h3>🧪 Ejemplos resueltos ('+l.ejemplos.length+')</h3><p class="small mut">Léelos como tutorial: cada paso dice <b>qué regla</b> se aplica, el <b>resultado intermedio</b> y <b>por qué</b>. Para estudiar activo: «Tapar pasos» y trata de adivinar el siguiente antes de revelarlo.</p>'+
      l.ejemplos.map((e,j)=>escEjemplo(e,j,l.kc)).join('')+'</div>'+
    (errs?'<div class="card esc-errs"><h3>⚠️ Errores comunes</h3><ul>'+errs+'</ul></div>':'')+
    '<div class="card esc-cta">'+
      (enModal?'<p class="small mut">Estás en medio de un turno: cierra esta lección para seguir donde ibas.</p><button class="btn" onclick="escCerrarModal()">← Volver al turno</button>'
       :'<button class="btn warn" id="escPract" onclick="escPracticar(\''+l.kc+'\')">🎯 Practicar este KC <span class="small">('+escNPract(l.kc)+' ítems del pool)</span></button> '+
        '<button class="btn sec" id="escLeida" onclick="escMarcarLeida(\''+l.kc+'\')">'+(ESC_ST.leida[l.kc]?'✓ Leída':'✓ Marcar como leída')+'</button> '+
        (sig?'<button class="btn sec" onclick="escAbrir(\''+sig.kc+'\')">Siguiente: '+iconKC(sig.kc)+' '+nomKC(sig.kc)+' →</button>':'')+
        '<p class="small mut" style="margin-top:8px">«Practicar» arma un turno corto (hasta 6 contenedores) solo con ítems de esta habilidad, con el motor de siempre: cuenta para tu dominio y tus cajas.</p>')+
    '</div></div>';
}
function escAbrir(kc){
  const l=escLec(kc);if(!l)return;
  if(typeof go==='function')go('escuela');
  ESC_ACTUAL=kc;
  const ix=document.getElementById('escIndiceWrap'),lv=document.getElementById('escLeccion');
  if(ix)ix.hidden=true;
  if(lv){lv.hidden=false;lv.innerHTML=escHtmlLeccion(l,false)}
  try{history.replaceState(null,'','#escuela/'+kc)}catch(e){}
  window.scrollTo({top:0});
}
function escIndice(){
  ESC_ACTUAL=null;
  const ix=document.getElementById('escIndiceWrap'),lv=document.getElementById('escLeccion');
  if(lv){lv.hidden=true;lv.innerHTML=''}
  if(ix)ix.hidden=false;
  escRenderIndice();
  try{history.replaceState(null,'','#escuela')}catch(e){}
  window.scrollTo({top:0});
}
function escMarcarLeida(kc){
  ESC_ST.leida[kc]=Date.now();escSave();
  const b=document.getElementById('escLeida');if(b)b.textContent='✓ Leída';
}
/* tutorial: tapar pasos y revelar de a uno */
function escTutorial(btn){
  const ej=btn.closest('.esc-ej');if(!ej)return;
  const pasos=[...ej.querySelectorAll('.esc-paso')],res=ej.querySelector('.esc-res');
  if(!ej.classList.contains('tut')){
    ej.classList.add('tut');ej.dataset.rev='1';
    pasos.forEach((p,i)=>p.classList.toggle('oculto',i>=1));if(res)res.classList.add('oculto');
    btn.textContent='▶ Revelar paso 2 de '+pasos.length;
    return;
  }
  let r=+ej.dataset.rev||1;
  if(r<pasos.length){pasos[r].classList.remove('oculto');r++;ej.dataset.rev=String(r);
    btn.textContent=r<pasos.length?'▶ Revelar paso '+(r+1)+' de '+pasos.length:'▶ Revelar el resultado';return}
  if(res&&res.classList.contains('oculto')){res.classList.remove('oculto');btn.textContent='↺ Volver a ver todo de una';return}
  ej.classList.remove('tut');pasos.forEach(p=>p.classList.remove('oculto'));btn.textContent='🙈 Tapar pasos y revelar de a uno';
}

/* ---------- práctica filtrada por KC (engancha con el motor: planSesion → empezarSesion) ---------- */
function escCandidatos(kc){
  const listo=p=>!p.fuera_pep&&!(p.sol_erronea&&p.sol_erronea.length);
  const P=(Array.isArray(POOL)?POOL:[]);
  return {prim:P.filter(p=>(p.kcs||[])[0]===kc&&listo(p)),sec:P.filter(p=>(p.kcs||[]).includes(kc)&&(p.kcs||[])[0]!==kc&&listo(p))};
}
function escNPract(kc){const c=escCandidatos(kc);return c.prim.length+c.sec.length}
function escPlan(kc,n){
  n=n||6;const c=escCandidatos(kc),usados=new Set();
  const pick=(typeof v11Pick==='function')?v11Pick:((arr,k)=>arr.filter(p=>!usados.has(p.id)).slice(0,k).map(p=>(usados.add(p.id),p)));
  let out=pick(c.prim,n,usados);
  if(out.length<n)out=out.concat(pick(c.sec,n-out.length,usados));
  let taller=false;
  return out.map(it=>{
    const o={...it,origen:'escuela',_esc:kc,_andChk:true};   /* _andChk: el taller lo decide la Escuela (1 al inicio), el motor no inserta extras */
    if(!taller&&typeof ANDAMIO_KCS!=='undefined'&&ANDAMIO_KCS.includes(kc)&&typeof pasosPropios==='function'&&pasosPropios(it)&&
       typeof completable==='function'&&completable(it)&&it.fuente!=='profe-real'&&!(typeof v2EsDecision==='function'&&v2EsDecision(it))){o._andamio='A';taller=true}
    return o;
  });
}
function escPracticar(kc){
  if(!Array.isArray(POOL)||!POOL.length||typeof empezarSesion!=='function')return;
  const plan=escPlan(kc);
  if(!plan.length){alert('Todavía no hay ítems de esta habilidad en el pool.');return}
  ESC_ST.leida[kc]=ESC_ST.leida[kc]||Date.now();escSave();
  const orig=planSesion;
  try{planSesion=function(){return plan};empezarSesion()}
  finally{planSesion=orig}
  if(typeof SES==='object'&&SES)SES.escKC=kc;
  try{history.replaceState(null,'','#')}catch(e){}
}
if(typeof ORIGEN_VOZ==='object')ORIGEN_VOZ.escuela={t:'🎓 Práctica de la Escuela',l:'lo que acabas de leer, ahora con tus manos'};

/* ---------- ENSEÑAR AL FALLAR: «¿Por qué?» = mini-clase del método aplicado a ESTE ítem ---------- */
const ESC_FB={};
function escBloquePorQue(it,errId){
  if(!it||!it.id)return '';
  const kc=(it.kcs||[])[0];const l=escLec(kc);if(!l)return '';
  ESC_FB[it.id]={it,errId};
  return '<div class="esc-pq"><button class="btn esc-pqbtn" type="button" onclick="escPorQue(this,\''+String(it.id).replace(/'/g,"\\'")+'\')">🎓 ¿Por qué? — la mini-clase de este problema</button><div class="esc-pqbody" hidden></div></div>';
}
function escPorQue(btn,id){
  const rec=ESC_FB[id];if(!rec)return;
  const body=btn.parentNode.querySelector('.esc-pqbody');
  if(!body.hidden){body.hidden=true;btn.textContent='🎓 ¿Por qué? — la mini-clase de este problema';return}
  if(!body.innerHTML)body.innerHTML=escHtmlPorQue(rec.it,rec.errId);
  body.hidden=false;btn.textContent='▲ Cerrar la mini-clase';
}
function escHtmlPorQue(it,errId){
  const fm=t=>(typeof fmtMath==='function'?fmtMath(t):escEsc(t));
  const kc=(it.kcs||[])[0],l=escLec(kc);
  const P=(Array.isArray(POOL)?POOL:[]);
  const base=(it.fuente==='gemelo'&&!it.pasos_propios)?(P.find(b=>b.id===it.gemelo_de)||null):null;
  const pasos=(it.pasos&&it.pasos.length&&!base)?it.pasos:null;
  const resp=(typeof fmtValorIt==='function')?fmtValorIt(it):(it.valor_txt||it.valor||'');
  let h='<div class="esc-pqcard">';
  h+='<div class="esc-pqsec"><b>① Qué tipo de problema es:</b> '+escPill(kc)+((it.kcs||[]).slice(1).map(k=>' '+escPill(k)).join(''))+
     '<p>'+l.porque+'</p>'+l.regla.map(r=>'<div class="f esc-regla">'+r+'</div>').join('')+'</div>';
  if(pasos){
    let prevKc=null;
    h+='<div class="esc-pqsec"><b>② El método aplicado a ESTE problema</b> <span class="small mut">(«'+fm(it.enunciado||'')+'»)</span><ol class="esc-pasos">'+
      pasos.map((p,i)=>{
        const k=p.kc||kc,lk=escLec(k);
        const why=(k!==prevKc&&lk)?'<div class="esc-w">💬 <b>'+iconKC(k)+' '+nomKC(k)+':</b> '+lk.porque+'</div>':'';
        prevKc=k;
        return '<li class="esc-paso"><div class="esc-r"><span class="esc-n">'+(i+1)+'</span>'+(lk?nomKC(k):'Paso')+'</div><div class="f esc-m">'+fm(p.texto)+'</div>'+why+'</li>';
      }).join('')+'</ol>'+(it.regla?'<p class="small">🔑 <b>La regla que lo decide:</b> '+fm(it.regla)+'</p>':'')+'</div>';
  }else{
    h+='<div class="esc-pqsec"><b>② El método del KC, aplicado a tu problema</b><div class="f esc-m">'+fm(it.enunciado||'')+'</div>'+
       '<ol class="pasos">'+l.receta.map(r=>'<li>'+String(r).replace(/^\d+\s*·\s*/,'')+'</li>').join('')+'</ol>'+
       (base&&base.pasos&&base.pasos.length?'<p class="small mut">Mismo método resuelto con su ítem hermano «'+fm(base.enunciado)+'» (arriba, en «Cómo se hace»): repite esos pasos con TUS números.</p>':'')+
       '<p class="small">Respuesta correcta de este ítem: <b>'+resp+'</b></p></div>';
  }
  const ej=escEjParecido(l,it);
  const errs=(l.errores||[]).filter(([m])=>m&&m===errId);
  if(errs.length)h+='<div class="esc-pqsec esc-pqerr"><b>③ Tu error, con nombre:</b> <span class="esc-m-code">'+errId+'</span> '+errs[0][1]+'</div>';
  h+='<div class="esc-pqsec"><b>'+(errs.length?'④':'③')+' Un ejemplo resuelto parecido</b> <span class="small mut">(de la lección)</span>'+
     '<details class="esc-ej"><summary>'+ej.tit+'</summary><div class="inner"><div class="esc-enun">'+ej.enun+'</div><ol class="esc-pasos">'+ej.pasos.map(escPaso).join('')+'</ol><div class="esc-res">✅ '+ej.res+'</div></div></details>'+
     '<button class="btn sec" type="button" onclick="escModal(\''+kc+'\')">📖 Abrir la lección completa ('+l.ejemplos.length+' ejemplos)</button></div>';
  return h+'</div>';
}

/* ejemplo de la lección más parecido al ítem (solapamiento de símbolos); empate → el de la pauta */
const ESC_SUBSUP={'₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','₈':'8','₉':'9','⁰':'0','¹':'1','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','₋':'-'};
function escTok(t){return new Set(String(t||'').replace(/<[^>]+>/g,' ').replace(/[₀-₉⁰¹⁴-⁹₋]/g,c=>' '+(ESC_SUBSUP[c]||'')+' ').toLowerCase().match(/[a-zñáéíóú]+|\d+|[²³⁴⁵⁶⁷√∫π|eˣ]/g)||[])}
function escEjParecido(l,it){
  const ti=escTok(it.enunciado);let best=null,bs=-1;
  l.ejemplos.forEach((e,i)=>{const te=escTok(e.enun+' '+e.tit);let s=0;te.forEach(w=>{if(ti.has(w))s+=(w.length>2?2:1)});s=s/Math.sqrt(te.size+1)+(e.pauta?0.05:0)-i*0.001;if(s>bs){bs=s;best=e}});
  return best||l.ejemplos[0];
}
/* lección en ventana flotante (para no perder el turno en curso) */
function escModal(kc){
  const l=escLec(kc);if(!l)return;
  let m=document.getElementById('escModal');
  if(!m){m=document.createElement('div');m.id='escModal';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');
    m.innerHTML='<div class="esc-mbox"><button class="esc-mx" type="button" aria-label="Cerrar" onclick="escCerrarModal()">✕</button><div id="escMbody"></div></div>';
    m.addEventListener('click',e=>{if(e.target===m)escCerrarModal()});
    document.body.appendChild(m)}
  document.getElementById('escMbody').innerHTML=escHtmlLeccion(l,true);
  m.classList.add('on');document.body.classList.add('esc-noscroll');
  const bx=m.querySelector('.esc-mbox');if(bx)bx.scrollTop=0;
}
function escCerrarModal(){const m=document.getElementById('escModal');if(m)m.classList.remove('on');document.body.classList.remove('esc-noscroll')}
window.addEventListener('keydown',e=>{
  const m=document.getElementById('escModal');
  if(!m||!m.classList.contains('on'))return;
  if(e.key==='Escape'){escCerrarModal()}
  e.stopPropagation();   /* con la lección abierta, las teclas del turno (1/2/3, Enter, →) no disparan nada */
},true);

/* ---------- enganches (wrappers aditivos) ---------- */
function escInit(){
  if(typeof v2FeedbackError==='function'&&!v2FeedbackError._esc){
    const o=v2FeedbackError;
    v2FeedbackError=function(it,errId,val){
      let h=o.apply(this,arguments);
      try{const b=escBloquePorQue(it,errId);const i=h.indexOf('<div class="card"');h=i>=0?h.slice(0,i)+b+h.slice(i):h+b}catch(e){}   /* arriba, antes de las tarjetas: es lo primero que se ve al fallar */
      return h;
    };
    v2FeedbackError._esc=true;
  }
  if(typeof v2Confirmar==='function'&&!v2Confirmar._esc){
    const o=v2Confirmar;
    v2Confirmar=function(){
      const r=o.apply(this,arguments);
      try{const kc=SES&&SES.escKC;if(kc&&SES.resuelto){const p=ESC_ST.practicada[kc]||{n:0,ts:0};p.n++;p.ts=Date.now();ESC_ST.practicada[kc]=p;escSave()}}catch(e){}
      return r;
    };
    v2Confirmar._esc=true;
  }
  if(typeof v2Fin==='function'&&!v2Fin._esc){
    const o=v2Fin;
    v2Fin=function(){
      const kc=SES&&SES.escKC;
      const r=o.apply(this,arguments);
      try{if(kc){const d=document.getElementById('v2res');const row=d&&d.querySelector('.card div[style*="justify-content:center"]:last-child');
        const b='<button class="btn" onclick="v2Cerrar();escAbrir(\''+kc+'\')">🎓 Volver a la lección de '+iconKC(kc)+' '+nomKC(kc)+'</button> ';
        if(row)row.insertAdjacentHTML('afterbegin',b);else if(d)d.insertAdjacentHTML('beforeend','<div style="text-align:center">'+b+'</div>')}}catch(e){}
      return r;
    };
    v2Fin._esc=true;
  }
  escRenderIndice();
  /* volver a la pestaña Escuela refresca el índice (dominio/progreso al día) */
  document.querySelectorAll('[data-p="escuela"],[data-go="escuela"]').forEach(b=>b.addEventListener('click',()=>{if(!ESC_ACTUAL)escRenderIndice()}));
  /* enlace profundo: #escuela o #escuela/K17 */
  const h=location.hash||'';
  if(/^#escuela/.test(h)){const kc=h.split('/')[1];if(kc&&escLec(kc))escAbrir(kc);else{go('escuela');escIndice()}}
}
document.addEventListener('DOMContentLoaded',()=>setTimeout(escInit,260));
