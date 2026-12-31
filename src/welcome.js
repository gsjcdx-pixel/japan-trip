/* ---------- WELCOME ---------- */
const WL=(()=>{
  const el=$('#welcome');
  const MAPLE='M0 -10 L2 -6 L5 -7 L4 -3 L8 -4 L6 0 L9 2 L4 3 L5 6 L1 5 L1 10 L-1 10 L-1 5 L-5 6 L-4 3 L-9 2 L-6 0 L-8 -4 L-4 -3 L-5 -7 L-2 -6 Z';
  const COLORS=['#d3392b','#e8562a','#f08a2b','#c2271f','#e9a23b','#b3261e'];
  const S={
    skip:{he:'דלג',ru:'Пропустить',en:'Skip'},
    enter:{he:'יוצאים לדרך',ru:'В путь',en:'Let’s go'},
    title:{he:'יפן 2027',ru:'Япония 2027',en:'Japan 2027'},
    sub:{he:'30 בספטמבר – 22 באוקטובר',ru:'30 сентября – 22 октября',en:'30 Sep – 22 Oct'}
  };
  const cdLine=()=>tripOver()?'':tripDay()?`${t('inTrip')} ${tripDay()}`:Date.now()>=TRIP_START_UTC?t('travelling'):cdText();
  const rnd=(a,b)=>a+Math.random()*(b-a);
  let timers=[],raf=0,running=false,leaveT=0;
  const setInert=v=>[...document.body.children].forEach(c=>{if(c!==el&&c.tagName!=='SCRIPT')c.inert=v}); // keep Tab and screen readers inside the dialog while it is open

  /* stars */
  $('#stars').innerHTML=Array.from({length:70},()=>`<i style="left:${rnd(0,100)}%;top:${rnd(0,100)}%;animation-delay:${rnd(0,2.4).toFixed(2)}s;opacity:${rnd(.3,1).toFixed(2)}"></i>`).join('');

  /* maple branches */
  function branch(svg,n,seed){
    let s='<path d="M-4 14 C 60 6 120 34 190 52 S 270 70 300 66" fill="none" stroke="#3a2a2a" stroke-width="5" stroke-linecap="round"/>'+
          '<path d="M90 24 C 110 44 120 62 150 80" fill="none" stroke="#3a2a2a" stroke-width="3" stroke-linecap="round"/>'+
          '<path d="M170 46 C 190 24 210 14 244 12" fill="none" stroke="#3a2a2a" stroke-width="3" stroke-linecap="round"/>';
    const pts=[[30,14],[60,12],[90,26],[120,40],[150,52],[190,54],[230,62],[270,68],[105,52],[135,70],[150,82],[190,34],[215,20],[244,14],[70,30],[250,76]];
    for(let i=0;i<n;i++){
      const [x,y]=pts[i%pts.length];
      const c=COLORS[(i+seed)%COLORS.length];
      s+=`<path transform="translate(${x+rnd(-8,8)} ${y+rnd(-4,10)}) rotate(${rnd(-80,80)}) scale(${rnd(.9,1.8).toFixed(2)})" d="${MAPLE}" fill="${c}" opacity=".95"/>`;
    }
    svg.innerHTML=s;
  }
  branch($('#br1'),30,0);branch($('#br2'),22,3);
  (function(){let g='';for(let i=0;i<46;i++){const x=i*2.3+rnd(-1,1),y=rnd(14,34),r=rnd(7,13);g+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${r.toFixed(1)}" ry="${(r*.8).toFixed(1)}" fill="${['#2f4a2c','#3a5a34','#274025','#456a3b'][i%4]}"/>`}for(let i=0;i<26;i++){g+=`<path transform="translate(${rnd(2,98).toFixed(1)} ${rnd(8,30).toFixed(1)}) rotate(${rnd(0,360).toFixed(0)}) scale(.5)" d="${MAPLE}" fill="${COLORS[i%COLORS.length]}"/>`}$('#bush').innerHTML=g})();

  /* falling leaves */
  const cv=$('#leaves'),cx=cv.getContext('2d'),P=new Path2D(MAPLE);
  let W=0,H=0,dpr=1,leaves=[];
  function size(){dpr=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr}
  function mk(top){return{x:rnd(0,W),y:top?rnd(-H,0):rnd(-30,-10),s:rnd(.6,1.5)*(W/330),r:rnd(0,6.28),vr:rnd(-1.4,1.4),vy:rnd(28,60)*(H/640),ph:rnd(0,6.28),sw:rnd(14,40)*(W/330),c:COLORS[Math.floor(rnd(0,COLORS.length))]}}
  function loop(t0){
    let last=t0;
    const step=t=>{
      if(!running)return;
      const dt=Math.min(.05,(t-last)/1000);last=t;
      cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);
      for(const l of leaves){
        l.y+=l.vy*dt;l.ph+=dt*1.6;l.r+=l.vr*dt;
        const x=l.x+Math.sin(l.ph)*l.sw;
        if(l.y>H+20){Object.assign(l,mk(false))}
        cx.save();cx.translate(x,l.y);cx.rotate(l.r);cx.scale(l.s,l.s*Math.cos(l.ph*.7));
        cx.fillStyle=l.c;cx.globalAlpha=.92;cx.fill(P);cx.restore();
      }
      raf=requestAnimationFrame(step);
    };
    raf=requestAnimationFrame(step);
  }

  /* route intro: the flight path draws itself TLV -> ADD -> ICN -> NRT, then we zoom into Japan */
  const T_GO=5000; /* the flight finishes drawing at ~3.3s; the extra time holds the full route before the zoom into Japan */
  const KANA={evgeny:'エフゲニー',inessa:'イネッサ',alon:'アロン',shahar:'シャハル',alina:'アリーナ',liam:'リアム',liron:'リロン'};
  function routeIntro(){
    const P=(lo,la)=>[(lo-MAPWD.lo0)*MAPWD.k,(MAPWD.la0-la)*MAPWD.k];
    const pt={TLV:P(34.78,32.01),ADD:P(38.8,8.98),ICN:P(126.45,37.46),NRT:P(140.39,35.77)};
    const {TLV,ADD,ICN,NRT}=pt;
    const xs=Object.values(pt).map(p=>p[0]),ys=Object.values(pt).map(p=>p[1]);
    const padX=(Math.max(...xs)-Math.min(...xs))*.12,padY=(Math.max(...ys)-Math.min(...ys))*.45;
    let x0=Math.max(0,Math.min(...xs)-padX),y0=Math.max(0,Math.min(...ys)-padY*1.5),vw=Math.min(MAPWD.w,Math.max(...xs)+padX)-x0,vh=Math.min(MAPWD.h,Math.max(...ys)+padY)-y0;
    /* the svg is height-capped in CSS; on a wide window the viewBox would letterbox into an empty strip (the map data ends east of Japan).
       Widen the viewBox to the box's real aspect, growing westward, so the map always fills the width. */
    const bw=$('#rintro').clientWidth,bh=Math.max(120,innerHeight-(innerWidth<=460?230:270));
    if(bw>0&&vw/vh<bw/bh){const nw=vh*bw/bh;x0-=nw-vw;vw=nw}
    const d=`M${TLV} Q${TLV[0]-24} ${(TLV[1]+ADD[1])/2} ${ADD} Q${(ADD[0]+ICN[0])/2} ${ADD[1]-330} ${ICN} Q${ICN[0]+60} ${ICN[1]-26} ${NRT}`;
    const fs=vw*.032;
    const city=(k,dx,dy,anc,delay)=>`<g class="ri-c" style="animation-delay:${delay}s"><circle cx="${pt[k][0]}" cy="${pt[k][1]}" r="${fs*.3}"/><text x="${pt[k][0]+dx*fs}" y="${pt[k][1]+dy*fs}" text-anchor="${anc}" font-size="${fs}">${k}</text></g>`;
    $('#rintro').style.setProperty('--ox',((NRT[0]-x0)/vw*100).toFixed(1)+'%');
    $('#rintro').style.setProperty('--oy',((NRT[1]-y0)/vh*100).toFixed(1)+'%');
    $('#rintro').innerHTML=`<svg viewBox="${x0} ${y0} ${vw} ${vh}" preserveAspectRatio="xMidYMid meet">
      <rect x="${x0-3000}" y="${y0}" width="${vw+6000}" height="${vh}" fill="#15233f"/><path d="${MAPWD.land}" fill="#22345a" stroke="#33466b" stroke-width=".8"/>
      <path class="ri-route" d="${d}" pathLength="1"/>
      ${city('TLV',1,-.7,'start',.3)}${city('ADD',1,-.7,'start',1.0)}${city('ICN',-1,1.7,'end',2.1)}${city('NRT',1,1.9,'middle',3.0)}
      <g visibility="hidden"><set attributeName="visibility" to="visible" begin="0.4s" fill="freeze"/><g transform="rotate(90) scale(${fs*.07}) translate(-12 -12)" fill="#fff"><path d="${PLANE_D}"/></g>
      <animateMotion dur="2.8s" begin="0.4s" fill="freeze" rotate="auto" path="${d}"/></g></svg>
      <div class="ri-faces">${ORDER.map((k,i)=>`<div class="ri-f" style="animation-delay:${(.5+i*.38).toFixed(2)}s"><img src="${IMG[k]||''}" alt=""><b>${KANA[k]}</b></div>`).join('')}</div>`;
  }

  function clear(){timers.forEach(clearTimeout);timers=[];}
  const at=(ms,f)=>timers.push(setTimeout(f,ms));

  function text(){
    $('.caption').dir=lang==='he'?'rtl':'ltr';
    $('#skip').textContent=S.skip[lang];
    $('#enter').textContent=S.enter[lang];
    $('#wl-title').textContent=S.title[lang];
    $('#wl-sub').textContent=S.sub[lang];
    $('#wl-cd').textContent=cdLine();
    el.setAttribute('aria-label',S.title[lang]);
    const lb=$('.wl-lang'),fl=lb.contains(document.activeElement)&&document.activeElement.dataset?document.activeElement.dataset.l:null;
    lb.innerHTML=['he','ru','en'].map(l=>`<button type="button" data-l="${l}" aria-pressed="${l===lang}">${{he:'עב',ru:'RU',en:'EN'}[l]}</button>`).join('');
    if(fl){const nb=lb.querySelector('[data-l="'+lang+'"]');if(nb)nb.focus({preventScroll:true})}
  }

  function start(){
    clear();
    clearTimeout(leaveT);el.hidden=true;el.className='welcome';void el.offsetWidth;el.hidden=false;setInert(true);$('#skip').focus({preventScroll:true});
    size();leaves=Array.from({length:26},()=>mk(true));
    running=true;cancelAnimationFrame(raf);if(!matchMedia('(prefers-reduced-motion:reduce)').matches)loop(performance.now());else cx.clearRect(0,0,cv.width,cv.height);
    text();
    routeIntro();
    if(matchMedia('(prefers-reduced-motion:reduce)').matches){skip();return}
    if(film())return;
    at(T_GO,()=>el.classList.add('go'));
    at(T_GO+6800,()=>el.classList.add('flash-on'));
    at(T_GO+6900,()=>el.classList.add('snap'));
    at(T_GO+8200,()=>el.classList.add('ready'));
  }
  /* film: the route zooms into Japan and dissolves into the walking video; when it ends, flash -> polaroid -> Enter */
  function film(){
    $$('.film',el).forEach(v=>v.remove());
    if(!window.INTRO_VIDEO)return false;
    const v=document.createElement('video');
    v.muted=true;v.playsInline=true;v.preload='auto';v.src=window.INTRO_VIDEO; /* a URL (intro.mp4), fetched lazily; any load failure falls back to the no-video path */
    v.className='film';
    el.appendChild(v);
    let done=false;
    const fin=()=>{
      if(done)return;done=true;clear();
      el.classList.add('go','flash-on');v.classList.add('off');
      at(100,()=>el.classList.add('snap'));
      at(1400,()=>el.classList.add('ready'));
      at(1700,()=>v.remove());
    };
    v._fin=fin;el.classList.add('withfilm');
    v.addEventListener('ended',fin);
    v.addEventListener('error',()=>{v.remove();if(!done){done=true;at(0,()=>el.classList.add('go'));at(6800,()=>el.classList.add('flash-on'));at(6900,()=>el.classList.add('snap'));at(8200,()=>el.classList.add('ready'))}});
    at(T_GO-200,()=>{if(v.readyState<2&&(v.error||navigator.onLine===false)){v.dispatchEvent(new Event('error'));return}el.classList.add('go');v.classList.add('on');v.play().catch(()=>v.dispatchEvent(new Event('error')))});
    at(T_GO+14000,fin);
    return true;
  }
  function skip(){
    clear();
    $$('.film',el).forEach(v=>v.remove());
    el.classList.add('skipped','go','snap','ready');
  }
  function leave(){
    clear();
    $$('.film',el).forEach(v=>v.pause()); /* fade from whatever is on screen: jumping to the final scene here flashes it */
    el.classList.add('leave');
    LS.s('jp27.seen','1');
    clearTimeout(leaveT);leaveT=setTimeout(()=>{el.hidden=true;running=false;cancelAnimationFrame(raf);setInert(false);const lg=$('#logo');if(lg)lg.focus({preventScroll:true})},750);
  }
  addEventListener('keydown',e=>{if(e.key==='Escape'&&!el.hidden&&!el.classList.contains('leave'))leave()});

  $('#skip').addEventListener('click',leave);
  $('#enter').addEventListener('click',leave);
  $('.wl-lang').addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(b)setLang(b.dataset.l)});
  $('#logo').addEventListener('click',()=>{window.scrollTo({top:0});start()});
  addEventListener('resize',()=>{if(running)size()});
  setInterval(()=>{if(running&&!el.hidden)$('#wl-cd').textContent=cdLine()},30000);

  $('#img-couple').src=IMG.couple||'';
  $('#img-family').src=IMG.family||'';
  $('#img-still').src=IMG.vstill||'';
  /* the intro plays once per browser session: reloads (pull-to-refresh, update reload) go straight to the app; only the logo replays it */
  let seen=false;try{seen=sessionStorage.getItem('jp27.intro')==='1'}catch(e){}
  if(seen){el.hidden=true}else{try{sessionStorage.setItem('jp27.intro','1')}catch(e){}start()}
  return{text,start};
})();
