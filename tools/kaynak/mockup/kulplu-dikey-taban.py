import cv2,numpy as np,sys
from PIL import Image
im=np.array(Image.open('/mnt/user-data/uploads/1751db2d-image.jpg').convert('RGB'))
L=cv2.cvtColor(im,cv2.COLOR_RGB2GRAY).astype(np.float32)
m=(L<200).astype(np.uint8)
n,lab,st,_=cv2.connectedComponentsWithStats(m);k=1+np.argmax(st[1:,4]);m=(lab==k).astype(np.uint8)
x0,y0,x1,y1=512,617,1348,1935;btop=835
inv=(1-m).copy();n2,lab2,st2,_=cv2.connectedComponentsWithStats(inv);fill=np.zeros_like(m)
for i in range(1,n2):
  x,y,w,h,a=st2[i]
  if x>x0 and x+w<x1 and y>btop-40 and y+h<y1: fill[lab2==i]=1
inside=np.zeros_like(m);inside[btop:y1,x0:x1]=1
text=(fill|((L>118)&(inside>0))).astype(np.uint8);text=cv2.dilate(text,np.ones((9,9),np.uint8))
mask=np.clip(m+fill,0,1)
# metni bulanık çevre ortalamasıyla doldur (düz mat yüzey)
Lm=L.copy();Lm[text>0]=0;w=(1-text).astype(np.float32)*mask
num=cv2.GaussianBlur(Lm*w,(0,0),25);den=cv2.GaussianBlur(w,(0,0),25)+1e-4;fillv=num/den
Lc=np.where(text>0,fillv,L);Lc=np.where(cv2.dilate(text,np.ones((5,5),np.uint8))>0,cv2.GaussianBlur(Lc,(0,0),3),Lc)
Lc=Lc[y0:y1,x0:x1];A=cv2.GaussianBlur(mask[y0:y1,x0:x1].astype(np.float32),(0,0),.8)
ms=A>.8;med=np.median(Lc[ms]);p3=np.percentile(Lc[ms],3);p99=np.percentile(Lc[ms],99.5)
g=float(sys.argv[1]);g2=float(sys.argv[2]) if len(sys.argv)>2 else .5
# genel ışık eğimini (sol taraf açık) düzle: büyük ölçek az, ince kıvrımlar g ile
num=cv2.GaussianBlur(Lc*ms,(0,0),60);den=cv2.GaussianBlur(ms.astype(np.float32),(0,0),60)+1e-4;big=num/den
out=236+(Lc-big)*g+(big-med)*g2
print('med',med,'p3',p3,'p99',p99,'->',236+(p3-med)*g,236+(p99-med)*g)
out=np.clip(out,0,250)
rgba=np.dstack([out,out,out,A*255]).clip(0,255).astype(np.uint8)
o=Image.fromarray(rgba,'RGBA');o.save('/home/claude/nb3/kulplu-dikey-taban.png')
bg=Image.new('RGBA',o.size,(243,244,248,255));bg.alpha_composite(o);bg.convert('RGB').resize((o.width//2,o.height//2)).save('/tmp/scn/kdikey.png')
