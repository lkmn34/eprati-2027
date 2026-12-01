import numpy as np, cv2, os, sys
from PIL import Image
OUT='../../../assets/mockup/'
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

# ATLET (1024x1536) baskı kutusu ~ (170,730)-(870,1070)
im=np.array(Image.open('atlet-orijinal.png').convert('RGBA')).astype(float)/255
rgb,a=im[...,:3],im[...,3]; r,g,b=rgb[...,0],rgb[...,1],rgb[...,2]; mx,mn,sat=hsv(rgb)
z=(sat>0.35)&(np.abs(r-g)<0.22)&(b<r*0.7)&(a>0.5)&(rgb.max(-1)>0.6)
L=0.3*r+0.59*g+0.11*b; sh=L/np.median(L[z]); valid=fillholes(a>0.5); a=np.where(valid,np.maximum(a,1.0*(cv2.erode(valid.astype(np.uint8),np.ones((5,5),np.uint8))>0)),a)
pm=valid&~z; yy,xx=np.mgrid[0:pm.shape[0],0:pm.shape[1]]; pm=pm&(yy>600)
pmd=cv2.dilate(pm.astype(np.uint8),np.ones((9,9),np.uint8),iterations=2)>0
sh=inpaint(sh,pmd,9,1)
sh=patch(sh,(120,630,925,1120),0,-340,valid,60,~valid)
pack('atlet',sh,valid,np.zeros_like(a),a)

# EL GEÇMELİ (elgecme.png kırpılmış): baskı bbox'ını bul
im=np.array(Image.open('elgecme-orijinal.png').convert('RGBA')).astype(float)/255
rgb,a=im[...,:3],im[...,3]; mx,mn,sat=hsv(rgb); L=rgb.mean(-1); valid=a>0.5
H,W=a.shape
prt=valid&((sat>0.3)|(L<0.3))
yy,xx=np.mgrid[0:H,0:W]; c=prt&(yy>0.35*H)&(yy<0.75*H)&(xx>0.06*W)&(xx<0.94*W)
ys,xs=np.where(c); box=(xs.min()-45,ys.min()-45,xs.max()+45,ys.max()+45); print('elg box',box,W,H)
clean=valid&(sat<0.15)&(L>0.62)
sh=np.where(clean,L/np.median(L[clean]),1.0)
sh=inpaint(sh,valid&~clean,7,2)
sh=patch(sh,box,0,-(box[3]-box[1])+20,valid,50)
pack('elgecme',sh,valid,np.zeros_like(a),a)

# KULPLU (1431x1099)
im=np.array(Image.open('kulplu-orijinal.png').convert('RGBA')).astype(float)/255
rgb,a=im[...,:3],im[...,3]; r,g,b=rgb[...,0],rgb[...,1],rgb[...,2]; H,W=a.shape; mx,mn,sat=hsv(rgb)
yy,xx=np.mgrid[0:H,0:W]; valid=a>0.5
red=(r>0.4)&(g<0.42)&(b<0.42)&valid
hx=((xx>480)&(xx<945))
k=red&hx&((yy<0.20*H)|((yy<0.305*H)&(((xx>495)&(xx<595))|((xx>820)&(xx<922)))))
k=cv2.morphologyEx(k.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((7,7),np.uint8))>0
kfull=(k|(valid&hx&(yy<0.185*H)))&valid
body=valid&~kfull
Lw=rgb.mean(-1)
white=body&(sat<0.2)&(Lw>0.6)
band=body&red&(yy>0.70*H)
shb=np.ones_like(Lw)
shb[white]=Lw[white]/np.median(Lw[white]); shb[band]=r[band]/np.median(r[band])*0.98
bad=body&~(white|band)
bad=bad|(body&(yy>0.705*H)&(yy<0.755*H))
badd=cv2.dilate(bad.astype(np.uint8),np.ones((3,3),np.uint8),iterations=1)>0
logo=np.zeros_like(body); logo[390:830,380:1060]=True
sh=inpaint(np.where(badd&~logo,1.0,shb),badd&~logo,5,1)
sh=patch(sh,(380,390,720,830),340,0,body,70,logo|~body)
sh=patch(sh,(720,390,1060,830),-340,0,body,70,logo|~body)
shk=np.where(kfull,r/np.median(r[k]),0)
pack('kulplu',np.where(kfull,shk,sh),body,kfull,a)
