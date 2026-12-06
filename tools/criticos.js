/* ==================================================================
   v13 (06-12) · Lecciones CÓMO de la Escuela: criterios máx/mín y lectura gráfica de t′
   Aditivo: páginas nuevas pg-cm1/2/3 + tarjeta en el índice de la Escuela + gráfico
   interactivo de t′. Envuelve go / escRenderIndice / escHtmlLeccion sin cambiar su lógica.
   ================================================================== */
const CM_K='pep2_criticos_v1';
let CM_ST={leida:{}};
try{const s=JSON.parse(localStorage.getItem(CM_K));if(s&&s.leida)CM_ST.leida=s.leida}catch(e){}
function cmSave(){try{localStorage.setItem(CM_K,JSON.stringify(CM_ST))}catch(e){}}
const CM_LECS=[
  {id:'cm1',ic:'📈',tit:'CÓMO ENCONTRAR MÁX/MÍN: criterio de la 1.ª derivada',sub:'Dominio → f′ → críticos → tabla de signos → clasificar → evaluar. La P2 de la pauta completa + 4 variantes.',pep:'P2'},
  {id:'cm2',ic:'⚡',tit:'CRITERIO DE LA 2.ª DERIVADA (el atajo)',sub:'f″(c) < 0 ⇒ ∩ máximo · f″(c) > 0 ⇒ ∪ mínimo · f″(c) = 0 ⇒ no concluye. Cuándo conviene cada criterio.',pep:'P2'},
  {id:'cm3',ic:'👁️',tit:'CÓMO LEER EL GRÁFICO DE LA DERIVADA',sub:'Ceros de t′ = críticos · sobre el eje ⇒ crece · cambio de signo ⇒ máx/mín · integrar y comparar (C se cancela). Gráficos interactivos.',pep:'P3'}
];
function cmAbrir(id){
  if(typeof go==='function')go(id);
  try{history.replaceState(null,'','#'+id)}catch(e){}
}
function cmEscuela(){
  if(typeof go==='function')go('escuela');
  if(typeof escIndice==='function')escIndice();
}
function cmMarcar(id,btn){
  CM_ST.leida[id]=Date.now();cmSave();
  if(btn)btn.textContent='✓ Leída';
  cmPintarIndice();
}
function cmPintarIndice(){
  const wrap=document.getElementById('escIndiceWrap');if(!wrap)return;
  let box=document.getElementById('cmIdx');
  if(!box){
    box=document.createElement('div');box.id='cmIdx';box.className='card cm-idx';
    const hero=wrap.querySelector('.esc-hero');
    if(hero&&hero.nextSibling)wrap.insertBefore(box,hero.nextSibling);else wrap.prepend(box);
  }
  const n=CM_LECS.filter(l=>CM_ST.leida[l.id]).length;
  box.innerHTML='<h2>🧭 Lecciones «CÓMO…» de la pauta P2 y P3 <span class="esc-b pep">⭐ Control 2</span></h2>'+
    '<p class="small mut">Los criterios para encontrar máximos y mínimos y cómo leer el gráfico de t′, de punta a punta, con los Problemas 2 y 3 de la pauta resueltos y variantes para practicar. '+n+'/3 leídas.</p>'+
    '<div class="esc-grid">'+CM_LECS.map((l,i)=>'<button class="esc-card pep" data-cm="'+l.id+'" onclick="cmAbrir(\''+l.id+'\')">'+
      '<span class="esc-ci">'+l.ic+'</span><b>'+(i+1)+'. '+l.tit+'</b><span class="small mut">'+l.sub+'</span>'+
      '<span class="esc-badges"><span class="esc-b pep">⭐ pauta '+l.pep+'</span>'+(CM_ST.leida[l.id]?'<span class="esc-b ok">✓ leída</span>':'')+'</span></button>').join('')+
    '</div>';
}
/* ---------- gráfico interactivo de t′ (y de t con C = 0) ---------- */
function cmN(v,d){if(d==null)d=2;let s=(Math.abs(v)<5e-13?0:v).toFixed(d);if(s.indexOf('.')>=0)s=s.replace(/0+$/,'').replace(/\.$/,'');if(s==='-0')s='0';return s.replace('-','−').replace('.',',')}
function cmGraf(box){
  if(!box||box.dataset.ok)return;
  let cfg;try{cfg=JSON.parse(box.dataset.cfg)}catch(e){return}
  box.dataset.ok='1';
  const c=cfg.c,n=c.length-1,nom=cfg.nom||'t';
  const fp=x=>c.reduce((s,a)=>s*x+a,0);
  const F=x=>c.reduce((s,a,i)=>s+a*Math.pow(x,n-i+1)/(n-i+1),0);
  const x0=cfg.x[0],x1=cfg.x[1],ceros=cfg.ceros,etq=cfg.etq||[];
  const st={pos:true,neg:true,ext:false,t:true,zoom:false,cx:null};
  const W=560,H=250,L=36,R=14,T=14,B=26,H2=190;
  const kx=(W-L-R)/(x1-x0),sx=x=>L+(x-x0)*kx;
  const N=240,xs=[];for(let i=0;i<=N;i++)xs.push(x0+(x1-x0)*i/N);
  const sgn=x=>{const v=fp(x);return v>1e-9?1:v<-1e-9?-1:0};
  /* clasificación de cada cero por el cambio de signo */
  const cls=ceros.map(r=>{const a=sgn(r-1e-4),b=sgn(r+1e-4);return a<0&&b>0?'mín':a>0&&b<0?'máx':'—'});
  /* extremo absoluto (grado par: líder de t positivo ⇒ mínimo absoluto; negativo ⇒ máximo) */
  let abs=-1;{const lider=c[0];const cand=ceros.map((r,i)=>({i,v:F(r),k:cls[i]})).filter(o=>o.k===(lider>0?'mín':'máx'));
    if(cand.length){cand.sort((p,q)=>lider>0?p.v-q.v:q.v-p.v);abs=cand[0].i}}
  const tg=box.querySelector('.cmg-tg'),s1=box.querySelector('.cmg-svg.d'),s2=box.querySelector('.cmg-svg.t'),rd=box.querySelector('.cmg-read'),sl=box.querySelector('.cmg-sl input');
  function lims(){
    if(st.zoom&&cfg.zoom)return cfg.zoom;
    if(cfg.y)return cfg.y;
    let m=Infinity,M=-Infinity;xs.forEach(x=>{const v=fp(x);m=Math.min(m,v);M=Math.max(M,v)});const p=(M-m)*.08;return [m-p,M+p];
  }
  function dibujarD(){
    const [y0,y1]=lims();const ky=(H-T-B)/(y1-y0),sy=y=>T+(y1-y)*ky;
    const cl=v=>Math.max(T-4,Math.min(H-B+4,v));
    let g='<defs><clipPath id="cl-'+box.id+'"><rect x="'+L+'" y="'+T+'" width="'+(W-L-R)+'" height="'+(H-T-B)+'"/></clipPath></defs>';
    /* grilla */
    for(let k=Math.ceil(x0);k<=Math.floor(x1);k++){g+='<line x1="'+sx(k)+'" y1="'+T+'" x2="'+sx(k)+'" y2="'+(H-B)+'" stroke="#1e2a4a"/>';if(k!==0)g+='<text x="'+sx(k)+'" y="'+(H-B+15)+'" fill="#9fb4d9" font-size="11" text-anchor="middle">'+cmN(k)+'</text>'}
    const yst=cfg.ystep||(st.zoom?1:5);
    for(let v=Math.ceil(y0/yst)*yst;v<=y1;v+=yst){if(Math.abs(v)<1e-9)continue;g+='<line x1="'+L+'" y1="'+sy(v)+'" x2="'+(W-R)+'" y2="'+sy(v)+'" stroke="#16213b"/><text x="'+(L-4)+'" y="'+(sy(v)+4)+'" fill="#7f93b8" font-size="10" text-anchor="end">'+cmN(v)+'</text>'}
    const ya=sy(0);
    /* sombreado entre curva y eje, por tramos entre ceros */
    const cortes=[x0].concat(ceros.filter(r=>r>x0&&r<x1)).concat([x1]);
    g+='<g clip-path="url(#cl-'+box.id+')">';
    for(let i=0;i<cortes.length-1;i++){
      const a=cortes[i],b=cortes[i+1],m=(a+b)/2,s=sgn(m);if(!s)continue;
      let pts=sx(a)+','+ya;const M=60;for(let j=0;j<=M;j++){const xx=a+(b-a)*j/M;pts+=' '+sx(xx).toFixed(1)+','+cl(sy(fp(xx))).toFixed(1)}pts+=' '+sx(b)+','+ya;
      g+='<polygon class="'+(s>0?'cm-pos':'cm-neg')+'" points="'+pts+'"/>';
    }
    g+='<polyline points="'+xs.map(x=>sx(x).toFixed(1)+','+cl(sy(fp(x))).toFixed(1)).join(' ')+'" fill="none" stroke="#67e8f9" stroke-width="2.6"/></g>';
    /* ejes */
    if(ya>=T&&ya<=H-B)g+='<line x1="'+L+'" y1="'+ya+'" x2="'+(W-R)+'" y2="'+ya+'" stroke="#cbd5e1" stroke-width="1.4"/>';
    if(x0<0&&x1>0)g+='<line x1="'+sx(0)+'" y1="'+T+'" x2="'+sx(0)+'" y2="'+(H-B)+'" stroke="#cbd5e1" stroke-width="1.4"/>';
    /* ceros + clasificación */
    ceros.forEach((r,i)=>{
      g+='<circle cx="'+sx(r)+'" cy="'+ya+'" r="5" fill="#fbbf24"/>';
      if(etq[i])g+='<text x="'+sx(r)+'" y="'+(ya-9)+'" fill="#fde68a" font-size="13" font-weight="700" text-anchor="middle">'+etq[i]+'</text>';
      const k=cls[i],col=k==='mín'?'#34d399':k==='máx'?'#f472b6':'#9fb4d9';
      const yy=k==='mín'?ya+22:ya-24;
      g+='<g class="cm-ext"><rect x="'+(sx(r)-34)+'" y="'+(yy-11)+'" width="68" height="16" rx="5" fill="#0b1426" stroke="'+col+'"/><text x="'+sx(r)+'" y="'+(yy+1)+'" fill="'+col+'" font-size="10.5" font-weight="800" text-anchor="middle">'+(k==='—'?'no extremo':k+' de '+nom)+'</text></g>';
    });
    if(cfg.punto)g+='<circle cx="'+sx(cfg.punto[0])+'" cy="'+sy(cfg.punto[1])+'" r="4" fill="#f472b6"/><text x="'+(sx(cfg.punto[0])+8)+'" y="'+(sy(cfg.punto[1])+4)+'" fill="#f9a8d4" font-size="12">('+cmN(cfg.punto[0])+', '+cmN(cfg.punto[1])+')</text>';
    g+='<text x="'+(W-R-4)+'" y="'+(T+14)+'" fill="#67e8f9" font-size="14" font-style="italic" text-anchor="end">y = '+nom+'′(x)</text>';
    if(st.zoom)g+='<text x="'+(L+6)+'" y="'+(T+14)+'" fill="#fbbf24" font-size="11">🔍 zoom vertical</text>';
    if(st.cx!=null){const v=fp(st.cx),s=sgn(st.cx),col=s>0?'#34d399':s<0?'#f87171':'#fbbf24';
      g+='<line x1="'+sx(st.cx)+'" y1="'+T+'" x2="'+sx(st.cx)+'" y2="'+(H-B)+'" stroke="'+col+'" stroke-dasharray="4 3"/>';
      const yy=sy(v);if(yy>=T&&yy<=H-B)g+='<circle cx="'+sx(st.cx)+'" cy="'+yy+'" r="5" fill="'+col+'" stroke="#fff" stroke-width="1.2"/>';}
    s1.innerHTML=g;
    s1.classList.toggle('sh-pos',st.pos);s1.classList.toggle('sh-neg',st.neg);s1.classList.toggle('sh-ext',st.ext);
  }
  function dibujarT(){
    s2.style.display=st.t?'':'none';if(!st.t)return;
    let m=Infinity,M=-Infinity;xs.forEach(x=>{const v=F(x);m=Math.min(m,v);M=Math.max(M,v)});
    if(cfg.ty){m=cfg.ty[0];M=cfg.ty[1]}else{const p=(M-m)*.1;m-=p;M+=p}
    const T2=14,B2=22,ky=(H2-T2-B2)/(M-m),sy=y=>T2+(M-y)*ky;
    const cl=v=>Math.max(T2-4,Math.min(H2-B2+4,v));
    let g='<defs><clipPath id="ct-'+box.id+'"><rect x="'+L+'" y="'+T2+'" width="'+(W-L-R)+'" height="'+(H2-T2-B2)+'"/></clipPath></defs>';
    for(let k=Math.ceil(x0);k<=Math.floor(x1);k++){g+='<line x1="'+sx(k)+'" y1="'+T2+'" x2="'+sx(k)+'" y2="'+(H2-B2)+'" stroke="#1e2a4a"/>';g+='<text x="'+sx(k)+'" y="'+(H2-6)+'" fill="#9fb4d9" font-size="10" text-anchor="middle">'+cmN(k)+'</text>'}
    if(m<0&&M>0)g+='<line x1="'+L+'" y1="'+sy(0)+'" x2="'+(W-R)+'" y2="'+sy(0)+'" stroke="#475569"/>';
    g+='<g clip-path="url(#ct-'+box.id+')"><polyline points="'+xs.map(x=>sx(x).toFixed(1)+','+cl(sy(F(x))).toFixed(1)).join(' ')+'" fill="none" stroke="#c084fc" stroke-width="2.4"/></g>';
    ceros.forEach((r,i)=>{const k=cls[i];const col=k==='mín'?'#34d399':k==='máx'?'#f472b6':'#9fb4d9';const yy=sy(F(r));
      g+='<circle cx="'+sx(r)+'" cy="'+yy+'" r="5" fill="'+col+'"/>';
      const lab=(k==='—'?'no extremo':k+(i===abs?(k==='mín'?' ABSOLUTO':' ABSOLUTO'):' local'));
      g+='<text x="'+sx(r)+'" y="'+(k==='mín'?yy+17:yy-9)+'" fill="'+col+'" font-size="10.5" font-weight="800" text-anchor="middle">'+lab+'</text>';});
    g+='<text x="'+(W-R-4)+'" y="'+(T2+12)+'" fill="#c084fc" font-size="13" font-style="italic" text-anchor="end">y = '+nom+'(x)  (con C = 0)</text>';
    if(st.cx!=null){const xx=st.cx,v=F(xx),d=fp(xx),s=sgn(xx),col=s>0?'#34d399':s<0?'#f87171':'#fbbf24';
      /* recta tangente: su pendiente ES t′(x) */
      const slope=-d*ky/kx;const len=34/Math.sqrt(1+slope*slope);
      g+='<line x1="'+sx(xx)+'" y1="'+T2+'" x2="'+sx(xx)+'" y2="'+(H2-B2)+'" stroke="'+col+'" stroke-dasharray="4 3" opacity=".6"/>';
      g+='<line x1="'+(sx(xx)-len)+'" y1="'+(sy(v)-slope*len)+'" x2="'+(sx(xx)+len)+'" y2="'+(sy(v)+slope*len)+'" stroke="'+col+'" stroke-width="2.6"/>';
      g+='<circle cx="'+sx(xx)+'" cy="'+sy(v)+'" r="4.5" fill="'+col+'" stroke="#fff" stroke-width="1.2"/>';}
    s2.innerHTML=g;
  }
  function leer(){
    if(st.cx==null){rd.innerHTML='👆 Pasa el cursor (o el dedo, o el deslizador) por el gráfico: te digo el signo de '+nom+'′ y qué hace '+nom+'. Abajo, la <b>recta tangente</b> a '+nom+' tiene pendiente exactamente '+nom+'′(x).';return}
    const xx=st.cx,v=fp(xx);
    const zi=ceros.findIndex(r=>Math.abs(r-xx)<0.03);
    if(zi>=0){const k=cls[zi];rd.innerHTML='x = '+cmN(ceros[zi])+' · <span class="zer">'+nom+'′(x) = 0</span> ⇒ tangente HORIZONTAL ⇒ punto crítico. '+
      (k==='—'?'El signo NO cambia al cruzar ⇒ <b>no es extremo</b>.':'Cambio de signo '+(k==='mín'?'− → +':'+ → −')+' ⇒ <b>'+(k==='mín'?'MÍNIMO':'MÁXIMO')+' local de '+nom+'</b>'+(zi===abs?' (y además el absoluto)':'')+'.');return}
    rd.innerHTML='x = '+cmN(xx)+' · '+nom+'′(x) = '+cmN(v,2)+' '+(v>0?'<span class="pos">&gt; 0 (sobre el eje) ⇒ '+nom+' CRECE ↗</span>':'<span class="neg">&lt; 0 (bajo el eje) ⇒ '+nom+' DECRECE ↘</span>');
  }
  function todo(){dibujarD();dibujarT();leer();
    tg.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',st[b.dataset.t]?'true':'false'))}
  function setX(xx){
    xx=Math.max(x0,Math.min(x1,xx));
    const near=ceros.find(r=>Math.abs(r-xx)<0.06);if(near!=null)xx=near; /* imán en los ceros */
    st.cx=xx;if(sl&&+sl.value!==xx)sl.value=xx;dibujarD();dibujarT();leer();
  }
  function px(ev,svg){const r=svg.getBoundingClientRect();const vx=(ev.clientX-r.left)*W/r.width;return x0+(vx-L)/kx}
  [s1,s2].forEach(svg=>{
    svg.addEventListener('pointermove',ev=>setX(px(ev,svg)));
    svg.addEventListener('pointerdown',ev=>setX(px(ev,svg)));
  });
  if(sl){sl.min=x0;sl.max=x1;sl.step=0.01;sl.value=(x0+x1)/2;sl.addEventListener('input',()=>setX(+sl.value))}
  tg.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{st[b.dataset.t]=!st[b.dataset.t];todo()}));
  todo();
}
function cmInit(){
  document.querySelectorAll('.cmg-box').forEach(cmGraf);
  /* resaltar la pestaña Escuela cuando se está en una lección CÓMO */
  if(typeof go==='function'&&!go._cm){
    const o=go;
    go=function(p){
      const r=o.apply(this,arguments);
      if(/^cm[123]$/.test(p)&&document.getElementById('pg-'+p)){
        const t=document.getElementById('tabEscuela');if(t)t.classList.add('on');
      }else if(location.hash&&/^#cm[123]$/.test(location.hash)){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}
      return r;
    };
    go._cm=true;
  }
  /* índice de la Escuela: tarjeta de las 3 lecciones CÓMO (se repinta con el índice) */
  if(typeof escRenderIndice==='function'&&!escRenderIndice._cm){
    const o=escRenderIndice;
    escRenderIndice=function(){const r=o.apply(this,arguments);cmPintarIndice();return r};
    escRenderIndice._cm=true;
  }
  /* lecciones K19/K20 de la Escuela: enlace a la lección CÓMO correspondiente */
  if(typeof escHtmlLeccion==='function'&&!escHtmlLeccion._cm){
    const o=escHtmlLeccion;
    escHtmlLeccion=function(l,enModal){
      const h=o.apply(this,arguments);
      /* dentro de un turno (modal) no se ofrece salir a otra página: el turno se perdería */
      if(enModal||!l||(l.kc!=='K19'&&l.kc!=='K20'))return h;
      const lk=l.kc==='K19'
        ?'<button class="esc-link" onclick="cmAbrir(\'cm1\')">🧭 <b>Lección CÓMO: criterio de la 1.ª derivada</b> (método de 6 pasos + tabla de signos) → </button><button class="esc-link" onclick="cmAbrir(\'cm2\')">⚡ <b>Lección CÓMO: criterio de la 2.ª derivada</b> (el atajo, y cuándo NO sirve) →</button>'
        :'<button class="esc-link" onclick="cmAbrir(\'cm3\')">👁️ <b>Lección CÓMO: leer el gráfico de la derivada</b> (gráfico interactivo de t′ + variantes) →</button>';
      return h.replace('<div class="card"><h3>💡',lk+'<div class="card"><h3>💡');
    };
    escHtmlLeccion._cm=true;
  }
  cmPintarIndice();
  /* página del Tema 6: acceso a las lecciones CÓMO */
  const t6=document.getElementById('pg-t6');
  if(t6&&!document.getElementById('cmT6')){
    const b=document.createElement('button');b.id='cmT6';b.className='esc-link';
    b.innerHTML='🧭 <b>Lecciones CÓMO</b> paso a paso: <u>criterio 1.ª derivada</u> · <u>criterio 2.ª derivada</u> · <u>leer el gráfico de t′</u> (interactivo) →';
    b.onclick=()=>cmAbrir('cm1');
    const first=t6.querySelector('.esc-link');
    if(first&&first.nextSibling)t6.insertBefore(b,first.nextSibling);else t6.prepend(b);
  }
  /* enlace profundo #cm1 / #cm2 / #cm3 */
  const h=location.hash||'';
  if(/^#cm[123]$/.test(h))cmAbrir(h.slice(1));
}
document.addEventListener('DOMContentLoaded',()=>setTimeout(cmInit,420));
