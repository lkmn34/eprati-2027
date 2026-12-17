# Kırışıklık azaltma: python3 tools/kaynak/mockup/kirisik-azalt.py 0.35 0.45 [kaynak.png eski-taban.webp çıktı.webp]  (ince kırışık katsayısı, büyük kıvrım katsayısı; 1 = değişiklik yok)
import cv2,numpy as np,sys
from PIL import Image
kd,kb=float(sys.argv[1]),float(sys.argv[2])
SRC=sys.argv[3] if len(sys.argv)>3 else 'tools/kaynak/mockup/atlet-gemini-nb3.png'
REF=sys.argv[4] if len(sys.argv)>4 else 'tools/kaynak/mockup/atlet-foto-elle-temizlenmis.webp'
OUT=sys.argv[5] if len(sys.argv)>5 else 'assets/urun/atlet-foto.webp'
src=Image.open(SRC).convert('RGBA');src=src.crop(src.getchannel('A').point(lambda v:255 if v>40 else 0).getbbox())
src=src.resize((900,round(900*src.height/src.width)),Image.LANCZOS);n=np.array(src).astype(np.float32)
A=n[...,3];L=n[...,:3].mean(2)
m=(A>200).astype(np.float32)
# kenar dışını doldurarak bulanıklaştır (arka plan karışmasın)
def mblur(x,s):
  num=cv2.GaussianBlur(x*m,(0,0),s);den=cv2.GaussianBlur(m,(0,0),s)+1e-4;return num/den
base=mblur(L,14);det=L-base
big=mblur(L,60);base2=big+(base-big)*kb
new=base2+det*kd
# ton eşleme: eski tabanın dağılımına
o=np.array(Image.open(REF).convert('RGBA')).astype(float)
Lo=o[...,:3].mean(2)[o[...,3]>200];mn=A>200
ps=np.linspace(0,100,101);qn=np.percentile(new[mn],ps);qo=np.percentile(Lo,ps)
# yalnız ortalama/üst ton: kontrastı geri açmamak için ortanca ve 95. yüzdeliği hizala
med_n,p95_n=np.percentile(new[mn],[50,97]);med_o,p95_o=np.percentile(Lo,[50,97])
new=med_o+(new-med_n)*(p95_o-med_o)/max(1,(p95_n-med_n))
new=np.clip(new,0,252)
out=n.copy();out[...,:3]=new[...,None].repeat(3,2)
Image.fromarray(out.astype(np.uint8),'RGBA').save(OUT,quality=90,method=6)
print([round(np.percentile(new[mn],p)) for p in (5,25,50,75,95)])
