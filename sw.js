const V='japan-56ea354b45';
const FILES=['index.html','manifest.json','icon-192.png','icon-512.png','icon-maskable-192.png','icon-maskable-512.png'];
const OPT=['intro.mp4']; /* big, best-effort: a failure here must not break the install */
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(async c=>{await c.addAll(FILES);await Promise.all(OPT.map(u=>c.add(u).catch(()=>{})))}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const ok=r=>r&&r.status===200&&r.type==='basic';
const put=(k,r)=>caches.open(V).then(c=>c.put(k,r)).catch(()=>{});
self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);
  if(q.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('.ics'))return; /* calendar feeds are never cached: always from the network */
  if(q.mode==='navigate'){
    /* network first, but give up after 3.5s and serve the cached shell */
    e.respondWith((async()=>{
      const ac=new AbortController(),t=setTimeout(()=>ac.abort(),3500);
      try{
        const r=await fetch(q,{signal:ac.signal});clearTimeout(t);
        if(ok(r))e.waitUntil(put('index.html',r.clone()));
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
      const c=await caches.open(V),hit=await c.match(q.url);
      if(hit){
        const b=await hit.arrayBuffer(),m=/bytes=(\d*)-(\d*)/.exec(q.headers.get('range'))||[],s=+m[1]||0,en=m[2]?Math.min(+m[2],b.byteLength-1):b.byteLength-1;
        return new Response(b.slice(s,en+1),{status:206,headers:{'Content-Type':hit.headers.get('Content-Type')||'video/mp4','Content-Range':'bytes '+s+'-'+en+'/'+b.byteLength,'Content-Length':String(en-s+1)}});
      }
      e.waitUntil(fetch(q.url).then(r=>{if(ok(r))return put(q.url,r)}).catch(()=>{}));
      return fetch(q);
    })());
    return;
  }
  /* other GETs: serve cache immediately, refresh it in the background */
  e.respondWith(caches.open(V).then(async c=>{
    const hit=await c.match(q);
    const net=fetch(q).then(r=>{if(ok(r))e.waitUntil(c.put(q,r.clone()));return r});
    if(hit){e.waitUntil(net.catch(()=>{}));return hit}
    return net.catch(()=>Response.error());
  }));
});
