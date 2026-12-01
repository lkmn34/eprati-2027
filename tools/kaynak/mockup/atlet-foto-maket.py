import numpy as np, cv2, os, sys
from PIL import Image
import sys
OUT=sys.argv[2] if len(sys.argv)>2 else '../../../assets/mockup/'
SMOOTH=float(sys.argv[3]) if len(sys.argv)>3 else 0.35
def inpaint(sh,mask,rad=7,it=2):
    s8=np.clip(sh*127.5,0,255).astype(np.uint8)
    m=cv2.dilate(mask.astype(np.uint8)*255,np.ones((5,5),np.uint8),iterations=it)
    return cv2.inpaint(s8,m,rad,cv2.INPAINT_TELEA).astype(float)/127.5
def fillholes(v):
    v8=v.astype(np.uint8); h,w=v8.shape; ff=v8.copy(); m=np.zeros((h+2,w+2),np.uint8)
    cv2.floodFill(ff,m,(0,0),1); return v|(ff==0)
def patch(sh,box,dx,dy,valid,feather=25,bad=None):
    x0,y0,x1,y1=box; H,W=sh.shape
    m=np.zeros((H,W),np.float32); m[y0:y1,x0:x1]=1
    m=cv2.GaussianBlur(m,(0,0),feather/2.5); m=np.clip(m*1.6,0,1)
    M=np.float32([[1,0,dx],[0,1,dy]])
    s32=sh.astype(np.float32)
    src=cv2.warpAffine(s32,M,(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
    hf=src-cv2.GaussianBlur(src,(0,0),18)
    b=bad if bad is not None else np.zeros((H,W),bool)
    base=inpaint(sh,b&(m>0),9,1) if b.any() else sh
    lf=cv2.GaussianBlur(base.astype(np.float32),(0,0),18)
    if bad is not None:
        sb=cv2.warpAffine(bad.astype(np.float32),M,(W,H),flags=cv2.INTER_NEAREST,borderValue=1)>0.5
        hf=np.where(sb,0,hf)
    out=sh*(1-m)+(lf+hf)*m
    return np.where(valid,out,sh)
def pack(name,sh,body,handle,a,maxw=620):
    img=np.dstack([np.clip(sh*127.5,0,255),body*255,handle*255,a*255]).astype(np.uint8)
    im=Image.fromarray(img,'RGBA')
    if im.width>maxw or im.height>maxw: im.thumbnail((maxw,maxw),Image.LANCZOS)
    im.save(OUT+name+'.png',optimize=True); print(name,im.size,os.path.getsize(OUT+name+'.png')//1024,'KB')
def hsv(rgb):
    mx=rgb.max(-1); mn=rgb.min(-1); return mx,mn,(mx-mn)/np.maximum(mx,1e-6)


# ATLET (ŞOK poşeti fotoğrafı, 1024x1536) — yalnızca gölge kanalı üretilir; logo ve baskı silinir, kırışıklık azaltılır.
# Kullanım: python3 atlet-foto-maket.py <atlet-orijinal.png> [çıktı klasörü] [kırışıklık oranı 0-1]
im=np.array(Image.open(sys.argv[1]).convert('RGBA')).astype(float)/255
rgb,a=im[...,:3],im[...,3]; r,g,b=rgb[...,0],rgb[...,1],rgb[...,2]; mx,mn,sat=hsv(rgb)
z=(sat>0.35)&(np.abs(r-g)<0.22)&(b<r*0.7)&(a>0.5)&(rgb.max(-1)>0.6)
L=0.3*r+0.59*g+0.11*b; sh=L/np.median(L[z]); valid=fillholes(a>0.5); a=np.where(valid,np.maximum(a,1.0*(cv2.erode(valid.astype(np.uint8),np.ones((5,5),np.uint8))>0)),a)
pm=valid&~z; yy,xx=np.mgrid[0:pm.shape[0],0:pm.shape[1]]; pm=pm&(yy>600)
pmd=cv2.dilate(pm.astype(np.uint8),np.ones((9,9),np.uint8),iterations=2)>0
sh=inpaint(sh,pmd,9,1)
sh=patch(sh,(120,630,925,1120),0,-340,valid,60,~valid)
# kırışıklık azaltma: ince ayrıntıyı (parlak çizgiler, kıvrımlar) bastır, genel hacmi koru
s32=sh.astype(np.float32)
lo=cv2.GaussianBlur(s32,(0,0),38)
mid=cv2.GaussianBlur(s32,(0,0),9)-lo
sh=np.where(valid,lo+SMOOTH*mid+0.0*(s32-mid-lo),sh)
sh=np.clip(sh,0.55,1.25)
pack('atlet',sh,valid,np.zeros_like(a),a)
