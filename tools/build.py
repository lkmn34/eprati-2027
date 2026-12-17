#!/usr/bin/env python3
"""Eprati sitesini tools/parts içindeki parçalardan üretir.
Kullanım: python3 tools/build.py   (depo kök klasöründen)
Alan adı değişince yalnızca BASE değiştirilir (ör. https://www.eprati.com/)."""
import json, os, sys, datetime, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pages as PG
VER = str(int(time.time()))

BASE = 'https://lkmn34.github.io/eprati-2027/'
# PROTOTİP: True iken site arama motorlarına KAPALIDIR (noindex, canonical ve sitemap yok).
# Google'da "eprati" aranınca bu prototip çıkmasın diye. Gerçek alan adına (eprati.com)
# geçerken False yapılır; o zaman index, canonical, sitemap.xml ve robots.txt Sitemap satırı geri gelir.
PROTOTIP = True
# Prototip şifre kilidi (yalnızca SHA-256 özeti saklanır; localhost'ta devre dışı)
GATE = '<script>/* Prototip giriş kilidi: yalnızca kaba ziyaretçileri ve botları uzak tutar */(function(){var H="d93df66f57366479f6218306d36f0555229b6c3c407ceb4660ee4715a9707591",K="eprati-giris";if(/^(localhost|127\\.0\\.0\\.1)$/.test(location.hostname))return;try{if(localStorage.getItem(K)===H)return}catch(e){}document.documentElement.style.visibility="hidden";function sha(t){return crypto.subtle.digest("SHA-256",new TextEncoder().encode(t)).then(function(b){return Array.prototype.map.call(new Uint8Array(b),function(x){return ("0"+x.toString(16)).slice(-2)}).join("")})}function ask(m){var v=prompt((m?m+"\\n":"")+"Bu prototip site şifre korumalıdır. Şifre:");if(v===null){document.documentElement.innerHTML="<body style=\\"font-family:sans-serif;padding:40px\\">Erişim için şifre gerekir. Sayfayı yenileyin.</body>";document.documentElement.style.visibility="visible";return}sha(v.trim()).then(function(x){if(x===H){try{localStorage.setItem(K,H)}catch(e){}document.documentElement.style.visibility="visible"}else ask("Şifre yanlış.")})}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){ask()});else ask()})()</script>'
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = os.path.join(ROOT, 'tools', 'parts')
def part(n): return open(os.path.join(P, n), encoding='utf-8').read()
PD = json.load(open(os.path.join(P, 'products.json'), encoding='utf-8'))
CATS, PRODS = PD['cats'], PD['products']
def purl(p): return f"urunler/{p['cat']}/{p['id']}/"
# --- ölçü / çizim bilgisi (ürün sayfası ve asistan ortak kullanır) ---
import re
KORUKLU = {'atlet-poset', 'kulplu-poset', 'koli-kasa-poseti', 'rulo-manav-poseti'}            # körük yalnızca atlet ve kulplu poşette
CIZIMSIZ = {'plast-kagit', 'opp-film-bobin', 'film-bobin', 'hali-poseti'}  # düz poşet taslağı anlamsız olanlar
UST = {'kargo-poseti': 'bant', 'bantli-torba': 'bant', 'opp-cpp-bantli-torba': 'bant5',
       'kilitli-torba': 'kilit', 'fermuarli-kilitli-torba': 'kilit'}
def parse_dims(pid, label):
    """Ölçü metninden [en, körük, boy] çıkarır; emin olunamıyorsa None (uydurma yok)."""
    t = label.replace(' ', '').replace('x', '×').replace('cm', '')
    m = re.fullmatch(r'(\d+)\+(\d+)\+\2×(\d+)', t)          # atlet: 20+7+7 × 35
    if m: return [int(m[1]), int(m[2]), int(m[3])]
    m = re.fullmatch(r'(\d+)×(\d+)×(\d+)', t)                  # kulplu: en × boy × körük
    if m and pid in KORUKLU: return [int(m[1]), int(m[3]), int(m[2])]
    m = re.fullmatch(r'(\d+)×(\d+)\+(\d+)', t)                # kulplu: en × boy + körük
    if m and pid in KORUKLU: return [int(m[1]), int(m[3]), int(m[2])]
    m = re.fullmatch(r'(\d+)×(\d+)', t)                         # düz: en × boy
    if m: return [int(m[1]), 0, int(m[2])]
    return None
for _p in PRODS:
    _p['koruk'] = _p['id'] in KORUKLU
    _p['draw'] = _p.get('mock') or (None if _p['id'] in CIZIMSIZ else 'duz')
    _p['ust'] = UST.get(_p['id'])
    _p['std'] = [[r[1], (r[3] if len(r) > 3 and r[3] else parse_dims(_p['id'], r[1])), (r[4] if len(r) > 4 else 'std'), i, (r[5] if len(r) > 5 else ''), r[2]] for i, r in enumerate(_p.get('sizes', []))]
    _p['std'] = [r for r in _p['std'] if r[1]]
NOTICE = '<div class="pnote" role="note"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 8h.01M11 12h1v5h1"/></svg><span><b>Bu bir önizlemedir.</b> Görseller temsilidir; nihai tasarım, renk tonları ve baskı yerleşimi sipariş aşamasında tasarım ekibimizle birlikte netleştirilir.</span></div>'

