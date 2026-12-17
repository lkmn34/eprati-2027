"""Baskı dosyasını fotoğraf tabanına giydirir (iş örneği maketleri).
Taban, sitedeki gibi tasarımın en/boy oranına esnetilir; tasarım parça parça doğrusal eşlenir
(x: dış kenar, kulp iç kenarları; y: üst, ağız/delik, alt). Gölge ve parlaklık tabandan gelir."""
import numpy as np
from PIL import Image
def warp(art, xa, xb, ya, yb, W, H):
    """art: HxWx3 float; xa/ya tasarım düğümleri (piksel), xb/yb taban düğümleri (0..1)."""
    X=np.interp(np.arange(W)/(W-1),xb,xa);Y=np.interp(np.arange(H)/(H-1),yb,ya)
    Xi=np.clip(np.round(X).astype(int),0,art.shape[1]-1);Yi=np.clip(np.round(Y).astype(int),0,art.shape[0]-1)
    return art[Yi][:,Xi]
def compose(base_path, art_path, box, xa_in, xb_in, ya_in, yb_in, out, ratio=None, width=760,
            whiten=True, multiply=False, handle=None, hx=None, bt=None, art_crop_body=False):
    base=Image.open(base_path).convert('RGBA');bw,bh=base.size
    art=Image.open(art_path).convert('RGB').crop(box);aw,ah=art.size
    # tasarımı orijinal çözünürlükte tut, tabanı oranına göre esnet
    r=ratio or aw/ah
    H=1400;W=round(H*r) if not bt else round(H*(1-bt)*r)
    base=base.resize((W,H),Image.LANCZOS)
    b=np.array(base).astype(np.float32)/255;L=b[...,:3].mean(2);A=b[...,3]
    ref=np.percentile(L[A>.8],96);S=np.clip(L/ref,0,1.12)
    a=np.array(art).astype(np.float32)/255
    if whiten:  # açık nötr griler (film gösterimi) = beyaz film
        n=(a.max(2)-a.min(2)<.04)&(a.mean(2)>.84);a[n]=1
    xa=[v-box[0] if v>=box[0] else v for v in xa_in];ya=[v-box[1] if v>=box[1] else v for v in ya_in]
    col=warp(a,xa,xb_in,ya,yb_in,W,H)
    if handle is not None:
        y0=round(bt*H);x0,x1=round(W*hx[0]),round(W*hx[1])
        col[:y0]=col[y0][None];col[:y0-2,x0:x1]=np.array(handle)/255
    res=col*np.minimum(S,1)[...,None]
    gl=np.clip((L-ref*.97)/(1-ref*.97+1e-3),0,1)[...,None]*.3;res=res+(1-res)*gl
    o=Image.fromarray((np.dstack([np.clip(res,0,1),A])*255).astype(np.uint8),'RGBA')
    o=o.resize((width,round(width*H/W)),Image.LANCZOS) if W>=H else o.resize((round(width*W/H*1.0) if False else round(1000*W/H),1000),Image.LANCZOS)
    o.save(out,quality=90,method=6);return o

def atlet(art_path, box_body, bag_rgb, out, fit='contain', whiten=True, base_path=None, top_pad=.06, width=760):
    """ŞOK atlet fotoğraf tabanı kendi oranında kalır. Tüm poşet (saplar ve askı sekmesi dahil) poşet rengine boyanır;
    baskı yalnız gövdeye (ağız çizgisinin altı) oranı korunarak yerleşir. Saplara baskı gelmez.
    box_body: tasarımdaki gövde alanı (ağız çizgisinden alta, dış kenardan dış kenara)."""
    base_path=base_path or '/home/claude/eprati-2027/assets/urun/atlet-foto.webp'
    base=Image.open(base_path).convert('RGBA');W,H=base.size
    b=np.array(base).astype(np.float32)/255;L=b[...,:3].mean(2);A=b[...,3]
    ref=np.percentile(L[A>.8],96);S=np.clip(L/ref,0,1.12)
    col=np.ones((H,W,3),np.float32)*np.array(bag_rgb,np.float32)/255
    art=Image.open(art_path).convert('RGB').crop(box_body);a=np.array(art).astype(np.float32)/255
    if whiten:
        n=(a.max(2)-a.min(2)<.04)&(a.mean(2)>.84);a[n]=1
    MOUTH=.322;bx0,bx1=.075*W,.925*W;by0=(MOUTH+top_pad*(1-MOUTH))*H;by1=.985*H
    bw,bh=bx1-bx0,by1-by0;aw,ah=art.size
    s=(max if fit=='cover' else min)(bw/aw,bh/ah);nw,nh=round(aw*s),round(ah*s)
    a2=np.array(Image.fromarray((a*255).astype(np.uint8)).resize((nw,nh),Image.LANCZOS)).astype(np.float32)/255
    cx=(bx0+bx1)/2;x0=round(cx-nw/2);y0=round(by0+(bh-nh)/2) if fit=='cover' else round(by1-nh) if False else round(by0+(bh-nh)/2)
    # baskıyı gövde içine yapıştır (sap bölgesine taşmasın: ağız çizgisinin üstü kırpılır)
    ys0=max(y0,round(MOUTH*H)+2);ye=min(y0+nh,H);xs0=max(x0,0);xe=min(x0+nw,W)
    col[ys0:ye,xs0:xe]=a2[ys0-y0:ye-y0,xs0-x0:xe-x0]
    res=col*np.minimum(S,1)[...,None]
    gl=np.clip((L-ref*.97)/(1-ref*.97+1e-3),0,1)[...,None]*.3;res=res+(1-res)*gl
    o=Image.fromarray((np.dstack([np.clip(res,0,1),A])*255).astype(np.uint8),'RGBA')
    o=o.resize((width,round(width*H/W)),Image.LANCZOS);o.save(out,quality=90,method=6);return o
