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
