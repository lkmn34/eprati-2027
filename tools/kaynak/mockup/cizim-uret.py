#!/usr/bin/env python3
"""Poşet Asistanı maketleri için ÇİZİM (illüstrasyon) üretir. Gerçek fotoğraf kullanılmaz.

Şekiller, ürünlerin gerçek fotoğraflarından ölçülen oranlarla elle çizilmiş vektör yollardır.
Tuval boyutları eski fotoğraf maketleriyle aynıdır; app.js içindeki SAFE ve MOCK alanları geçerli kalır.

Çıktı: assets/mockup/{atlet,elgecme,kulplu}.png  (maket motoru kanal düzeni)
  R = gölge/ton (127,5 = nötr; altı koyulaştırır, üstü parlatır)
  G = gövde maskesi, B = kulp maskesi, A = saydamlık

Kullanım (depo kökünden):  python3 tools/kaynak/mockup/cizim-uret.py
Gerekenler: rsvg-convert (librsvg), Pillow, numpy
"""
import os, subprocess, tempfile
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
OUT = os.path.join(ROOT, 'assets', 'mockup')
SS = 3  # süper örnekleme (kenar yumuşatma)

def g(v):  # gölge değeri -> gri renk (s=1 nötr)
    v = max(0, min(255, round(v * 127.5)))
    return f'rgb({v},{v},{v})'

def render(svg, W, H):
    with tempfile.TemporaryDirectory() as d:
        p = os.path.join(d, 'a.svg'); o = os.path.join(d, 'a.png')
        open(p, 'w').write(svg)
        subprocess.run(['rsvg-convert', '-w', str(W * SS), '-h', str(H * SS), '-o', o, p], check=True)
        im = Image.open(o).convert('RGBA').resize((W, H), Image.LANCZOS)
        return np.asarray(im).astype(float) / 255

def svg(W, H, body, defs=''):
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}"><defs>{defs}</defs>{body}</svg>'

BLUR = ''.join(f'<filter id="b{n}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="{n}"/></filter>' for n in (2, 3, 5, 8, 12))

def build(name, W, H, body_d, handle_d, body_shade, handle_shade, body_rule='nonzero'):
    """body_d / handle_d: SVG path; *_shade: gölge katmanının iç öğeleri (clip içinde çizilir)."""
    white = 'fill="#fff"'
    bm = render(svg(W, H, f'<path d="{body_d}" {white} fill-rule="{body_rule}"/>'), W, H)[..., 3]
    hm = render(svg(W, H, f'<path d="{handle_d}" {white}/>'), W, H)[..., 3] if handle_d else np.zeros((H, W))
    defs = BLUR + f'<clipPath id="cb"><path d="{body_d}" clip-rule="{body_rule}"/></clipPath>'
    if handle_d: defs += f'<clipPath id="ch"><path d="{handle_d}"/></clipPath>'
    grad = ('<linearGradient id="lg" x1="0" y1="0" x2="1" y2="0.35">'
            f'<stop offset="0" stop-color="{g(1.06)}"/><stop offset=".45" stop-color="{g(1.0)}"/>'
            f'<stop offset="1" stop-color="{g(0.93)}"/></linearGradient>')
    layers = f'<rect width="{W}" height="{H}" fill="{g(1)}"/>'
    layers += (f'<g clip-path="url(#cb)"><rect width="{W}" height="{H}" fill="url(#lg)"/>'
               # kenar içi yumuşak koyuluk (hacim)
               f'<path d="{body_d}" fill="none" stroke="{g(0.86)}" stroke-width="34" filter="url(#b8)"/>'
               f'{body_shade}'
               f'<path d="{body_d}" fill="none" stroke="{g(0.42)}" stroke-width="5"/></g>')
    if handle_d:
        layers += (f'<g clip-path="url(#ch)"><rect width="{W}" height="{H}" fill="{g(1)}"/>'
                   f'<path d="{handle_d}" fill="none" stroke="{g(0.88)}" stroke-width="12" filter="url(#b5)"/>'
                   f'{handle_shade}'
                   f'<path d="{handle_d}" fill="none" stroke="{g(0.42)}" stroke-width="5"/></g>')
    sh = render(svg(W, H, layers, defs + grad), W, H)[..., 0]
    a = 1 - (1 - bm) * (1 - hm)
    B = hm
    G = np.where(a > 0, 1 - B, 0)
    img = np.dstack([sh * 255, G * 255, B * 255, a * 255])
    img[a <= 0.002] = 0
    Image.fromarray(np.clip(np.round(img), 0, 255).astype(np.uint8), 'RGBA').save(os.path.join(OUT, name + '.png'), optimize=True)
    print(name, W, H, 'ok')

