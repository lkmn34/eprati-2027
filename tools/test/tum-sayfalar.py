import asyncio
from playwright.async_api import async_playwright
PG=['','poset-asistani/','urunler/','urunler/gida-ambalajlari/','urunler/magaza-ambalajlari/kulplu-poset/','hakkimizda/','sertifikalarimiz/','referanslar/','sss/','iletisim/','kvkk/','cerez-politikasi/','veri-sorumlusuna-basvuru-formu/']
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch()
    for n,vp in [('d',{'width':1366,'height':900}),('m',{'width':390,'height':844})]:
      pg=await b.new_page(viewport=vp);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
      await pg.add_init_script("try{sessionStorage.setItem('eprQ','0');localStorage.setItem('eprFb','1')}catch(e){}")
      for u in PG:
        await pg.goto('http://localhost:8765/'+u);await pg.wait_for_timeout(500)
        await pg.evaluate("(async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){scrollTo(0,y);await new Promise(r=>setTimeout(r,40))}scrollTo(0,0)})()");await pg.wait_for_timeout(1500)
        # check small tap targets on mobile + overflow
        info=await pg.evaluate("""()=>{const o=document.documentElement.scrollWidth-innerWidth;let small=[];document.querySelectorAll('a,button').forEach(e=>{const r=e.getBoundingClientRect();const cs=getComputedStyle(e);if(r.width&&r.height&&r.height<30&&cs.visibility!=='hidden'&&!e.closest('footer,.top,.crumb,p,li,td,.xmenu,.doc,.gres,.langmenu,.flegal'))small.push((e.textContent||e.getAttribute('aria-label')||'').trim().slice(0,25)+':'+Math.round(r.height))});return [o,document.body.scrollHeight,[...new Set(small)].slice(0,8)]}""")
        print(n,u or 'home',info)
        await pg.screenshot(path=f"/tmp/a_{n}_{(u.strip('/').replace('/','_') or 'home')}.png",full_page=True)
      print('errs',errs)
    await b.close()
asyncio.run(main())
