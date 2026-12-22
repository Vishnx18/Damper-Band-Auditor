from pathlib import Path
import sys,json
from playwright.sync_api import sync_playwright
file=Path('dist/index.html').resolve()
with sync_playwright() as pw:
    b=pw.chromium.launch()
    ctx=b.new_context(viewport={'width':1360,'height':1040})
    assert not ctx.cookies()
    p=ctx.new_page()
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    r=p.goto(sys.argv[1] if len(sys.argv)>1 else file.as_uri())
    if len(sys.argv)>1:
        assert r.status==200 and r.body()==file.read_bytes()
    assert '102.22%' in p.inner_text('#message'),errors
    assert '541.58' in p.inner_text('#rows')
    assert p.locator('polyline').count()==2
    p.screenshot(path='assets/study.png',full_page=True)
    p.select_option('#pick','optimal')
    assert '89.93%' in p.inner_text('#message')
    p.locator('#cursor').press('End')
    assert '660.0' in p.inner_text('#speed')
    with p.expect_download() as f:p.click('#save')
    data=json.loads(f.value.path().read_text())
    assert data['selected']==14 and len(data['rows'])==36
    p.set_viewport_size({'width':390,'height':844})
    p.locator('#force').press('End')
    assert 'Over limit' in p.inner_text('#message')
    p.locator('#spread').press('Home')
    p.locator('#travel').press('Home')
    p.select_option('#pick','0')
    assert '±0%' in p.inner_text('#spreadOut') and '3 mm' in p.inner_text('#travelOut')
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
    assert not errors,errors
    b.close()