def line(d, s, w=2, blur=None, op=1):
    f = f' filter="url(#b{blur})"' if blur else ''
    return f'<path d="{d}" fill="none" stroke="{g(s)}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" opacity="{op}"{f}/>'

def mirror(d, cx):
    """Basit yol aynalama: 'x,y' çiftlerindeki x'leri cx etrafında çevirir."""
    out = []
    for tok in d.split(' '):
        if ',' in tok:
            x, y = tok.split(','); out.append(f'{2*cx-float(x):g},{y}')
        else: out.append(tok)
    return ' '.join(out)

# ---------------- ATLET (413x620) ----------------
# Gerçek atlet poşetin oranları: iki kulp, ortada kesim dili, körüklü yanlar, dip kaynağı.
AT = ('M 58,12 L 94,12 C 108,14 120,26 121,40 L 122,186 Q 123,200 138,200 L 178,200 '
      'C 186,200 190,152 200,149 Q 207,146 214,149 C 224,152 228,200 236,200 L 276,200 '
      'Q 291,200 292,186 L 293,40 C 294,26 306,14 320,12 L 356,12 '
      'C 362,60 378,150 380,205 C 382,330 396,480 405,598 Q 406,605 398,605 L 16,605 '
      'Q 8,605 9,598 C 18,480 32,330 34,205 C 36,150 52,60 58,12 Z')
fold_l = 'M 77,26 C 72,120 58,220 56,330 C 54,440 42,530 38,588'
at_shade = (
    # körük (yan katlama) bölgesi biraz koyu + katlama çizgisi
    f'<path d="M 58,12 L 77,26 C 72,120 58,220 56,330 C 54,440 42,530 38,588 L 9,600 C 18,480 32,330 34,205 C 36,150 52,60 58,12 Z" fill="{g(0.93)}" filter="url(#b2)"/>'
    f'<path d="{mirror("M 58,12 L 77,26 C 72,120 58,220 56,330 C 54,440 42,530 38,588 L 9,600 C 18,480 32,330 34,205 C 36,150 52,60 58,12 Z", 207)}" fill="{g(0.9)}" filter="url(#b2)"/>'
    + line(fold_l, 0.72, 2) + line(mirror(fold_l, 207), 0.7, 2)
    # kulp üstü kaynak
    + line('M 60,25 L 92,25', 0.66, 2) + line('M 322,25 L 354,25', 0.66, 2)
    # dip kaynağı (çift çizgi)
    + line('M 14,588 L 400,588', 0.66, 2) + line('M 12,595 L 402,595', 0.82, 1.4)
    # ağız köşelerinden inen yumuşak kırışıklar
    + line('M 132,206 C 124,260 112,300 104,350', 0.84, 6, 5)
    + line('M 282,206 C 290,260 302,300 310,350', 0.84, 6, 5)
    # parlama
    + line('M 96,250 C 120,330 150,420 176,520', 1.18, 14, 8, .35)
    + line('M 262,232 C 282,300 302,370 322,450', 1.14, 9, 5, .3)
    + line('M 330,90 L 338,170', 1.12, 6, 3, .35)
)
build('atlet', 413, 620, AT, None, at_shade, '')

