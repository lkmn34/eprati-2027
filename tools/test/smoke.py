import asyncio
from playwright.async_api import async_playwright
B='http://localhost:8765/'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for name,vp in [('m',{'width':390,'height':844}),('d',{'width':1400,'height':900})]:
            ctx=await b.new_context(viewport=vp, device_scale_factor=1, is_mobile=(name=='m'), has_touch=(name=='m'))
            pg=await ctx.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
            for u,k in [('', 'home'),('poset-asistani/','asis'),('urunler/magaza-ambalajlari/atlet-poset/','urun')]:
                await pg.goto(B+u); await pg.wait_for_timeout(700)
                ow=await pg.evaluate('document.documentElement.scrollWidth')
                print(name,k,'scrollWidth',ow,'errs',errs)
                await pg.screenshot(path=f'/tmp/smoke-{name}-{k}.png', full_page=(name=='m'))
            if name=='m':
                pass
            await ctx.close()
        await b.close()
asyncio.run(main())
