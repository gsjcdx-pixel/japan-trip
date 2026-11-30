from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome')
    for vp in [{'width':390,'height':844},{'width':1280,'height':800}]:
        pg=b.new_page(viewport=vp)
        pg.goto('file:///C:/git/japan-trip/japan-2027.html'); pg.wait_for_timeout(1500)
        print(pg.evaluate("(()=>{const r=document.querySelector('#skip').getBoundingClientRect();const e=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return [r.x,r.y,e&&e.id,e&&e.className]})()"))
        pg.click('#skip',force=True); pg.wait_for_timeout(1500)
        print(pg.evaluate("document.querySelector('#welcome').className"))
        pg.screenshot(path=f"C:/Temp/shots/sk{vp['width']}.png")
    b.close()