# ---------------- EL GEÇMELİ (524x620) ----------------
# Düz poşet, üstte oval el geçirme deliği, yan kaynaklar, dip.
EG_OUT = 'M 12,4 Q 262,10 512,4 L 514,560 Q 515,600 521,616 L 3,616 Q 9,600 10,560 Z'
EG_HOLE = 'M 218,57 L 305,57 C 317,57 326,66 326,78 C 326,90 317,99 305,99 L 218,99 C 206,99 197,90 197,78 C 197,66 206,57 218,57 Z'
EG = EG_OUT + ' ' + EG_HOLE
eg_shade = (
    line('M 21,10 L 19,600', 0.74, 1.6) + line('M 503,10 L 505,600', 0.74, 1.6)
    + line('M 8,604 L 516,604', 0.68, 2)
    # delik altındaki gölge (kesik kenar kalınlığı)
    + line('M 206,103 C 230,108 294,108 318,103', 0.8, 6, 3)
    + line('M 200,82 C 200,94 210,101 220,101 L 304,101 C 314,101 324,94 324,82', 0.6, 1.6)
    # kırışıklar
    # parlama
    + line('M 80,130 C 110,240 140,360 170,470', 1.18, 16, 8, .32)
    + line('M 330,170 C 350,250 370,330 392,420', 1.14, 10, 5, .3)
    + line('M 470,60 L 476,180', 1.12, 6, 3, .35)
)
build('elgecme', 524, 620, EG, None, eg_shade, '', body_rule='evenodd')

# ---------------- KULPLU (620x476) ----------------
# Yumuşak halka kulp, kulp yamaları (X kaynak), üst bant, dip körüğü.
KU = ('M 24,94 Q 312,104 599,94 L 597,320 C 599,370 604,420 612,458 '
      'L 8,458 C 16,420 21,370 25,320 Z')
KH_STRAP = ('M 219,150 L 219,88 C 219,24 260,4 308,4 C 356,4 397,24 397,88 L 397,150 L 352,150 L 352,84 '
            'C 352,54 334,38 308,38 C 282,38 264,54 264,84 L 264,150 Z')
PATCH = lambda x: f'M {x},96 L {x+50},96 L {x+50},146 L {x},146 Z'
KH = KH_STRAP + ' ' + PATCH(214) + ' ' + PATCH(352)
def xpatch(x):
    return (f'<path d="{PATCH(x)}" fill="{g(1.0)}" stroke="{g(0.45)}" stroke-width="4"/>'
            + line(f'M {x+7},103 L {x+43},103 L {x+43},139 L {x+7},139 Z', 0.62, 1.6)
            + line(f'M {x+7},103 L {x+43},139 M {x+43},103 L {x+7},139', 0.62, 1.6))
ku_shade = (
    line('M 27,148 Q 312,156 595,148', 0.7, 2)              # üst bant kaynağı
    + f'<rect x="0" y="94" width="620" height="54" fill="{g(0.975)}" filter="url(#b3)"/>'
    + f'<path d="M 25,336 L 597,336 L 612,458 L 8,458 Z" fill="{g(0.955)}" filter="url(#b3)"/>'  # dip körüğü
    + line('M 26,336 L 596,336', 0.66, 2)
    + line('M 26,336 L 66,456', 0.8, 1.6) + line('M 596,336 L 556,456', 0.8, 1.6)
    # kulp yamalarının gövdedeki gölgesi
    + f'<rect x="210" y="146" width="58" height="10" fill="{g(0.8)}" filter="url(#b3)"/>'
    + f'<rect x="348" y="146" width="58" height="10" fill="{g(0.8)}" filter="url(#b3)"/>'
    # kırışık + parlama
    + line('M 90,170 C 120,220 150,270 170,320', 1.18, 16, 8, .32)
    + line('M 430,175 C 450,220 470,265 485,310', 1.14, 10, 5, .3)
)
kh_shade = (
    line('M 241,148 L 241,90 C 241,44 272,20 308,20 C 344,20 375,44 375,90 L 375,148', 1.15, 5, 2, .45)  # kulp yuvarlaklık parlaması
    + line('M 241,148 L 241,90 C 241,44 272,20 308,20 C 344,20 375,44 375,90 L 375,148', 0.72, 1.4, None, .5)
    + xpatch(214) + xpatch(352)
)
build('kulplu', 620, 476, KU, KH, ku_shade, kh_shade)
