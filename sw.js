const V='japan-6f3b749d60';
const FILES=['index.html','manifest.json','icon-192.png','icon-512.png','icon-maskable-192.png','icon-maskable-512.png'];
const M='japan-media-d0953bc78f',VSIZE=5773781; /* the big intro video has its own cache, kept until the file itself changes */
const ROOT=new URL('./',location).pathname;
const path=q=>new URL(q.url||q,location).pathname;
const shell=q=>path(q)===ROOT||path(q)===ROOT+'index.html';
const media=q=>path(q)===ROOT+'intro.mp4';
const box=q=>media(q)?M:V;
const ok=r=>r&&r.status===200&&r.type==='basic';
/* never store an error page, a captive portal page or some other page as part of the site */
const good=async(q,r)=>ok(r)&&(shell(q)?(await r.clone().text()).includes('<title>Japan 2027'):!(r.headers.get('Content-Type')||'').includes('text/html'));
const put=async(q,r)=>{try{if(await good(q,r))await(await caches.open(box(q))).put(q,r)}catch(_){}};
const video=async()=>{
  if(!VSIZE)return;
  const c=await caches.open(M);
  if(await c.match('intro.mp4'))return;
  let r=await caches.match('intro.mp4'); /* reuse the copy an older version stored */
  if(!r||(await r.clone().blob()).size!==VSIZE)r=await fetch('intro.mp4',{cache:'reload'});
  if(await good('intro.mp4',r))await c.put('intro.mp4',r);
};
self.addEventListener('install',e=>{e.waitUntil((async()=>{
  const c=await caches.open(V);
  await Promise.all(FILES.map(async u=>{const r=await fetch(u,{cache:'reload'});if(!await good(u,r))throw new Error('bad response: '+u);await c.put(u,r)}));
  await video().catch(()=>{}); /* big, best-effort: a failure here must not break the install */
})());self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!==M).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);
  if(q.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('.ics'))return; /* calendar feeds are never cached: always from the network */
  if(q.cache==='reload'&&q.mode!=='navigate')return; /* the page's "refresh offline copy" wants the network */
  if(q.mode==='navigate'){
    /* network first, but give up after 3.5s and serve the cached shell */
    e.respondWith((async()=>{
      const ac=new AbortController(),t=setTimeout(()=>ac.abort(),3500);
      try{
        const r=await fetch(q,{signal:ac.signal});clearTimeout(t);
        if(shell(q)){
          if(r.status>=400){const h=await(await caches.open(V)).match('index.html');if(h)return h}
          else e.waitUntil(put('index.html',r.clone()));
        }
        return r;
      }catch(_){
        clearTimeout(t);
        const c=await caches.open(V);
        return (await c.match(q,{ignoreSearch:true}))||(await c.match('index.html'))||Response.error();
      }
    })());
    return;
  }
  if(q.headers.has('range')){
    /* media range request: answer from a cached full copy if we have one, else let the network handle it and cache the whole file for next time */
    e.respondWith((async()=>{
      const c=await caches.open(box(q)),hit=await c.match(q.url);
      if(hit){
        const b=await hit.arrayBuffer(),m=/bytes=(\d*)-(\d*)/.exec(q.headers.get('range'))||[],s=+m[1]||0,en=m[2]?Math.min(+m[2],b.byteLength-1):b.byteLength-1;
        return new Response(b.slice(s,en+1),{status:206,headers:{'Content-Type':hit.headers.get('Content-Type')||'video/mp4','Content-Range':'bytes '+s+'-'+en+'/'+b.byteLength,'Content-Length':String(en-s+1)}});
      }
      e.waitUntil(fetch(q.url).then(r=>put(q.url,r)).catch(()=>{}));
      return fetch(q);
    })());
    return;
  }
  /* other GETs: serve cache immediately, refresh it in the background */
  e.respondWith(caches.open(box(q)).then(async c=>{
    const hit=await c.match(q);
    if(hit&&media(q))return hit;
    const net=fetch(q).then(r=>{e.waitUntil(put(q,r.clone()));return r});
    if(hit){e.waitUntil(net.catch(()=>{}));return hit}
    return net.catch(()=>Response.error());
  }));
});
