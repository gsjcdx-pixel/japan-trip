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
  const rnd=(a,b)=>a+Math.random()*(b-a);
  let timers=[],raf=0,running=false;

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

  function clear(){timers.forEach(clearTimeout);timers=[];}
  const at=(ms,f)=>timers.push(setTimeout(f,ms));

  function text(){
    $('.caption').dir=lang==='he'?'rtl':'ltr';
    $('#skip').textContent=S.skip[lang];
    $('#enter').textContent=S.enter[lang];
    $('#wl-title').textContent=S.title[lang];
    $('#wl-sub').textContent=S.sub[lang];
    $('#wl-cd').textContent=tripOver()?'':(tripDay()?`${t('inTrip')} ${tripDay()}`:cdText());
    $('.wl-lang').innerHTML=['he','ru','en'].map(l=>`<button type="button" data-l="${l}" aria-pressed="${l===lang}">${{he:'עב',ru:'RU',en:'EN'}[l]}</button>`).join('');
  }

  function start(){
    clear();
    el.hidden=true;el.className='welcome';void el.offsetWidth;el.hidden=false;
    size();leaves=Array.from({length:26},()=>mk(true));
    running=true;cancelAnimationFrame(raf);loop(performance.now());
    text();
    if(matchMedia('(prefers-reduced-motion:reduce)').matches){skip();return}
    at(6800,()=>el.classList.add('flash-on'));
    at(6900,()=>el.classList.add('snap'));
    at(8200,()=>el.classList.add('ready'));
  }
  function skip(){
    clear();
    el.classList.add('skipped','snap','ready');
  }
  function leave(){
    clear();
    if(!el.classList.contains('ready'))skip();
    el.classList.add('leave');
    LS.s('jp27.seen','1');
    setTimeout(()=>{el.hidden=true;running=false;cancelAnimationFrame(raf)},750);
  }

  $('#skip').addEventListener('click',leave);
  $('#enter').addEventListener('click',leave);
  $('.wl-lang').addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(b)setLang(b.dataset.l)});
  $('#logo').addEventListener('click',()=>{window.scrollTo({top:0});start()});
  addEventListener('resize',()=>{if(running)size()});
  setInterval(()=>{if(running&&!el.hidden)$('#wl-cd').textContent=tripOver()?'':(tripDay()?`${t('inTrip')} ${tripDay()}`:cdText())},30000);

  $('#img-couple').src=IMG.couple||'';
  $('#img-family').src=IMG.family||'';
  function film(){
    const v=document.createElement('video');
    v.src=window.INTRO_VIDEO;v.muted=true;v.playsInline=true;v.className='film';
    el.appendChild(v);
    v.addEventListener('ended',leave);
    v.addEventListener('error',()=>v.remove());
    v.play().catch(()=>v.remove());
  }
  start();
  if(window.INTRO_VIDEO&&!matchMedia('(prefers-reduced-motion:reduce)').matches)film();
  return{text,start};
})();
