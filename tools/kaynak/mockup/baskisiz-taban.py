import numpy as np,cv2
from PIL import Image
def tile(P,h,w):
  T=np.vstack([P,P[::-1]]);T=np.hstack([T,T[:,::-1]]);ry=h//T.shape[0]+1;rx=w//T.shape[1]+1;return np.tile(T,(ry,rx))[:h,:w]
def base(src,box,maskfn,patch,out,soft=.55,maxw=760):
  im=np.array(Image.open(src).convert('RGBA')).astype(np.float32);r,g,b,a=[im[...,i] for i in range(4)];inside=a>128
  L=(r+g+b)/3;H,W=L.shape
  m=np.zeros_like(inside);y0,y1,x0,x1=box;m[y0:y1,x0:x1]=maskfn(r,g,b,L)[y0:y1,x0:x1];m&=inside
  m=cv2.dilate(m.astype(np.uint8),np.ones((13,13),np.uint8))>0
  L8=np.clip(L,0,255).astype(np.uint8);ip=cv2.inpaint(L8,m.astype(np.uint8)*255,9,cv2.INPAINT_TELEA).astype(np.float32);L=np.where(m,ip,L)
  Lb=L.copy();Lb[~inside]=np.median(L[inside]);bs=cv2.GaussianBlur(Lb,(0,0),22);det=Lb-bs
  py0,py1,px0,px1=patch;T=tile(det[py0:py1,px0:px1],H,W)
  fm=cv2.GaussianBlur(cv2.dilate(m.astype(np.uint8),np.ones((25,25),np.uint8)).astype(np.float32),(0,0),12)
  det2=det*(1-fm)+T*fm
  med=np.median(bs[inside]);bs2=med+(bs-med)*.8;new=bs2+soft*det2;new=np.clip(new*(236/np.median(new[inside])),0,255)
  I=Image.fromarray(np.dstack([new,new,new,a]).astype(np.uint8),'RGBA');I=I.crop(I.getchannel('A').point(lambda v:255 if v>10 else 0).getbbox())
  I=I.resize((maxw,int(I.height*maxw/I.width)),Image.LANCZOS);I.save(out,'WEBP',quality=90);return I
def mE(r,g,b,L):
  st=np.dstack([r,g,b]);sat=st.max(2)-st.min(2);return (sat>60)|(L<70)
E=base('elg.png',(400,800,0,1000),mE,(830,1080,150,850),'elgecme-foto.webp',soft=.38)
def mK(r,g,b,L):
  bg=cv2.GaussianBlur(L,(0,0),30);rr=cv2.GaussianBlur(r-b,(0,0),30);return (np.abs(L-bg)>22)|(np.abs((r-b)-rr)>18)
K=base('sey.png',(360,860,470,1090),mK,(560,840,120,440),'kulplu-foto.webp')
prev=Image.new('RGB',(1700,500),'#dde2ee');x=0
for I in (E,K):
  for c in [(255,255,255),(200,40,50)]:
    t=np.array(I).astype(float);t[...,:3]=np.clip(t[...,:3]/246*np.array(c),0,255);ti=Image.fromarray(t.astype(np.uint8),'RGBA');ti.thumbnail((400,480));prev.paste(ti,(x,10),ti);x+=420
prev.save('prev.jpg')
