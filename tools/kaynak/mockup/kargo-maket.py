import numpy as np, cv2
from PIL import Image
rng=np.random.default_rng(7)
PX=30.0 # px/cm
W,H=int(32*PX),int(38*PX)
def load(p,box=None):
  im=Image.open(p).convert('RGB')
  if box: im=im.crop(box)
  return np.asarray(im.resize((W,H) if box!='flap' else im.size,Image.LANCZOS)).astype(np.float32)/255
art=Image.open('/tmp/ylb/back.png').convert('RGB');back=np.asarray(art.crop((4,8,art.width-4,art.height-2)).resize((W,H),Image.LANCZOS)).astype(np.float32)/255
fr=Image.open('/tmp/ylb/front.png').convert('RGB');front=np.asarray(fr.crop((5,2,fr.width-4,fr.height-2)).resize((W,H),Image.LANCZOS)).astype(np.float32)/255
fl=Image.open('/tmp/ylb/flap.png').convert('RGB');FH=int(5*PX);flap=np.asarray(fl.crop((4,4,fl.width-4,fl.height-6)).resize((W,FH),Image.LANCZOS)).astype(np.float32)/255
flap=flap[::-1]  # öne katlanınca ters döner
def field(h,w,sig,amp):
  n=rng.standard_normal((h,w)).astype(np.float32);n=cv2.GaussianBlur(n,(0,0),sig);n/=np.abs(n).max()+1e-6;return n*amp
def bag(img,closed_flap=None,seed=0):
  h,w=img.shape[:2];img=img.copy()
  if closed_flap is not None:
    fh=closed_flap.shape[0];img[:fh]=closed_flap
    # kapak kenarı gölgesi
    sh=np.ones((h,w),np.float32);y=np.arange(h)[:,None]
    sh-= .22*np.exp(-np.clip(y-fh,0,None)/5.0)*(y>=fh)
    img*=sh[...,None]
    img[fh-2:fh]*=1.05
  # kırışıklık yükseklik haritası
  Hm=field(h,w,60,1.0)+field(h,w,22,.45)+field(h,w,8,.12)
  # kenarlara doğru dolgun (kenar kaynağı düz)
  yy,xx=np.mgrid[0:h,0:w].astype(np.float32);ex=np.minimum(xx,w-1-xx);ey=np.minimum(yy,h-1-yy);edge=np.clip(np.minimum(ex,ey)/30,0,1)
  Hm*=edge
  gx=cv2.Sobel(Hm,cv2.CV_32F,1,0,ksize=5)/40;gy=cv2.Sobel(Hm,cv2.CV_32F,0,1,ksize=5)/40
  nrm=np.dstack([-gx,-gy,np.ones_like(gx)]);nrm/=np.linalg.norm(nrm,axis=2,keepdims=True)
  L=np.array([-.45,-.55,.7],np.float32);L/=np.linalg.norm(L)
  dif=np.clip((nrm*L).sum(2),0,1);shade=.78+.28*dif
  Hv=L+np.array([0,0,1],np.float32);Hv/=np.linalg.norm(Hv);spec=np.clip((nrm*Hv).sum(2),0,1)**60
  # hafif bükülme
  dx=cv2.GaussianBlur(field(h,w,40,1),(0,0),3)*3;dy=cv2.GaussianBlur(field(h,w,40,1),(0,0),3)*3
  mx=(xx+dx*edge).astype(np.float32);my=(yy+dy*edge).astype(np.float32)
  img=cv2.remap(img,mx,my,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
  out=img*shade[...,None]
  # mat-parlak plastik: geniş yumuşak yansıma + speküler
  sheen=np.clip(1-np.abs((xx/w*0.9+yy/h*0.6)-0.55)/0.18,0,1)**2*.10
  out=1-(1-out)*(1-(spec*.35+sheen)[...,None])
  # kenar kaynağı: 4 mm hafif koyu şerit + kenar çizgisi
  seam=(np.minimum(ex,ey)<0.4*PX).astype(np.float32);out*= (1-.05*seam)[...,None]
  out=np.clip(out,0,1)
  a=np.ones((h,w),np.float32);r=6
  for cy,cx in [(r,r),(r,w-1-r),(h-1-r,r),(h-1-r,w-1-r)]:
    m=((yy-cy)**2+(xx-cx)**2>r*r)&(np.abs(yy-cy)<=r)&(np.abs(xx-cx)<=r)&(((yy<r)|(yy>h-1-r))&((xx<r)|(xx>w-1-r)));a[m]=0
  a=cv2.GaussianBlur(a,(0,0),.8)
  return np.dstack([out,a])
def rot(rgba,deg):
  h,w=rgba.shape[:2];M=cv2.getRotationMatrix2D((w/2,h/2),deg,1);c,s=abs(M[0,0]),abs(M[0,1]);nw,nh=int(h*s+w*c),int(h*c+w*s)
  M[0,2]+=nw/2-w/2;M[1,2]+=nh/2-h/2;return cv2.warpAffine(rgba,M,(nw,nh),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT,borderValue=(0,0,0,0))
B=rot(bag(back),-9);F=rot(bag(front,flap),5)
CW,CH=1500,1700;can=np.zeros((CH,CW,4),np.float32)
def over(can,src,x,y,shadow=True):
  h,w=src.shape[:2]
  if shadow:
    sa=cv2.GaussianBlur(src[...,3],(0,0),18)*.35;sx,sy=x+14,y+22
    region=can[sy:sy+h,sx:sx+w];al=sa[:region.shape[0],:region.shape[1]]
    ca=region[...,3];newa=al+ca*(1-al);region[...,:3]=(region[...,:3]*ca[...,None]*(1-al[...,None]))/np.maximum(newa[...,None],1e-6);region[...,3]=newa
  region=can[y:y+h,x:x+w];sa=src[...,3];ca=region[...,3];na=sa+ca*(1-sa)
  region[...,:3]=(src[...,:3]*sa[...,None]+region[...,:3]*ca[...,None]*(1-sa[...,None]))/np.maximum(na[...,None],1e-6);region[...,3]=na
over(can,B,40,20);over(can,F,CW-F.shape[1]-40,CH-F.shape[0]-40)
ys,xs=np.where(can[...,3]>0.01);P=24;can=can[max(0,ys.min()-P):ys.max()+P,max(0,xs.min()-P):xs.max()+P]
im=Image.fromarray((np.clip(can,0,1)*255).astype(np.uint8),'RGBA');im.thumbnail((900,900),Image.LANCZOS)
im.save('/tmp/ylb/kargo-matt.webp','WEBP',quality=86,method=6);print(im.size)
bg=Image.new('RGBA',im.size,(237,240,246,255));bg.alpha_composite(im);bg.convert('RGB').save('/tmp/ylb/prevmock.jpg')
