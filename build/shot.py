import sys, asyncio
from playwright.sync_api import sync_playwright
W,H=int(sys.argv[1]),int(sys.argv[2]); times=[float(x) for x in sys.argv[3].split(',')]; pre=sys.argv[4] if len(sys.argv)>4 else ''
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome')
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2)
    errs=[]; pg.on('console',lambda m: errs.append(m.text) if m.type in('error','warning') else None); pg.on('pageerror',lambda e: errs.append(str(e)))
    pg.goto('file:///C:/git/japan-trip/index.html'+pre)
    import time; t0=time.time()
    for t in times:
        time.sleep(max(0,t-(time.time()-t0))); pg.screenshot(path=f'C:/Temp/shots/s{W}_{int(t*10)}.png')
    print(errs)
    b.close()