ORG = {
  "@context": "https://schema.org", "@type": "Organization", "@id": BASE + "#org",
  "name": "Eprati Plastik ve Ambalaj San. Tic. A.Ş.", "alternateName": "Eprati Plastik",
  "url": BASE, "logo": BASE + "logo.svg", "foundingDate": "2000",
  "email": "satis@eprati.com", "telephone": "+90-212-651-66-69",
  "address": {"@type": "PostalAddress", "streetAddress": "Beylikdüzü OSB Mah. Mermerciler Sanayi Sitesi 8. Cadde No:10/5",
              "addressLocality": "Beylikdüzü", "addressRegion": "İstanbul", "postalCode": "34209", "addressCountry": "TR"},
  "contactPoint": [{"@type": "ContactPoint", "telephone": "+90-212-651-66-69", "contactType": "sales", "areaServed": "TR", "availableLanguage": ["tr", "en", "de"]},
                   {"@type": "ContactPoint", "telephone": "+90-535-718-35-98", "contactType": "customer service", "availableLanguage": ["tr"]}],
  "sameAs": ["https://www.facebook.com/epratiplastikofficial/", "https://www.instagram.com/epratiplastikofficial/",
             "https://www.youtube.com/channel/UC_Hg5Dj8rEe2AiyAkmrdrwg", "https://epratiplastic.trustpass.alibaba.com"]
}
FAQ = [
  ("Ürünleriniz gıdaya uygun mu?", "Evet. Gıda ambalajlarımız TR-34-K-282635 kayıt numaralı belgeyle üretilir."),
  ("Standart dışı ölçü ve baskı yapıyor musunuz?", "Evet. Özel ölçü ve kalınlıkta üretim yapıyor, logo veya tasarımınızı fotoğraf baskı dahil tüm renklerde basabiliyoruz."),
  ("Atlet poşet ölçüleri nelerdir?", "Mini Boy (21+7+7 × 35 cm) ile Ultra Mega Boy (60+20+20 × 93 cm) arasında 14 standart ölçümüz var. Özel ölçü de üretilir."),
  ("Halı poşeti nasıl satılıyor?", "Halı poşetleri ortalama 30 kg ağırlığında sonsuz rulo olarak sunulur."),
  ("Sipariş süreci nasıl işliyor?", "İhtiyaç ve ölçüyü belirliyor, tasarım ve baskı talebinizi alıyor, ardından üretim ve teslimatı planlıyoruz."),
]
def crumbs(items):
  return {"@context": "https://schema.org", "@type": "BreadcrumbList",
          "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n, "item": BASE + u} for i, (n, u) in enumerate(items)]}

PAGES = [
  dict(path='index.html', url='', root='', main='home.html',
       title='Eprati Plastik | Plastik Poşet ve Ambalaj Üreticisi — İstanbul',
       desc='2000\'den beri İstanbul Beylikdüzü\'nde entegre üretim: atlet, el geçmeli, kulplu, kargo, gıda ve endüstriyel poşetler. Özel ölçü ve baskılı poşet için hemen teklif alın.',
       ld=[ORG, {"@context": "https://schema.org", "@type": "WebSite", "name": "Eprati Plastik", "url": BASE, "inLanguage": "tr"},
           {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
             {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in FAQ]}]),
  dict(path='poset-asistani/index.html', url='poset-asistani/', root='../', main='asistan.html',
       title='Poşet Asistanı: Size Uygun Poşeti 1 Dakikada Bulun | Eprati Plastik',
       desc='Sektörünüzü, ürününüzü ve baskı tercihinizi seçin; size en uygun poşeti önerelim ve teklif talebinizi hazırlayalım.',
       ld=[crumbs([("Ana sayfa", ""), ("Poşet Asistanı", "poset-asistani/")])]),
]

def esc(t): return str(t).replace('&','&amp;').replace('<','&lt;').replace('>','&gt;').replace('"','&quot;')
for p in PRODS:
  cat = CATS[p['cat']]
  PAGES.append(dict(path=purl(p)+'index.html', url=purl(p), root='../../../', main='urun.html', prod=p,
    title=f"{p['name']} — {cat['short']} Ambalajları | Eprati Plastik",
    desc=(p['desc'][:150] + ' Özel ölçü ve baskı için teklif alın.')[:300],
    ld=[crumbs([("Ana sayfa", ""), ("Ürünler", "urunler/"), (cat['name'], "#urunler"), (p['name'], purl(p))]),
        {"@context": "https://schema.org", "@type": "Product", "name": p['name'], "category": cat['name'], "description": p['desc'],
         "brand": {"@type": "Brand", "name": "Eprati"}, "manufacturer": {"@id": BASE + "#org"}, "image": BASE + "og-image.png", "url": BASE + purl(p)}]
       + ([{"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in p['faq']]}] if p.get('faq') else [])))

CATDESC={'magaza-ambalajlari':'Marketten butiğe, eczaneden e-ticarete: mağazanızın adını her müşterinizle birlikte dışarı taşıyan poşetler.',
 'gida-ambalajlari':'Gıdaya uygun hammaddeden, TR-34-K-282635 kayıt numaralı belgeyle üretilen ekmek, manav, bakliyat ve buz poşetleri.',
 'tekstil-ve-temizlik-ambalajlari':'Kuru temizlemeden halı yıkamaya, hazır giyimden ürün paketlemeye: ürünlerinizi toz ve kirden koruyan ambalajlar.',
 'endustriyel-ambalajlar':'Beyaz eşya, hırdavat, otomotiv ve seri üretim için dayanıklı torba, kilitli torba ve film çözümleri.'}
for k,c in CATS.items():
  PAGES.append(dict(path=f'urunler/{k}/index.html', url=f'urunler/{k}/', root='../../', main='kategori.html', catk=k,
    title=f"{c['name']} | Eprati Plastik", desc=CATDESC[k],
    ld=[crumbs([("Ana sayfa", ""), ("Ürünler", "urunler/"), (c['name'], f'urunler/{k}/')])]))


for _p in PRODS:
  if _p.get('faq'):
    PG.SSS_GROUPS.append((_p['name'], [(q, a + f' <a href="{{{{R}}}}{purl(_p)}">{_p["name"]} sayfası →</a>') for q, a in _p['faq']]))

SP = [
  ('hakkimizda/', 'Hakkımızda', PG.HAKKIMIZDA, 'Hakkımızda | Eprati Plastik — 2000\'den Beri Poşet Üretimi', 'Eprati Plastik 2000 yılından beri Beylikdüzü OSB\'deki fabrikasında poşet ve ambalaj üretiyor. Hikâyemiz, üretim sürecimiz, vizyonumuz ve misyonumuz.', []),
  ('sertifikalarimiz/', 'Sertifikalarımız', PG.sertifika_html(PRODS, purl, esc), 'Sertifikalarımız | Eprati Plastik', 'Gıda işletme kayıt belgesi (TR-34-K-282635), ISO 9001, ISO 22000, ISO 14001, ISO 45001, ISO 10002 ve geçici faaliyet belgemiz.', [('Hakkımızda','hakkimizda/')]),
  ('referanslar/', 'Referanslar', PG.refs_html(), 'Referanslar ve Örnek İşler | Eprati Plastik', 'Eprati Plastik\'i tercih eden markalar ve ürettiğimiz baskılı poşetlerden örnekler.', [('Hakkımızda','hakkimizda/')]),
  ('sss/', 'Sıkça Sorulan Sorular', PG.sss_html(), 'Sıkça Sorulan Sorular | Eprati Plastik', 'Poşet ölçüleri, baskı, gıdaya uygunluk, sipariş süreci ve ihracat hakkında sık sorulan sorular.', []),
  ('iletisim/', 'İletişim', PG.ILETISIM, 'İletişim | Eprati Plastik — Beylikdüzü / İstanbul', 'Eprati Plastik iletişim: 0212 651 66 69, WhatsApp 0535 718 35 98, satis@eprati.com. Beylikdüzü OSB, İstanbul.', []),
  ('kvkk/', 'KVKK', PG.KVKK, 'KVKK | Eprati Plastik', 'Kişisel verilerin korunması: aydınlatma metinleri, başvuru formu ve çerez politikası.', []),
  ('musteri-aydinlatma-metni/', 'Müşteri Aydınlatma Metni', PG.MUSTERI, 'Müşteri Aydınlatma Metni | Eprati Plastik', 'KVKK kapsamında müşterilerimize ait kişisel verilerin işlenmesine ilişkin aydınlatma metni.', [('KVKK','kvkk/')]),
  ('veri-sorumlusuna-basvuru-formu/', 'Veri Sorumlusuna Başvuru Formu', PG.BASVURU, 'Veri Sorumlusuna Başvuru Formu | Eprati Plastik', 'KVKK 11. madde kapsamındaki haklarınızı kullanmak için başvuru formu.', [('KVKK','kvkk/')]),
  ('ticari-ileti-acik-riza-metni/', 'Ticari İleti Açık Rıza Metni', PG.TICARI, 'Ticari Elektronik İleti Açık Rıza Metni | Eprati Plastik', 'E-posta ve SMS ile ticari elektronik ileti gönderimine ilişkin açık rıza metni.', [('KVKK','kvkk/')]),
  ('cerez-politikasi/', 'Çerez Politikası', PG.CEREZ, 'Çerez Politikası | Eprati Plastik', 'Sitemizde kullanılan zorunlu, analiz ve pazarlama çerezleri ve tercihlerinizi nasıl yöneteceğiniz.', [('KVKK','kvkk/')]),
  ('urunler/', 'Ürünler', PG.urunler_html(CATS, PRODS, purl, esc), 'Tüm Ürünler — Poşet ve Ambalaj Çeşitleri | Eprati Plastik', 'Mağaza, gıda, tekstil-temizlik ve endüstriyel ambalajlar: ' + str(len(PRODS)) + ' ürün. Özel ölçü ve baskılı üretim.', []),
  ('kg-adet-hesaplama/', 'Kg – Adet Hesaplama', PG.HESAP, 'Poşet Kg – Adet Hesaplama | Eprati Plastik', 'Poşetin kilosu kaç adet eder? Kuru temizleme ve halı poşeti tablolarımızla ya da ölçü, kalınlık ve hammaddeye göre yaklaşık kg ve adet hesaplayın.', []),
]
for u, name, html, title, desc, mid in SP:
  depth = '../' * u.count('/')
  cr = [("Ana sayfa", "")] + mid + [(name, u)]
  nav = '<nav class="wrap crumb" aria-label="Sayfa yolu">' + ' › '.join(f'<a href="{{{{R}}}}{x}">{n}</a>' if x else '<a href="{{HOME}}">Ana sayfa</a>' for n, x in cr[:-1]) + f' › <span aria-current="page" style="color:var(--ink);font-weight:600">{name}</span></nav>'
  PAGES.append(dict(path=u + 'index.html', url=u, root=depth, html='<main id="pg-sayfa">' + nav + html + '</main>', main='sayfa', title=title, desc=desc, ld=[crumbs(cr)]))

def cat_fill(html, k, R):
  c=CATS[k]
  cards=''.join(f'<a class="pcard" href="{R}{purl(q)}"><span class="pcic" data-ic="{q["icon"]}"></span><b>{esc(q["name"])}</b><p>{esc(q["use"])}</p>'+('<em>Gıdaya uygun</em>' if q.get('food') else '')+'<i>İncele →</i></a>' for q in PRODS if q['cat']==k)
  other=''.join(f'<a href="{R}urunler/{kk}/">{esc(cc["name"])}</a>' for kk,cc in CATS.items() if kk!=k)
  return html.replace('{{C_NAME}}',esc(c['name'])).replace('{{C_DESC}}',esc(CATDESC[k])).replace('{{C_CARDS}}',cards).replace('{{C_OTHER}}',other).replace('{{C_BG}}',c['bg'])

def faq_html(p):
  qs = ''.join(f'<details class="qa"><summary>{esc(q)}<span aria-hidden="true"></span></summary><div>{esc(a)}</div></details>' for q, a in p['faq'])
  return f'''<section class="wrap pfaq" id="sss" style="padding-bottom:56px"><div class="pfaqin">
    <div><span class="eyebrow">SIKÇA SORULAN SORULAR</span><h2 style="font-size:30px;margin:6px 0 10px">{esc(p['name'])} hakkında</h2>
    <p class="muted" style="margin:0">Cevabını bulamadığınız soruyu teklif formuna yazın; satış ekibimiz yanıtlasın.</p></div>
    <div class="doc">{qs}</div></div></section>'''

HALI_TYPES = [('yok', 'Baskısız', 'Stoktan, hemen teslim', 'hali-baskisiz.webp'),
              ('std', 'Standart baskılı', 'Hazır uyarı baskılı', 'hali-standart.webp'),
              ('ozel', 'Özel baskılı', 'Logonuz ve firma bilginiz', None)]

def kuru_fill(html):
  a = html.find('<section id="olcusec"'); b = html.find('</section>', a) + len('</section>')
  sec = '''<section class="kguide" id="olcurehberi"><div class="wrap kgin">
    <div><span class="eyebrow">ÖLÇÜ REHBERİ</span>
      <h2 style="font-size:30px;margin:6px 0 10px">Hangi giysiye hangi ölçü?</h2>
      <p class="muted" style="margin:0 0 20px;max-width:52ch">Poşetin eni 60 cm'dir; boy, askıdaki giysinin uzunluğuna göre seçilir. Tişört, gömlek ve takım elbise için 60 × 90, mont için 60 × 120, palto ve trençkot için 60 × 150, abiye ve gelinlik için 60 × 180 cm kullanılır.</p>
      <div class="kgbtn" id="kgbtn" role="group" aria-label="Ölçü"></div>
      <p class="kgcap" id="kgcap" aria-live="polite"></p>
      <p class="muted" style="font-size:13px;margin:14px 0 0">Çizim temsilidir. Makine rulosu 60 cm genişlikte sonsuz rulodur; boy, makinede kestiğiniz uzunluktur.</p>
    </div>
    <figure class="kgfig" id="kgfig" aria-label="Askılı giysi üzerinde poşet ölçüsü çizimi"></figure>
  </div></section>'''
  return html[:b] + sec + html[b:]

def hali_fill(html, R):
  cards = ''.join(f'<button type="button" class="hcard" data-hp="{k}" aria-pressed="false">'
                  + (f'<img src="{R}assets/urun/{img}" alt="" width="64" height="64">' if img else '<span class="hcimg" aria-hidden="true">Aa</span>')
                  + f'<b>{t}</b><span>{d}</span></button>' for k, t, d, img in HALI_TYPES)
  blk = f'''<div class="htypes"><p class="ulab">Malzeme: <b id="hmtype"></b></p><div class="hcards hm2" role="group" aria-label="Malzeme"><button type="button" class="hcard" data-hm="seffaf" aria-pressed="false"><span class="hmsw seffaf" aria-hidden="true"></span><b>Şeffaf · LDPE</b><span>Tamamen şeffaf, içini gösterir</span></button><button type="button" class="hcard" data-hm="buzlu" aria-pressed="false"><span class="hmsw buzlu" aria-hidden="true"></span><b>Buzlu · MDPE</b><span>Hafif mat, buzlu görünüm</span></button></div></div>
      <div class="htypes"><p class="ulab">Baskı türü: <b id="hptype"></b></p><div class="hcards" role="group" aria-label="Baskı türü">{cards}</div>
      <p class="hnote">Üç türde de ölçü ve teknik özellikler aynıdır.</p></div>
      <div class="usize" id="usize">'''
  html = html.replace('<div class="usize" id="usize">', blk, 1)
  a = html.find('<section id="olcusec"'); b = html.find('</section>', a) + len('</section>')
  sec = f'''<section id="olcusec" class="hsec">
    <div class="wrap" style="padding-top:56px;padding-bottom:56px">
      <span class="eyebrow">ÖLÇÜ SEÇİCİ</span>
      <h2 style="font-size:30px;margin:6px 0 8px">Halınıza göre ölçü seçin</h2>
      <p class="muted" style="margin:0 0 24px;max-width:60ch">Ne paketleyeceğinizi seçin; uygun poşet genişliği kartta yazar.</p>
      <div class="hgrid" id="hgrid" role="group" aria-label="Halı türüne göre ölçü"></div>
      <div class="hsel" id="hres" aria-live="polite"></div>
      <p class="muted" style="font-size:13px;margin:12px 0 0">{{{{P_SIZENOTE}}}}</p>
    </div>
  </section>
  <section class="dara" id="dara"><div class="wrap darain dara1">
    <div class="daratx">
      <span class="eyebrow" style="color:#8CC47A">NET AĞIRLIK</span>
      <h2>Bobin darası düşülür, yalnızca poşete ödersiniz.</h2>
      <p>Halı poşeti, karton bir bobinin (masura) üzerine sarılır. Bu bobin poşet değildir. Biz ruloyu tartar, bobin darasını düşer ve yalnızca poşetin net ağırlığını faturalarız.</p>
      <ol class="darast"><li><b>Rulo tartılır</b><span>Brüt ağırlık: poşet ve bobin birlikte</span></li><li><b>Bobin darası düşülür</b><span>İçteki karton bobinin ağırlığı çıkarılır</span></li><li><b>Net ağırlık faturalanır</b><span>Ödediğiniz her kilo poşettir</span></li></ol>
    </div>
  </div></section>'''
  html = html[:a] + sec + html[b:]
  return html.replace('{{P_SIZENOTE}}', '')

DARA_SVG = '''<svg viewBox="0 0 520 400" class="dsvg"><defs>
<linearGradient id="dfilm" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#F4F7FB"/><stop offset=".45" stop-color="#FFFFFF"/><stop offset="1" stop-color="#D9E0EA"/></linearGradient>
<linearGradient id="dcore" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#C89B63"/><stop offset=".5" stop-color="#B07D45"/><stop offset="1" stop-color="#8C5F30"/></linearGradient></defs>
<rect x="60" y="300" width="300" height="26" rx="8" fill="#3A3F6E"/><rect x="40" y="322" width="340" height="16" rx="6" fill="#2A2E57"/>
<rect x="150" y="334" width="120" height="44" rx="8" fill="#141735"/>
<g class="dread"><text class="dr1" x="210" y="363" text-anchor="middle">BRÜT</text><text class="dr2" x="210" y="363" text-anchor="middle">NET</text></g>
<g class="dcore"><rect x="96" y="222" width="262" height="26" rx="6" fill="url(#dcore)"/><ellipse cx="358" cy="235" rx="7" ry="13" fill="#6B4A26"/></g>
<g class="droll"><rect x="80" y="170" width="260" height="130" rx="10" fill="url(#dfilm)" stroke="#C9D2DE"/>
<ellipse cx="340" cy="235" rx="30" ry="65" fill="#EEF2F7" stroke="#C9D2DE"/>
<ellipse cx="340" cy="235" rx="12" ry="26" fill="#6B4A26"/>
<path d="M90 190h240M90 215h240M90 255h240M90 280h240" stroke="#E2E8F0" stroke-width="2"/></g>
<g class="dlab"><rect x="356" y="84" width="156" height="92" rx="10" fill="#fff"/><text x="372" y="112">BRÜT</text><text x="372" y="136" class="m">− DARA (bobin)</text><line x1="372" y1="148" x2="496" y2="148" stroke="#1B1E3F" stroke-width="1.5"/><text x="372" y="166" class="g">= NET</text></g>
</svg>'''

def prod_fill(html, p, R):
  cat = CATS[p['cat']]
  tags = []
  if p.get('food'): tags.append(('Gıdaya uygun', '#E8F3E3', '#1C6A30'))
  if p.get('noprint'): tags += [('Özel ölçü', '#E6EAF7', '#2B3787')]
  elif not (p.get('kargo') and not p['kargo'].get('print')): tags += [('Özel ölçü', '#E6EAF7', '#2B3787'), ('Baskılı yapılabilir', '#F3EFE6', '#6A4B12')]
  if p['id'] == 'hali-poseti': tags.append(('Net ağırlık', '#E8F3E3', '#1C6A30'))
  facts = p.get('facts') or [['Ölçü', 'Standart ve özel ölçü'], ['Baskı', 'Baskısız · 1–3 renk · CMYK']] + ([['Gıda belgesi', 'TR-34-K-282635']] if p.get('food') else []) + [['Kullanım', p['use'].replace(' için', '')]]
  rel = [q for r_ in p['rel'] for q in PRODS if q['id'] == r_] if p.get('rel') else [q for q in PRODS if q['cat'] == p['cat'] and q['id'] != p['id']]
  data = {k: p.get(k) for k in ('id', 'name', 'mock', 'icon', 'sizes', 'works', 'koruk', 'draw', 'ust', 'std', 'halitab', 'kargo', 'kpk', 'noprint')}
  rep = {
    '{{P_CATK}}': p['cat'], '{{P_NAME}}': esc(p['name']), '{{P_CAT}}': esc(cat['name']), '{{P_CATSHORT}}': esc(cat['short']), '{{P_RELT}}': esc(p.get('relt') or cat['short'] + ' ambalajlarında diğer ürünler'), '{{P_DESC}}': esc(p['desc']),
    '{{P_TAGS}}': ''.join(f'<span class="tag" style="background:{bg};color:{fg}">{t}</span>' for t, bg, fg in tags),
    '{{P_FACTS}}': ''.join(f'<div><span>{esc(k)}</span><b>{esc(v)}</b></div>' for k, v in facts),
    '{{P_FEATS}}': ('<ul class="feats">' + ''.join(f'<li>{esc(x)}</li>' for x in p.get('feats', [])) + '</ul>') if p.get('feats') else '',
    '{{P_SIZEFMT}}': {'atlet-poset': 'Ölçü formatı: en + körük + körük × boy (cm). Seçtiğiniz ölçü sayfanın üstündeki önizlemeye ve teklife aktarılır.', 'kulplu-poset': 'Ölçü formatı: en × boy × dip körüğü (cm). Seçtiğiniz ölçü sayfanın üstündeki önizlemeye ve teklife aktarılır.'}.get(p['id'], 'Ölçüler cm cinsindendir. Seçtiğiniz ölçü sayfanın üstündeki önizlemeye ve teklife aktarılır.'),
    '{{P_SIZENOTE}}': esc(p.get('sizenote') or 'Standart ölçü listesi katalogdan aktarılacak. Dilediğiniz ölçüyü teklif formuna yazabilirsiniz.'),
    '{{P_RELATED}}': ''.join(f'<a class="card relc" href="{R}{purl(q)}"><span class="relic" data-ic="{q["icon"]}"></span><b>{esc(q["name"])}</b><p class="muted">{esc(q["use"])}</p></a>' for q in rel),
    '{{NOTICE}}': NOTICE,
  }
  rep['{{P_FAQ}}'] = faq_html(p) if p.get('faq') else ''
  for k, v in rep.items(): html = html.replace(k, v)
  if p['id'] == 'hali-poseti': html = hali_fill(html, R)
  if p['id'] == 'kuru-temizleme-poseti': html = kuru_fill(html)
  if p['id'] != 'hali-poseti':
    a = html.find('<section id="olcusec"')
    if a >= 0: html = html[:a] + html[html.find('</section>', a) + len('</section>'):]
  cl = {'kuru-temizleme-poseti': ('kuru', 'Kuru temizlemeciler ve oteller'), 'hali-poseti': ('hali', 'Halı yıkama firmaları')}.get(p['id'])
  html = html.replace('{{P_CLIENTS}}', PG.marquee_html(p['id'], p['cat']).replace('{{R}}', R))
  if not p.get('sizes') and not p.get('kargo') and p.get('sizenote'):
    html = html.replace('<div class="usize" id="usize">', '<div class="usize" id="usize"><p class="szsoon">' + esc(p['sizenote']) + '</p>', 1)
  if p['id'] in ('kuru-temizleme-poseti', 'hali-poseti'):
    q_ = '?urun=hali' if p['id'] == 'hali-poseti' else ''
    lab = 'Kaç kilo kaç metre eder? Hesaplayın →' if q_ else 'Kaç kilo kaç adet eder? Hesaplayın →'
    html = html.replace('<div class="facts">', f'<a class="kclink" href="{R}kg-adet-hesaplama/{q_}">{lab}</a><div class="facts">', 1)
  # 'Önizleme' sekmesi kaldırıldı (15 Aralık): ölçü görseli varsayılan; yalnız halı poşetinde (ölçü çizimi yok) bu panel 'Ürün görseli' olarak kalır
  if p['id'] == 'hali-poseti':
    html = html.replace('data-gt="pv" aria-selected="true" class="on">Önizleme<', 'data-gt="pv" aria-selected="true" class="on">Ürün görseli<', 1)
  else:
    html = html.replace('<button type="button" role="tab" data-gt="pv" aria-selected="true" class="on">Önizleme</button>', '', 1)
    html = html.replace('data-gt="olcu" aria-selected="false">', 'data-gt="olcu" aria-selected="true" class="on">', 1)
    html = html.replace('<div class="gp" data-gp="pv">', '<div class="gp" data-gp="pv" hidden>', 1)
    html = html.replace('<div class="gp" data-gp="olcu" hidden>', '<div class="gp" data-gp="olcu">', 1)
  if p.get('noprint'):
    # Baskısız, tek renk (şeffaf) ürün: renk/baskı seçimi ve renk skalası yok; doğrudan teklif
    for a_, b_ in [('<div id="ucolors">', '<div id="ucolors" hidden>'), ('data-gt="renk"', 'data-gt="renk" hidden'),
                   ('<b>Sıradaki adım: tasarım ve teklif</b><span>Seçtiğiniz ölçü ve renkle tasarım ekranı açılır; logonuzu ve yazılarınızı ekleyip teklif isteyin.</span>', '<b>Sıradaki adım: teklif</b><span>Bu ürün şeffaf ve baskısız üretilir. Ölçünüzü seçin, iletişim bilgilerinizi bırakın; teklifinizi hazırlayalım.</span>'),
                   ('Tasarla ve teklif al →', 'Teklif al →')]:
      html = html.replace(a_, b_)
  if p.get('kargo'):
    # Kargo poşeti: tasarım yok. Tür + stok ölçü seçilir; baskısız için sitemize (eldora.com.tr), baskılı/yüksek adet için teklif formuna gidilir.
    for a_, b_ in [('<div class="gtabs"', '<div class="gtabs" hidden'), ('<div class="viewer" id="viewer">', '<div class="kview"><span class="vlabel" id="klabel"></span><canvas id="kcv" role="img" aria-label="Kargo poşeti ölçü çizimi"></canvas></div><div class="viewer" id="viewer" hidden>'),
                   ('<div class="tasarla-cta">', '<div class="tasarla-cta" hidden>'), ('<div class="usize" id="usize">', '<div class="usize" id="usize" hidden>'),
                   ('<div id="ucolors">', '<div id="ucolors" hidden>'), ('<a class="btn pcta" data-as', '<a hidden class="btn pcta" data-as')]:
      html = html.replace(a_, b_, 1)
    html = html.replace('<div class="facts">', '<div id="kargo"></div><div class="facts">', 1)
  return html.replace('<main id="pg-urun">', '<main id="pg-urun" data-product="' + esc(json.dumps(data, ensure_ascii=False)) + '">', 1)

LANGS = '<div class="langsw"><button type="button" class="langbtn" aria-haspopup="true" aria-expanded="false" aria-label="Dil seçimi"><span class="flag f-tr"></span>TR<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button><div class="langmenu" hidden><a href="#" aria-current="true"><span class="flag f-tr"></span>Türkçe</a><a href="#" class="soon" aria-disabled="true"><span class="flag f-en"></span>English <em>yakında</em></a><a href="#" class="soon" aria-disabled="true"><span class="flag f-de"></span>Deutsch <em>yakında</em></a></div></div>'

ICON_PHONE = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>'
ICON_WA = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2s.2-1.1.2-1.2-.2-.2-.5-.3z"/></svg>'
ICON_MAIL = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/></svg>'

def header(R, H, skip):
  KAT='https://eprati.com/wp-content/uploads/2022/12/EPRAT%C4%B0-PLAST%C4%B0K-%C3%9CR%C3%9CN-KATALO%C4%9EU-2022.pdf'
  secs=[('market','atlet','Market ve Mağaza'),('firin','ekmek','Fırın ve Pastane'),('eticaret','kargo','E-ticaret Ürünleri'),('kuru','aski','Kuru Temizleme'),('sanayi','lastik','Sanayi ve Otomotiv'),('hali','hali','Halı Poşeti')]
  sec_html=''.join(f'<a class="xsec" href="{R}poset-asistani/?sektor={k}"><span class="xic" data-ic="{ic}"></span>{n}</a>' for k,ic,n in secs)
  cat_html=''.join(f'<a class="xcat" href="{R}urunler/{k}/"><b>{esc(c["name"])}</b><span>{sum(1 for q in PRODS if q["cat"]==k)} ürün →</span></a>' for k,c in CATS.items())
  prod_html='<a class="xpall" href="'+R+'urunler/">Tüm ürünler →</a>'+''.join('<div class="xpc"><a class="xpch" href="'+R+'urunler/'+k+'/">'+esc(c['name'])+'</a>'+''.join(f'<a href="{R}{purl(q)}">{esc(q["name"])}</a>' for q in PRODS if q['cat']==k)+'</div>' for k,c in CATS.items())
  soon='<em class="soon">yakında</em>'
  gs_html='' if skip=='pg-home' else '''  <div class="gsearch" role="search">
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>
    <input id="gq" type="search" autocomplete="off" placeholder="Ne arıyorsunuz? ör. ekmek poşeti" aria-label="Sitede ara">
    <kbd class="hide-m">/</kbd>
    <div class="gres" id="gres" hidden></div>
  </div>'''
  sb_html='' if skip=='pg-home' else '''    <button type="button" class="hbtn hsearch" id="gsbtn" aria-label="Ara"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></button>'''
  return f'''<a class="skip" href="#{skip}">İçeriğe geç</a>
<div class="top"><div class="wrap">
  <a class="ico" href="tel:+902126516669">{ICON_PHONE}0212 651 66 69</a>
  <a class="ico" href="https://wa.me/905357183598">{ICON_WA}<span class="hide-m">WhatsApp&nbsp;</span>0535 718 35 98</a>
  <a class="ico hide-m" href="mailto:satis@eprati.com">{ICON_MAIL}satis@eprati.com</a>
  <span class="lang">{LANGS}</span>
</div></div>
<header class="hdr"><div class="wrap">
  <a class="logo" href="{H}" aria-label="Eprati Plastik ana sayfa"><img src="{R}logo.svg" alt="Eprati Plastik ve Ambalaj San. Tic. A.Ş." width="190" height="78"></a>
{gs_html}
  <div class="hact">
{sb_html}
    <a class="hbtn hprod" href="{R}urunler/">Ürünler</a>
    <a class="btn hquote" href="{R}poset-asistani/">Teklif Al</a>
    <button type="button" class="hbtn hmenu" id="xbtn" aria-label="Menü" aria-expanded="false" aria-controls="xmenu"><span class="hm-l" aria-hidden="true"><i></i><i></i></span><span class="hm-t">Menü</span></button>
  </div>
</div></header>
<div class="xmenu" id="xmenu" hidden role="dialog" aria-modal="true" aria-label="Menü">
  <div class="xtop wrap"><img src="{R}logo-beyaz.svg" alt="Eprati Plastik" width="150" height="62"><button type="button" class="xclose" data-xclose aria-label="Menüyü kapat"><span>Kapat</span>×</button></div>
  <div class="xbody wrap">
    <p class="xq">Ne yapmak istiyorsunuz?</p>
    <div class="xlist">
      <section class="xi on" data-xi="0"><button type="button" class="xh" aria-expanded="true"><span class="xn">01</span>Ürünlere göz atın<span class="xar">→</span></button>
        <div class="xp"><div class="xprods">{prod_html}</div></div></section>
      <section class="xi" data-xi="1"><button type="button" class="xh" aria-expanded="false"><span class="xn">02</span>Teklif almak istiyorum<span class="xar">→</span></button>
        <div class="xp"><div class="xcards">
          <a class="xcard pri" href="{R}poset-asistani/"><b>Poşet Asistanı</b><span>Ürününüzü seçin, tanıyın, tasarlayın ve teklif isteyin.</span><i>Başlat →</i></a>
          <a class="xcard" href="https://wa.me/905357183598"><b>WhatsApp'tan yazın</b><span>Bir fotoğraf ya da kısa bir mesaj yeterli; satış ekibimiz dönsün.</span><i>0535 718 35 98 →</i></a>
          <a class="xcard" href="https://www.eldora.com.tr/" target="_blank" rel="noopener"><b>Hazır kargo poşeti</b><span>Standart ölçülerde baskısız kargo poşetini sitemizden hemen satın alın.</span><i>Hemen satın al ↗</i></a>
          <a class="xcard" href="tel:+902126516669"><b>Bizi arayın</b><span>Hafta içi satış ekibimizle doğrudan görüşün.</span><i>0212 651 66 69 →</i></a>
        </div></div></section>
      <section class="xi" data-xi="2"><button type="button" class="xh" aria-expanded="false"><span class="xn">03</span>Eprati'yi tanımak istiyorum<span class="xar">→</span></button>
        <div class="xp"><div class="xlinks">
          <a href="{R}hakkimizda/">Hakkımızda<span>2000'den beri entegre poşet ve ambalaj üretimi</span></a>
          <a href="{H}#kurumsal">Fabrikamız<span>Hammaddeden bitmiş ürüne tek çatı altında</span></a>
          <a href="{R}sertifikalarimiz/">Sertifikalarımız<span>Gıdaya uygunluk ve kalite belgeleri</span></a>
          <a href="{R}referanslar/">Referanslar ve örnek işler<span>Bize güvenen markalar</span></a>
          <a href="{H}#ihracat">İhracat<span>Avrupa'dan Amerika'ya</span></a>
          <a href="{R}sss/">Sıkça sorulan sorular<span>Ölçü, baskı, gıda uygunluğu</span></a>
          <a href="{R}kg-adet-hesaplama/">Kg – adet hesaplama<span>Kaç kilo kaç adet eder?</span></a>
        </div></div></section>
      <section class="xi" data-xi="3"><button type="button" class="xh" aria-expanded="false"><span class="xn">04</span>Size ulaşmak istiyorum<span class="xar">→</span></button>
        <div class="xp"><div class="xcontact">
          <a href="tel:+902126516669"><small>Telefon</small>0212 651 66 69<br>0212 651 17 99</a>
          <a href="https://wa.me/905357183598"><small>WhatsApp</small>0535 718 35 98</a>
          <a href="mailto:satis@eprati.com"><small>E-posta</small>satis@eprati.com</a>
          <a href="https://epratiplastic.trustpass.alibaba.com" target="_blank" rel="noopener"><small>Global alıcılar</small>Alibaba.com mağazamız ↗</a>
          <a href="{R}iletisim/"><small>İletişim sayfası</small>Form, saatler ve harita →</a>
          <div class="xloc"><small>Konum</small><b>Beylikdüzü OSB Mah. Mermerciler San. Sit. 8. Cad. No:10/5, 34209 Beylikdüzü / İstanbul</b>
            <span class="xlocb"><a href="https://www.google.com/maps/search/?api=1&amp;query=Eprati+Plastik+Beylikd%C3%BCz%C3%BC+OSB+Mermerciler+Sanayi+Sitesi+8.+Cadde+No:10%2F5+Beylikd%C3%BCz%C3%BC+%C4%B0stanbul" target="_blank" rel="noopener">📍 Haritada aç</a><a href="https://www.google.com/maps/dir/?api=1&amp;destination=Eprati+Plastik+Beylikd%C3%BCz%C3%BC+OSB+Mermerciler+Sanayi+Sitesi+8.+Cadde+No:10%2F5+Beylikd%C3%BCz%C3%BC+%C4%B0stanbul" target="_blank" rel="noopener">🧭 Yol tarifi al</a><a href="https://yandex.com.tr/harita/?text=Eprati+Plastik+Beylikd%C3%BCz%C3%BC+OSB+Mermerciler+Sanayi+Sitesi+8.+Cadde+No:10%2F5+Beylikd%C3%BCz%C3%BC+%C4%B0stanbul" target="_blank" rel="noopener">Yandex</a></span></div>
        </div></div></section>
    </div>
  </div>
  <div class="xfoot wrap"><a href="{KAT}" target="_blank" rel="noopener">Ürün kataloğu (PDF)</a><a href="https://www.eldora.com.tr/" target="_blank" rel="noopener">Online mağaza ↗</a><a href="{R}urunler/">Tüm ürünler</a><a href="{H}?rehber=1">Site rehberi</a><a href="{R}kvkk/">KVKK</a><a href="{R}cerez-politikasi/">Çerez politikası</a><span class="xlang"><span class="flag f-tr"></span>TR · <span class="flag f-en"></span>EN · <span class="flag f-de"></span>DE <em class="soon">yakında</em></span></div>
</div>'''

def mbar(R):
  return f'''<div class="mbar" role="navigation" aria-label="Hızlı iletişim">
  <a href="tel:+902126516669">{ICON_PHONE}Ara</a>
  <a class="wa" href="https://wa.me/905357183598">{ICON_WA}WhatsApp</a>
  <a class="pri" href="{R}poset-asistani/">Teklif Al</a>
</div>'''


def quick(R, show):
  if not show: return ''
  secs=[('market','Market ve Mağaza'),('firin','Fırın ve Pastane'),('eticaret','E-ticaret Ürünleri'),('kuru','Kuru Temizleme'),('sanayi','Sanayi ve Otomotiv'),('hali','Halı Poşeti')]
  links=''.join(f'<a href="{R}poset-asistani/?sektor={k}">{n}</a>' for k,n in secs)
  return f'''<button type="button" class="qtab" id="qtab" aria-controls="qpop" aria-expanded="false"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>Teklif Al</button>
<div class="qpop" id="qpop" role="dialog" aria-label="Hızlı teklif">
  <button type="button" class="qx" data-qclose aria-label="Kapat">×</button>
  <span class="eyebrow">POŞET ASİSTANI · 1 DAKİKA</span>
  <h2 class="qph">Nasıl bir poşet istiyorsunuz?</h2><p>İşinizi seçin, size uygun poşeti birlikte bulalım.</p>
  <div class="qs">{links}</div>
  <a class="btn" href="{R}poset-asistani/">Asistanı başlat →</a>
  <div class="qalt"><a href="tel:+902126516669">0212 651 66 69</a><a href="https://wa.me/905357183598">WhatsApp</a></div>
</div><div class="qbg" data-qclose></div>'''

PJS = json.dumps([[q['name'], purl(q), q['cat'], q['icon'], q['id'], q['draw'], q['koruk'], q['std'], q['ust'], q.get('halitab'), re.split(r'(?<=[.!?])\s', q['desc'], 1)[0], {'d': q['desc'], 'f': q.get('feats', []), 'x': q.get('facts', []), 'z': [[r[1], r[2], (r[4] if len(r) > 4 else 'std')] for r in q.get('sizes', []) if '[' not in r[1]], 'n': q.get('sizenote', ''), 'q': [list(x) for x in q.get('faq', [])][:5], 'img': 'assets/urun/hali-baskisiz.webp' if q['id'] == 'hali-poseti' else '', 'k': q.get('kargo'), 'm': q.get('minq'), 'np': q.get('noprint'), 'kp': q.get('kpk')}] for q in PRODS], ensure_ascii=False)

def nbsp_fix(html):
  """Ölçü ve birimler satır sonunda bölünmesin: '5 cm', '+ 5', '45 × 55' bitişik kalır (yalnız görünen metinde; script/style hariç)."""
  def txt(m):
    s_ = m.group(1)
    s_ = re.sub(r'(\d) (cm|mm|kg|gr|adet|mikron|m)(?=[^\wçğıöşü]|$)', '\\1\u00a0\\2', s_)
    s_ = re.sub(r'(\d|\)) ([+×x]) (?=\d)', '\\1\u00a0\\2\u00a0', s_)
    return '>' + s_ + '<'
  parts = re.split(r'(<script\b.*?</script>|<style\b.*?</style>)', html, flags=re.S)
  return ''.join(p_ if p_.startswith(('<script', '<style')) else re.sub(r'>([^<]+)<', txt, p_) for p_ in parts)

def page(p):
  R = p['root']; H = R or './'
  canon = BASE + p['url']
  ROBOTS_META = ('<meta name="robots" content="noindex, nofollow, noarchive, nosnippet, noimageindex">' + GATE if PROTOTIP
                 else f'<link rel="canonical" href="{canon}">\n<meta name="robots" content="index, follow, max-image-preview:large">')
  ld = ''.join('<script type="application/ld+json">' + json.dumps(x, ensure_ascii=False) + '</script>\n' for x in p['ld'])
  main = (p['html'] if p.get('html') else part(p['main'])).replace('{{R}}', R).replace('{{HOME}}', H).replace('{{NOTICE}}', NOTICE)
  if p.get('prod'): main = prod_fill(main, p['prod'], R)
  if p.get('catk'): main = cat_fill(main, p['catk'], R)
  pgid = {'home.html': 'pg-home', 'asistan.html': 'pg-asistan', 'urun.html': 'pg-urun', 'kategori.html': 'pg-kat', 'sayfa': 'pg-sayfa'}[p['main']]
  foot = part('footer.html').replace('{{R}}', R).replace('{{HOME}}', H).replace('src="logo-beyaz.svg"', f'src="{R}logo-beyaz.svg"')
  return f'''<!DOCTYPE html>
<html lang="tr" class="no-js">
<head>
<script>document.documentElement.className='js'</script>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{p['title']}</title>
<meta name="description" content="{p['desc']}">
{ROBOTS_META}
<meta name="theme-color" content="#2B3787">
<meta property="og:type" content="website">
<meta property="og:locale" content="tr_TR">
<meta property="og:site_name" content="Eprati Plastik">
<meta property="og:title" content="{p['title']}">
<meta property="og:description" content="{p['desc']}">
<meta property="og:url" content="{canon}">
<meta property="og:image" content="{BASE}og-image.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{R}favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{R}assets/site.css?v={VER}">
{ld}</head>
<body data-root="{R}">
{header(R, H, pgid)}
{main}
{foot}
{mbar(R)}
{quick(R, p['main'] not in ('asistan.html',))}
<script>window.EPR_P={PJS};</script>
<script src="{R}assets/app.js?v={VER}" defer></script>
</body>
</html>
'''

os.makedirs(os.path.join(ROOT, 'assets'), exist_ok=True)
open(os.path.join(ROOT, 'assets', 'site.css'), 'w', encoding='utf-8').write(part('site.css'))
open(os.path.join(ROOT, 'assets', 'app.js'), 'w', encoding='utf-8').write(part('app.js').replace('__REFS__', json.dumps(PG.REFG['genel'], ensure_ascii=False)))
for p in PAGES:
  out = os.path.join(ROOT, p['path']); os.makedirs(os.path.dirname(out) or ROOT, exist_ok=True)
  open(out, 'w', encoding='utf-8').write(nbsp_fix(page(p)))
# SSS arama dizini (ana sayfa "Sorunuzu yazın" kutusu): genel + SSS sayfası + her ürünün SSS'leri
_ix = [dict(q=q, a=a, t='Genel', u='sss/') for q, a in FAQ]
for _n, _qs in PG.SSS_GROUPS: _ix += [dict(q=q, a=a, t=_n, u='sss/') for q, a in _qs]
for _p in PRODS: _ix += [dict(q=q, a=a, t=_p['name'], u=purl(_p)) for q, a in _p.get('faq', [])]
_seen = set(); _ix2 = []
for _e in _ix:
  _k = re.sub(r'\W+', '', _e['q'].lower())
  if _k in _seen: continue
  _seen.add(_k); _ix2.append(_e)
os.makedirs(os.path.join(ROOT, 'assets'), exist_ok=True)
open(os.path.join(ROOT, 'assets', 'sss.json'), 'w', encoding='utf-8').write(json.dumps(_ix2, ensure_ascii=False))
today = datetime.date.today().isoformat()
SMAP = os.path.join(ROOT, 'sitemap.xml')
if PROTOTIP:
  # Taramaya izin verilir ki Google sayfalardaki noindex etiketini görüp dizinden çıkarsın.
  # (robots.txt ile engellenirse Google noindex'i göremez ve adres yine listelenebilir.)
  if os.path.exists(SMAP): os.remove(SMAP)
  open(os.path.join(ROOT, 'robots.txt'), 'w').write('# Prototip: tüm sayfalar noindex. Site haritası yok.\nUser-agent: *\nAllow: /\n')
else:
  open(SMAP, 'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    ''.join(f'  <url><loc>{BASE}{p["url"]}</loc><lastmod>{today}</lastmod></url>\n' for p in PAGES) + '</urlset>\n')
  open(os.path.join(ROOT, 'robots.txt'), 'w').write(f'User-agent: *\nAllow: /\nSitemap: {BASE}sitemap.xml\n')
print('ok', [p['path'] for p in PAGES])
