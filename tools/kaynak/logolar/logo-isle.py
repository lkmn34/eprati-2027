import sys, re, json, unicodedata
from PIL import Image, ImageChops
src='/tmp/logos/raw'; out='/tmp/logos/out'
names=[l.strip().split('|',1) for l in open('/tmp/logos/names.txt',encoding='utf-8') if l.strip()]
def slug(s):
    s=s.replace('ı','i').replace('İ','i').replace('ş','s').replace('Ş','s').replace('ğ','g').replace('Ğ','g').replace('ü','u').replace('Ü','u').replace('ö','o').replace('Ö','o').replace('ç','c').replace('Ç','c').replace('ä','a').replace("'",'')
    s=unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+','-',s).strip('-')
res=[]
for f,n in names:
    im=Image.open(f'{src}/{f}.png').convert('RGB')
    im.thumbnail((1400,1400))
    bg=Image.new('RGB',im.size,(255,255,255))
    diff=ImageChops.difference(im,bg).convert('L').point(lambda v:255 if v>28 else 0)
    bb=diff.getbbox()
    if bb:
        w,h=im.size; p=int(max(w,h)*0.02)
        bb=(max(0,bb[0]-p),max(0,bb[1]-p),min(w,bb[2]+p),min(h,bb[3]+p)); im=im.crop(bb)
    im.thumbnail((360,180),Image.LANCZOS)
    s=slug(n); im.save(f'{out}/{s}.webp','WEBP',quality=86)
    res.append((f,n,s,im.size))
json.dump(res,open('/tmp/logos/map.json','w'),ensure_ascii=False)
for r in res: print(r)
