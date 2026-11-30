import sys
from playwright.sync_api import sync_playwright
W,H=int(sys.argv[1]),int(sys.argv[2]); lang=sys.argv[3]; theme=sys.argv[4] if len(sys.argv)>4 else 'light'
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome')
    pg=b.new_page(viewport={'width':W,'height':H},color_scheme=theme)
    errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)))
    pg.goto('file:///C:/git/japan-trip/japan-2027.html')
    pg.wait_for_timeout(800); print('errs0',errs); pg.evaluate(f"setLang('{lang}')"); pg.evaluate("document.getElementById('skip').click()"); pg.wait_for_timeout(1200)
    for t in ['home','flights','days','stay','map','tips','plan']:
        pg.evaluate(f"go('{t}')"); pg.wait_for_timeout(500)
        pg.screenshot(path=f'C:/Temp/shots/a{W}_{lang}_{t}.png',full_page=True)
    print(errs, pg.evaluate("document.documentElement.scrollWidth"), W)
    b.close()
