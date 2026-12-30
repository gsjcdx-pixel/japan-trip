import base64, json, pathlib
R = pathlib.Path(r'C:\git\japan-trip')
rd = lambda p: (R / p).read_text(encoding='utf-8')
A = R / 'build' / 'assets'
def uri(f):
    mime = 'image/webp' if f.suffix == '.webp' else 'image/jpeg'
    return f'data:{mime};base64,' + base64.b64encode(f.read_bytes()).decode()
import io, urllib.parse
from PIL import Image, ImageDraw
def icon_png(n=180):
    k=4; N=n*k; im=Image.new('RGB',(N,N),'#1f2a44'); d=ImageDraw.Draw(im)
    d.ellipse([N*.27,N*.2,N*.73,N*.66],fill='#e8362c')
    d.polygon([(N*.05,N*.82),(N*.38,N*.5),(N*.5,N*.58),(N*.62,N*.5),(N*.95,N*.82)],fill='#f4efe5')
    d.rectangle([0,N*.8,N,N],fill='#f4efe5')
    d.polygon([(N*.38,N*.5),(N*.44,N*.56),(N*.5,N*.52),(N*.56,N*.56),(N*.62,N*.5),(N*.5,N*.58)],fill='#1f2a44') if False else None
    b=io.BytesIO(); im.resize((n,n),Image.LANCZOS).save(b,'PNG'); return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
FAV_SVG="<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='14' fill='#1f2a44'/><circle cx='32' cy='28' r='14' fill='#e8362c'/><path d='M4 52 24 34l8 5 8-5 20 18z' fill='#f4efe5'/></svg>"
FAV='<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,'+urllib.parse.quote(FAV_SVG)+'"><link rel="apple-touch-icon" href="'+icon_png()+'"><meta name="theme-color" content="#1f2a44"><link rel="manifest" href="manifest.json">'
img = {f.stem: uri(f) for f in sorted(A.iterdir()) if f.suffix in ('.webp', '.jpg')}
v=A/'intro.mp4'
vid='intro.mp4' if v.exists() else ''  # served as a separate file (copied to the site root below), not embedded
import re, subprocess
# live GitHub Pages address, derived from the git remote (used by the calendar feeds)
_m = re.search(r'github\.com[:/]([^/]+)/(.+?)(?:\.git)?/?$', subprocess.run(['git', '-C', str(R), 'remote', 'get-url', 'origin'], capture_output=True, text=True).stdout.strip())
site_url = f'https://{_m[1]}.github.io/{_m[2]}/'
html = f'''<!doctype html>
<html lang="he" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="color-scheme" content="light dark">
<title>Japan 2027 · יפן 2027</title>
{FAV}
<style>
{rd('src/style.css')}
</style>
</head>
<body>
{rd('src/body.html')}
<script>
window.IMG={json.dumps(img)};
window.SITE_URL={json.dumps(site_url)};
window.INTRO_VIDEO={json.dumps(vid)};
window.STAY_BASE={json.dumps(json.loads(rd('stay-state.json')) if (R / 'stay-state.json').exists() else {}, ensure_ascii=False)};
window.CHECKS_BASE={json.dumps(json.loads(rd('checks-state.json')) if (R / 'checks-state.json').exists() else {}, ensure_ascii=False)};
</script>
<script>
{rd('src/data.js')}
{rd('src/links.js')}
{rd('src/hotelgeo.js')}
{rd('src/soccer.js')}
{rd('src/stay.js')}
{rd('src/geo-japan.js')}
{rd('src/geo-world.js')}
{rd('src/extras.js')}
{rd('src/app.js')}
{rd('src/welcome.js')}
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))(()=>{{const hadCtl=!!navigator.serviceWorker.controller;navigator.serviceWorker.register('sw.js').then(r=>{{r.addEventListener('updatefound',()=>{{const w=r.installing;w&&w.addEventListener('statechange',()=>{{if(w.state==='activated'&&hadCtl&&document.getElementById('welcome').hidden)location.reload()}})}})}}).catch(()=>{{}})}})();
</script>
</body>
</html>
'''
print('index.html', round(len(html.encode('utf-8')) / 1024), 'KB', list(img))

# ---- publishable PWA folder: site/ ----
import hashlib, shutil
SITE = R
(SITE / 'index.html').write_text(html, encoding='utf-8')
for n in (192, 512):
    b = icon_png(n).split(',', 1)[1]
    (SITE / f'icon-{n}.png').write_bytes(base64.b64decode(b))
def maskable(n):  # art shrunk into the 80% safe zone on the brand colour, so Android's circle/squircle mask does not crop it
    base = Image.open(io.BytesIO(base64.b64decode(icon_png(n).split(',', 1)[1]))).convert('RGB')
    m = int(n * .8); canvas = Image.new('RGB', (n, n), '#1f2a44')
    canvas.paste(base.resize((m, m), Image.LANCZOS), ((n - m) // 2, (n - m) // 2))
    b = io.BytesIO(); canvas.save(b, 'PNG'); return b.getvalue()
for n in (192, 512):
    (SITE / f'icon-maskable-{n}.png').write_bytes(maskable(n))
(SITE / 'manifest.json').write_text(json.dumps({
    'name': 'Japan 2027 · יפן 2027', 'short_name': 'Japan 2027', 'start_url': './', 'scope': './',
    'id': './', 'lang': 'he', 'dir': 'rtl', 'display': 'standalone', 'background_color': '#1f2a44', 'theme_color': '#1f2a44',
    'icons': [{'src': f'icon-{n}.png', 'sizes': f'{n}x{n}', 'type': 'image/png', 'purpose': 'any'} for n in (192, 512)] + [{'src': f'icon-maskable-{n}.png', 'sizes': f'{n}x{n}', 'type': 'image/png', 'purpose': 'maskable'} for n in (192, 512)]
}, ensure_ascii=False, indent=1), encoding='utf-8')
ver = hashlib.sha1(html.encode('utf-8')).hexdigest()[:10]
SW_JS = r"""const V='japan-__VER__';
const FILES=['index.html','manifest.json','icon-192.png','icon-512.png','icon-maskable-192.png','icon-maskable-512.png'];
const M='japan-media-__VID__',VSIZE=__VSIZE__; /* the big intro video has its own cache, kept until the file itself changes */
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
"""
vb = v.read_bytes() if v.exists() else b''
(SITE / 'sw.js').write_text(SW_JS.replace('__VER__', ver).replace('__VID__', hashlib.sha1(vb).hexdigest()[:10]).replace('__VSIZE__', str(len(vb))), encoding='utf-8')
if v.exists(): shutil.copyfile(v, SITE / 'intro.mp4')
print('site ->', SITE, 'version', ver)

subprocess.run(['node', str(R / 'build' / 'ics.js'), site_url], check=True)

# ---- auto commit + push (only once a git remote exists) ----
import subprocess
def git(*a):
    return subprocess.run(['git', '-C', str(R), *a], capture_output=True, text=True, encoding='utf-8')
import os
if os.environ.get('NOPUSH'):
    print('git: NOPUSH set, skipping')
elif (R / '.git').exists() and git('remote').stdout.strip():
    git('add', '-A')
    if git('status', '--porcelain').stdout.strip():
        git('commit', '-m', f'Update site ({ver})')
        r = git('push', '-u', 'origin', 'HEAD')
        print('git push:', 'ok' if r.returncode == 0 else 'FAILED ' + r.stderr.strip()[:300])
    else:
        print('git: nothing to commit')
else:
    print('git: no remote configured, skipping push')
