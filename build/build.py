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
vid=uri_v=('data:video/mp4;base64,'+base64.b64encode(v.read_bytes()).decode()) if v.exists() else ''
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
window.INTRO_VIDEO={json.dumps(vid)};
</script>
<script>
{rd('src/data.js')}
{rd('src/links.js')}
{rd('src/hotelgeo.js')}
{rd('src/soccer.js')}
{rd('src/stay.js')}
{rd('src/geo-japan.js')}
{rd('src/geo-world.js')}
{rd('src/app.js')}
{rd('src/welcome.js')}
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').then(r=>{{r.addEventListener('updatefound',()=>{{const w=r.installing;w&&w.addEventListener('statechange',()=>{{if(w.state==='activated'&&navigator.serviceWorker.controller&&document.getElementById('welcome').hidden)location.reload()}})}})}}).catch(()=>{{}});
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
(SITE / 'sw.js').write_text(f"""const V='japan-{ver}';
const FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)));self.skipWaiting()}});
self.addEventListener('activate',e=>{{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))}});
self.addEventListener('fetch',e=>{{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{{if(r.ok&&r.type==='basic'){{const c=r.clone();e.waitUntil(caches.open(V).then(x=>x.put(e.request,c)))}}return r}}).catch(()=>caches.match(e.request).then(r=>r||(e.request.mode==='navigate'?caches.match('index.html'):Response.error()))));
}});
""", encoding='utf-8')
print('site ->', SITE, 'version', ver)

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
