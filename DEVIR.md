# EPRATİ 2027: DEVİR VE TALİMAT DOSYASI

> Bu dosya, eprati.com'un "2027 versiyonu" için yapılan tüm işi başka bir Claude hesabına/oturumuna eksiksiz devretmek için hazırlandı.
> Hazırlanma tarihi: 1 Aralık 2026 · Son commit: depoda `git log -1` ile görülebilir.
> Yeni oturumda **önce bu dosyanın tamamını oku**, sonra çalışmaya başla.

---

## 0. Yeni Claude oturumuna yapıştırılacak ilk mesaj

```
Eprati Plastik'in (eprati.com) 2027 sürümü web sitesini birlikte geliştiriyoruz. Önceki oturumdan
devraldığın iş GitHub'da lkmn34/eprati-2027 deposunda (yayın: https://lkmn34.github.io/eprati-2027/).
Depo kökündeki DEVIR.md dosyasını baştan sona oku; tüm kararlar, yapı, bekleyen işler ve çalışma
kuralları orada. Depoya erişemiyorsan sana eklediğim eprati-2027.zip dosyasını aç, aynı içerik.
Türkçe konuş. Önce durumu kısaca özetle, sonra benden gelen yeni isteğe geç.
```

Yeni hesapta GitHub bağlı değilse: claude.ai, Ayarlar, Bağlayıcılar, GitHub ile bağla. Claude GitHub App'in `lkmn34/eprati-2027` deposuna erişimi olmalı. Bağlantı yoksa zip dosyası yeterli; değişiklikler zip üzerinden yapılır, sonra kullanıcı GitHub'a yükler.

---

## 1. Proje özeti

- **Firma:** Eprati Plastik ve Ambalaj San. Tic. A.Ş. Poşet ve ambalaj üreticisi, Beylikdüzü OSB, İstanbul. 2000'de kuruldu, 2027'de **27 yıl**.
- **Amaç:** eprati.com'un içeriği aynı kalacak ama arayüzü tamamen yeni olacak (2027 sürümü). Müşteri sitede yukarıdan aşağı yönlendirilip **doğru ürünü bulmalı ve teklif istemeli**.
- **Öne çıkan hedefler:**
  1. Ürün bulmak kolay olmalı.
  2. Formlar sade olmalı.
  3. İlk kez gelen müşteri için "Nasıl bir poşet istiyorsunuz?" asistanı olmalı.
  4. Müşteri poşetinin üzerinde kendi logosunu ve yazısını görebilmeli (canlı mockup).
- **Stil:** "Ferah ve sürdürülebilir" ana çizgi (B), biraz da endüstriyel (A). Kurumsal ama samimi. THY'ye de mahalle halıcısına da hitap etmeli.
- **Kurumsal renkler:** lacivert `#2B3787` ve yeşil `#33AA47`; ikisi de vektör logodan alındı.
- **Platform planı:** Şu an GitHub Pages'te statik bir prototip var. **Son hâli gerçek WordPress sitesine** taşınacak; canlı site şu an WordPress + Elementor. SEO ve teknik temizlik en sona bırakıldı.
- **Kullanıcı:** Lokman (footer'da "Powered by Lokman"). GitHub kullanıcı adı `lkmn34`, Drive hesabı `lkmnata34@gmail.com`.

---

## 2. Linkler

| Ne | Link |
|---|---|
| **Prototip (canlı)** | https://lkmn34.github.io/eprati-2027/ |
| **GitHub deposu** | https://github.com/lkmn34/eprati-2027 (dal: `main`, Pages kaynağı `main` / kök klasör) |
| Mevcut canlı site | https://eprati.com |
| E-ticaret mağazası (kargo poşeti) | https://www.eldora.com.tr/ |
| Alibaba mağazası | https://epratiplastic.trustpass.alibaba.com |
| Fabrika videosu (YouTube, ID `Y5AYxRgwYEs`) | https://www.youtube.com/watch?v=Y5AYxRgwYEs |
| YouTube kanalı | https://www.youtube.com/channel/UC_Hg5Dj8rEe2AiyAkmrdrwg |
| Instagram | https://www.instagram.com/epratiplastikofficial/ |
| Facebook | https://www.facebook.com/epratiplastikofficial/ |
| Ürün kataloğu PDF (2022) | https://eprati.com/wp-content/uploads/2022/12/EPRATİ-PLASTİK-ÜRÜN-KATALOĞU-2022.pdf |
| Referans logoları (Google Drive) | https://drive.google.com/drive/folders/1yuUT_LV9BB5xePVGycbvazRkcVsfSjeB |
| İlk brif belgesi (claude.ai artifact) | https://claude.ai/artifact/1rsmJU29q3hd6uUoCkQf5L |

---

## 3. Firma bilgileri (sitede kullanılanlar)

- **Unvan:** Eprati Plastik ve Ambalaj San. Tic. A.Ş. (footer: "© 2027 EPRATİ PLASTİK ve AMBALAJ SAN. TİC. A.Ş. | Powered by Lokman")
- **Adres:** Beylikdüzü OSB Mah. Mermerciler Sanayi Sitesi 8. Cadde No:10/5, 34209 Beylikdüzü / İstanbul
- **Telefon:** 0212 651 66 69 · 0212 651 17 99
- **WhatsApp:** 0535 718 35 98 (`https://wa.me/905357183598`)
- **E-posta:** satis@eprati.com
- **Gıda tescil / kayıt no:** TR-34-K-282635 (2025)
- **İhracat yapılan 16 ülke** (kullanıcı onayladı): ABD, Birleşik Krallık, İsveç, Fransa, Almanya, Polonya, Macaristan, Romanya, Bulgaristan, Sırbistan, Gürcistan, Azerbaycan, Irak, Libya, Moğolistan, Kırgızistan
- **Güven şeridi:** 2000 kuruluş · 27 yıl · Gıdaya uygun · 16 ülke
- **Harita linkleri:** Google Maps arama ve yol tarifi, Yandex (sorgu: `Eprati Plastik Beylikdüzü OSB Mermerciler Sanayi Sitesi 8. Cadde No:10/5 Beylikdüzü İstanbul`)

---

## 4. Tasarım sistemi

- **Renkler** (`tools/parts/site.css` içinde `:root`):
  - `--navy:#2B3787`, `--ink:#191B45`, `--mut:#4D5170`, `--line:#DDE1EA`
  - `--green:#24803A` (metin için koyulaştırılmış yeşil), `--leaf:#33AA47` (marka yeşili), `--lg:#E8F3E3`, `--sel:#EEF7F0`
  - `--dark:#1B1D5C`, `--dark2:#272A78`, `--bg:#F7F9F6`, `--onDark:#CDD0EC`
- **Yazı tipleri:** başlıklarda Plus Jakarta Sans (600/700/800), metinde Inter (400/500/600); ikisi de Google Fonts. Asistandaki baskı editöründe ayrıca Montserrat ve diğer Google Fonts seçenekleri var.
- **Logolar:** `logo.svg`, `logo-beyaz.svg`, `favicon.svg`. Hepsi kullanıcının gönderdiği vektör PDF'ten (`tools/kaynak/Eprati_Vektor_Logo.pdf`) üretildi.
- **Biçim dili:**
  - Yuvarlak köşeler (14–26 px), ince çerçeveler, açık gri-yeşil zemin.
  - Lacivert birincil buton, yeşil "dönüşüm" butonu (Teklif gönder, WhatsApp).
  - Yer tutucular sarı ve kesik çizgili `.ph` etiketi ya da çizgili `.phimg` kutusu. Bunlar "gerçek bilgi veya fotoğraf gelecek" anlamına gelir.
- **Erişilebilirlik:** Dokunma alanı en az ~40 px. Odak halkası var. `prefers-reduced-motion` destekleniyor. Mobil kırılımlar 980 / 760 / 640 / 360 px.

---

## 5. Teknik yapı

Statik, çok sayfalı bir site. Bütün sayfalar Python ile **tek bir üretim betiğinden** üretiliyor. Elle HTML düzenlenmez.

```
eprati-2027/
├─ DEVIR.md                ← bu dosya
├─ README.md
├─ index.html, 404.html, robots.txt, og-image.png   ← ÜRETİLİR (sitemap.xml yalnızca PROTOTIP=False iken)
├─ logo.svg, logo-beyaz.svg, favicon.svg
├─ assets/
│  ├─ site.css, app.js     ← ÜRETİLİR (tools/parts'tan kopyalanır, app.js'e referans listesi gömülür)
│  ├─ ihracat-haritasi.svg ← tools/kaynak/harita/gen.mjs ile üretildi (noktalı dünya haritası)
│  ├─ mockup/atlet.png, elgecme.png, kulplu.png   ← maket motorunun ÇİZİM görselleri (fotoğraf değil; cizim-uret.py üretir)
│  (isler/ klasörü 1 Aralık 2026'da kaldırıldı: gerçek fotoğraflar şimdilik sitede yok)
│  └─ refs/*.webp (80 logo) + turkish-support-services.png
├─ poset-asistani/, urunler/..., hakkimizda/, sertifikalarimiz/, referanslar/, sss/,
│  iletisim/, kvkk/, musteri-aydinlatma-metni/, veri-sorumlusuna-basvuru-formu/,
│  ticari-ileti-acik-riza-metni/, cerez-politikasi/          ← ÜRETİLİR (her biri index.html)
└─ tools/
   ├─ build.py             ← ANA ÜRETİCİ: python3 tools/build.py
   ├─ pages.py             ← kurumsal ve yasal sayfaların içerikleri (HAKKIMIZDA, sertifika_html, ILETISIM, KVKK…)
   ├─ parts/
   │  ├─ home.html         ← ana sayfa gövdesi
   │  ├─ asistan.html      ← Poşet Asistanı gövdesi
   │  ├─ urun.html         ← ürün sayfası şablonu ({{P_*}} yer tutucuları)
   │  ├─ kategori.html     ← kategori sayfası şablonu
   │  ├─ footer.html
   │  ├─ site.css          ← TÜM stiller (~1000 satır)
   │  ├─ app.js            ← TÜM JS (~680 satır)
   │  ├─ products.json     ← 4 kategori + 24 ürün verisi
   │  └─ refs.json         ← referans logoları: genel / kuru / hali grupları
   ├─ kaynak/              ← orijinal girdiler ve yardımcı betikler (siteye yüklenmez)
   │  ├─ Eprati_Vektor_Logo.pdf
   │  ├─ mockup/ (cizim-uret.py: GÜNCEL maket üretici, vektör çizim → kanal PNG; mockup-temizle.py: eski fotoğraf betiği, artık kullanılmıyor; atlet-foto-maket.py: ŞOK poşeti fotoğrafından yalnızca atlet maketinin gölge kanalını üretir, logo silinir, kırışıklık azaltılır — orijinal fotoğraf depoda yok, yedeği kullanıcıdan istenir)
   │  ├─ harita/ (gen.mjs + package.json: d3-geo, topojson-client, world-atlas)
   │  └─ logolar/ (logo-isle.py: kırp, boyutla, WebP'ye çevir; drive-dosya-isim.txt: Drive dosya adı ile marka adı eşleşmesi)
   └─ test/
      ├─ smoke.py          ← ana sayfa, asistan ve ürün; mobil + masaüstü; taşma ve JS hatası kontrolü
      └─ tum-sayfalar.py   ← 13 sayfa; taşma, küçük dokunma alanı, JS hatası; ekran görüntüsü alır
```

### Çalışma döngüsü
```bash
python3 tools/build.py                      # tüm sayfaları üretir, ?v= önbellek sürümünü günceller
python3 -m http.server 8765 &               # yerel önizleme: http://localhost:8765/
pip install playwright && playwright install chromium   # ilk kez
python3 tools/test/smoke.py                 # hızlı kontrol
python3 tools/test/tum-sayfalar.py          # tüm sayfalar
git add -A && git commit -m "…" && git push origin main  # 1–2 dk sonra Pages'te yayında
```

### `build.py` hakkında bilinmesi gerekenler
- `BASE = 'https://lkmn34.github.io/eprati-2027/'`. Alan adı değişince yalnızca burası güncellenir; canonical, sitemap ve JSON-LD buradan beslenir.
- `PROTOTIP = True`: site arama motorlarına **kapalı** (kullanıcı kararı: Google'da "eprati" aranınca prototip asla çıkmamalı). Tüm sayfalarda `noindex, nofollow, noarchive, nosnippet, noimageindex`; canonical yok; `sitemap.xml` üretilmez; `robots.txt` taramaya izin verir (Google noindex'i görebilsin diye, Disallow eklenmez). Gerçek alan adına geçerken `False` yapılır.
- `PAGES` listesi:
  - ana sayfa, asistan, 24 ürün, 4 kategori
  - `SP` listesi: `pages.py` içeriğiyle üretilen 11 kurumsal/yasal sayfa ve `/urunler/`
- `header()`: logo, arama (`#gq`), "Teklif Al", "Menü" butonu ve niyete göre menü (`#xmenu`). Menüde 5 niyet var:
  1. Poşetimi bulmak istiyorum
  2. Teklif almak istiyorum (içinde Eldora kartı var)
  3. Tasarımımı görmek istiyorum
  4. Sizi tanımak istiyorum
  5. Size ulaşmak istiyorum (konum kartıyla)
- Göreli yollar `{{R}}` ile, ana sayfa linki `{{HOME}}` ile yazılır. Üretimden sonra hiçbir `index.html` içinde `{{` kalmamalı.
- `prod_fill()`:
  - Kargo poşeti sayfasına Eldora kutusu ekler.
  - Kuru temizleme ve halı poşeti sayfalarına `{{P_CLIENTS}}` yerine müşteri logosu bloğu koyar (`pages.clients_html`).
- `app.js` içindeki `__REFS__` metni, üretim sırasında `refs.json` dosyasındaki `genel` listesiyle değiştirilir (ana sayfadaki kayan logo şeridi).
- `window.EPR_P` her sayfaya ürün listesini gömer (arama ve asistan için).
- JSON-LD (Organization, Product, BreadcrumbList), `sitemap.xml`, `robots.txt` ve `404.html` otomatik üretilir.

### Tarayıcı uyumu
Chrome, Safari (eski iOS dahil), Firefox, mobil. Eski Safari için `?.` ve `inset` kullanılmadı. `-webkit-` önekleri var.

---

## 6. Sayfalar ve özellikler

### Ana sayfa (`tools/parts/home.html`), bölüm sırası
1. **Hero:** arama, asistan kartı ve güven şeridi.
2. **Sektörler.**
3. **Teklif nasıl alınır:** tek, sabit beyaz atlet (dönmez; kullanıcı istedi) ve 3 adım.
4. **Ürünler:** 4 kategori ve küçük bir katalog PDF linki. Kullanıcı büyük katalog bandını beğenmedi, küçük link kaldı.
5. **Kurumsal:** arka planda sessiz YouTube videosu.
6. **İhracat:** noktalı dünya haritası (16 ülke, üzerine gelince ülke adı çıkar) ve Alibaba kartı.
7. **İşler:** örnek iş kaydırıcısı ve iki sıra kayan referans logoları (hız `mqSpeed()` ile sabit: 45 ve 38 piksel/saniye; eskisi çok hızlıydı). Gerçek fotoğraflar kaldırıldı; ŞOK ve Turkish Support Services kartları ürün ikonuyla, diğerleri "Yakında" kartı.
8. **SSS.**
9. **İletişim çağrısı.**

### Poşet Asistanı (`/poset-asistani/`)
Akış (1 Aralık 2026, kullanıcı kararı): **önce ölçü, sonra tasarım**. Amaç müşteriyi hızlıca teklife götürmek; "kendi tasarımımı yapabiliyorum" hissi müşteriyi çeker. Tasarım birebir olmak zorunda değil.
- **Görünen adımlar:** Sektör, Ürün, Ölçü, Tasarım, Önizleme, İletişim (Önizleme yalnız atlet/el geçmeli/kulpluda var; diğerlerinde 5 adım). Teknik sıra `order()`: `[0,2,3,4,8,5,6,7]`; 8 = Önizleme, 6 = e-posta kodu, 7 = bitiş.
- **Ürün adımı:** Sektöre göre yalnızca ilgili gerçek ürünler (`SECP`, eprati.com kategorilerinden) + "Siz önerin". İlgisiz ürün çıkmaz (ör. tekstilde bobin yok). Kuru temizleme ve halı tek sektör (`kt`); eski `?sektor=hali` linki `kt`'ye gider.
- **Ölçü adımı:** ürünün standart ölçüleri (`std`) + "Özel ölçü" + "Bilmiyorum". Özel ölçüde En / Boy, **körük yalnız atlet ve kulpluda** (kulpluda "dip körüğü"). Yanında ölçüye göre canlı taslak. Sınırlar: en 5–200, boy 5–300 cm, körük ≤ en. Seçimden sonra kendiliğinden "Poşete ne koyacaksınız?" ekranına geçer (isteğe bağlı, atlanabilir).
- **Tasarım adımı (taslak):** düz vektör taslak (`drawTaslak`), seçilen ölçünün oranında çizilir (uzun poşet uzun görünür), ölçü okları ve baskı alanı santimetreye göre hesaplanır. Güvenli baskı alanı: kenarlardan ve alttan 5'er cm boşluk (küçük poşette en %15 / boy %12'ye düşer; kulpluda dip körüğünün üstünde kalır; kullanıcı kararı). Baskı varsayılanı "1–3 renk logo" (editör hemen açık). Çizimi olmayan ürünlerde (plast kağıt, bobinler) taslak yok; tek sütun, sadece logo/tasarım yükleme.
- **Önizleme adımı (Modelle):** aynı tasarım gölgeli poşet çiziminin (maket motoru) üzerinde "aşağı yukarı" gösterilir. `MODELLE=false` yapılırsa adım tamamen kalkar (kullanıcı ileride kaldırabilir dedi).
  - Poşet rengi ve kulp rengi seçilebilir. Renk ipuçları WCAG kontrastıyla hesaplanır; PAIR/PAIRTXT/CLASH tabloları var.
  - Logo yüklenebilir. Beyaz veya tek renk arka plan otomatik kaldırılır (`prepLogo`).
  - Logosuz da olur: firma adı büyük ve ortada, slogan, telefon/web ve adres (2 satır) altta.
  - Her öğenin kendi yazı tipi (Google Fonts), boyutu ve rengi var; sürükleyerek yeri değiştirilebilir. Gelişmiş ayarlar katlanır.
  - Güvenli baskı alanı gösterilip gizlenebilir. Alanlar kullanıcının çizdiği gibi, oransal `SAFE={atlet:[.174,.437,.835,.904], elgecme:[.109,.283,.908,.913], kulplu:[.093,.387,.915,.889]}`.
  - Baskı tarafı: tek yüz / çift aynı / çift ayrı (ön ve arka ayrı tasarlanır).
  - Yerleşim iki geçişli: öğeler ölçülür, çakışmalar boşlukla çözülür, sonra alana sığdırılır. Yazılar üst üste binmez.
- **İletişim adımı:**
  - Üyelik yok. **E-postaya doğrulama kodu gider.** Kullanıcının bunu önceden bildiği açıkça yazıyor.
  - GitHub Pages'te e-posta gönderilemediği için **demo kod ekranda gösteriliyor.** Gerçek gönderim WordPress'te yapılacak.
- **Sektör → ürün (`SECP`):** market: atlet, el geçmeli, kulplu · fırın: ekmek, el geçmeli, rulo manav, kulplu · manav: rulo manav, atlet · gıda: bakliyat, plast kağıt, koli-kasa, dondurma-buz · e-ticaret: kargo, bantlı torba (+Eldora kutusu) · kuru temizleme ve halı: kuru temizleme, halı · tekstil: OPP-CPP, OPP-CPP bantlı, jelatin, taşıma torbası · sanayi: torba, bantlı, kilitli, fermuarlı kilitli, oto lastik, bardak, film bobin.
- **Dış bağlantılar:** `?sektor=..`, `?urun=<id>&en=&koruk=&boy=&renk=&kulp=` (ürün sayfasından; doğrudan Tasarım adımı açılır), eski `?tip=atlet|elgecme|kulplu` hâlâ çalışır.
- Asistan **fiyat vermez** (kullanıcı kararı).

### Maket motoru
- `assets/mockup/*.png` kanalları:
  - R = gölge × 127,5
  - G = gövde maskesi
  - B = kulp maskesi
  - A = saydamlık
- Renk piksel piksel değiştirilir; baskı katmanı gölgeyle harmanlanır.
- Görseller `tools/kaynak/mockup/cizim-uret.py` ile üretilir (1 Aralık 2026): SVG yollarıyla elle çizilmiş poşet (gerçek ürün fotoğraflarından ölçülen oranlar), `rsvg-convert` ile çizilip kanal düzenine çevrilir. Tuval boyutları eski fotoğraf maketleriyle aynı (atlet 413×620, elgecme 524×620, kulplu 620×476), bu yüzden `SAFE`, `MOCK` ve `FACE` değişmedi. Yeni ürün çizimi eklemek için bu betiğe bir `build(...)` bloğu eklenir, `products.json` içine `mock`, `app.js` içine `MOCK`/`SAFE`/`FACE` girdileri yazılır.

### Ürün sayfaları (24 adet) — `tools/parts/products.json`
| Kategori | Ürünler |
|---|---|
| Mağaza (`magaza-ambalajlari`) | atlet-poset (6 ölçü, maket var), el-gecmeli-poset (5, maket var), kulplu-poset (6, maket var), kargo-poseti (+Eldora) |
| Gıda (`gida-ambalajlari`) | rulo-manav-poseti, bakliyat-poseti, plast-kagit, koli-kasa-poseti, ekmek-poseti, dondurma-buz-poseti |
| Tekstil ve Temizlik (`tekstil-ve-temizlik-ambalajlari`) | kuru-temizleme-poseti (5 ölçü, 8 müşteri logosu), hali-poseti (3, 25 müşteri logosu), opp-cpp-torba, opp-cpp-bantli-torba, opp-film-bobin, jelatin, tasima-torbasi |
| Endüstriyel (`endustriyel-ambalajlar`) | torba, bantli-torba, bardak-poseti, fermuarli-kilitli-torba, kilitli-torba, oto-lastik-poseti, film-bobin |

- URL yapısı canlı siteyle aynı: `/urunler/<kategori>/<ürün>/`.
- **Ölçü en üstte** (ürün adının altında): standart ölçü çipleri + "Özel ölçü" (En/Boy, körük yalnız atlet ve kulplu). Seçince "Ölçü görseli" sekmesi açılır; bu sekme artık ölçüye göre çizilen taslak (`drawTaslak`). Alttaki standart ölçü tablosundan seçim de üstteki seçimi değiştirir.
- Galeri sekmeleri: Önizleme (maket), Ölçü görseli (taslak), Renk skalası, İş örnekleri.
- "Bu poşeti tasarla →" seçilen ölçü ve renkle asistanın Tasarım adımını açar. Teklif formu 2 adım (Renk ve baskı, İletişim); ölçüyü üstten alır.
- Ölçü verisi `build.py` içinde hesaplanır: `std` (metinden ayrıştırılan [en, körük, boy]; emin olunamayan satır seçilemez), `koruk` (`KORUKLU`), `draw` (maket tipi ya da `duz`; `CIZIMSIZ` hariç), `ust` (`bant` / `kilit` üst detayı). **Varsayım:** kulplu tablosundaki "49 × 28 × 10 cm" en × boy × dip körüğü olarak okundu; kullanıcı doğrulamalı.
- İçerikler canlı siteden alındı. **Atlet 2–5 numara ölçüleri hâlâ `[ÖLÇÜ]`** olarak duruyor.

### Kurumsal ve yasal sayfalar (`tools/pages.py`)
- `/hakkimizda/`: hikâye, rakamlar, 5 adımlı üretim süreci (yatay kayar), vizyon, misyon, değerler. Fotoğraf yer tutucuları var.
- `/sertifikalarimiz/`: öne çıkan Gıda Tescil kartı (kayıt no kopyalanır, bu belgeyle üretilen ürünler listelenir), diğer belgeler listesi, büyük görüntüleyici (oklar ve ESC ile), "kime ne ifade ediyor" bölümü, tedarikçi çağrısı. Belge verisi `CERTS` listesinde. Görsel dosyaları `assets/sertifikalar/` klasörüne konacak (dosya adı 5. alana yazılır).
- `/referanslar/`: 48 genel logo (8'i yalnızca yazı), örnek işler, çağrı.
- `/sss/`: 5 konu başlığında 17 soru.
- `/iletisim/`: iletişim kartları, konu seçmeli demo form, tıklayınca yüklenen Google harita (KVKK uyumlu).
- `/kvkk/` merkez sayfası, `/musteri-aydinlatma-metni/`, `/veri-sorumlusuna-basvuru-formu/` (demo form ve yazdırma), `/ticari-ileti-acik-riza-metni/`, `/cerez-politikasi/` (çerez tablosu).
- `/urunler/`: tüm ürünler, sabit grup çipleri, Eldora bandı.

### Genel bileşenler (`app.js`)
- **Site içi arama:** ürünler, sektörler ve sayfalar. "kargo satın al" yazılınca ilk sonuç Eldora.
- **Niyete göre menü:** masaüstünde açılır panel; mobilde akordeon, hepsi kapalı açılır.
- **"Yeni sitemizi beğendiniz mi?" kutusu:** sağ altta, yıldız ve isteğe bağlı yorum, `localStorage`'da saklanır. 2–3 ay sonra kapatılması düşünülüyor.
- **Teklif Al:** kayan sekme ve panel. 1880 px ve üstü ekranlarda kendiliğinden açılır.
- **Mobil alt bar:** Ara / WhatsApp / Teklif Al.
- **Dil seçici:** TR; EN ve DE "yakında".
- **Demo formlar** (`form[data-demoform]`): zorunlu alan kontrolü yapar ve "alındı" mesajı gösterir. Gerçek gönderim WordPress'te.

---

## 7. Kullanıcının verdiği kararlar ve tercihler (bunlara uy)

1. İçerik aynı, arayüz tamamen yeni. Klasik menü yok; menü "Ne yapmak istiyorsunuz?" diye soran niyete göre bir menü. Linkler gerçek ve tıklanabilir olmalı.
2. "Havayolundan mahalle halıcısına" cümlesi **kullanılmayacak**.
3. Yıl **27**. "6 ürün / 7 ürün" sayaçları kaldırıldı. Footer'da © **2027** ve "Powered by Lokman" yazar.
4. Hero'daki uçan poşetler, iş örneklerindeki bilgi yazıları ve formun altındaki poşet logoları kaldırıldı.
5. Asistan sade olmalı. **Üyelik yok, e-postaya doğrulama kodu var.** **Fiyat verilmez.** Önce ölçü, sonra tasarım; körük yalnız atlet ve kulpluda; sektörde ilgisiz ürün gösterilmez.
6. Maket varsayılanları: atlet beyaz ve baskısız; kulplu beyaz poşet, siyah kulp; el geçmeli beyaz. Baskı renklerine beyaz da eklendi.
7. Menünün 5. maddesinin adı "**Size ulaşmak istiyorum**". İçinde konum kartı var.
8. Kargo poşeti satışları **Eldora**'ya yönlendiriliyor.
9. **Referans logoları:**
   - Kuru temizleme ve halı yıkama firmalarının logoları **yalnızca** ilgili ürün sayfalarında görünür.
   - Diğerleri ana sayfada ve Referanslar sayfasında görünür.
   - Drive'da logosu olmayan referans sitedeki gibi kalır (yazı kartı). Drive'da olan sitedekinin yerini alır.
   - Drive'daki dosya adı kuralı: `N-1` = halı, `N-2` = kuru temizleme, diğerleri genel.
10. SEO ve KVKK/çerez teknik temizliği **en son** yapılacak.
11. Kullanıcı övgü değil, **dürüst ve objektif değerlendirme** istiyor; eleştiriyi kabul ediyor.
12. Prototip Google'da **asla** çıkmamalı (`PROTOTIP=True`, noindex).
13. **Şimdilik sitede gerçek fotoğraf yok** (1 Aralık 2026 kararı). İş örneği fotoğrafları (`assets/isler/`) ve orijinal poşet fotoğrafları (`tools/kaynak/mockup/*-orijinal.png`) depodan çıkarıldı; ana sayfa, referanslar ve ürün galerilerinde ikon/yer tutucu var. Asistandaki poşet görselleri artık **çizim** (`cizim-uret.py`); diğer ürünler de çizimle eklenecek. YouTube fabrika videosu yerinde duruyor. Yeni fotoğraf eklemeden önce kullanıcıya sor.

---

## 8. Bekleyen işler ve kullanıcıdan beklenen bilgiler

Sitede sarı, kesik çizgili `.ph` kutularıyla işaretliler.

**Kullanıcıdan gelecekler:**
- [ ] Diğer ürünlerin **çizimleri** (kullanıcı kararı: fotoğraf değil, gerçek ürüne sadık çizim). `tools/kaynak/mockup/cizim-uret.py` içine eklenir; `products.json` `mock` alanı ve `app.js` `MOCK`/`SAFE`/`FACE`.
- [ ] **Fabrika ve üretim fotoğrafları** (Hakkımızda; ana sayfa #kurumsal bölümü). Canlı sitede fabrika fotoğrafı bulunamadı; Elementor arka planı olabilir, tarayıcıyla bakılması lazım.
- [ ] **Sertifikalar:** belge görselleri, adları, numaraları, tarihleri ve kuruluşları. 2.–7. belgeler bilinmiyor. "ISO 45001" yalnızca canlı sitedeki dosya adından tahmin edildi; **doğrulanmalı**. Gıda tescilini verenin "T.C. Tarım ve Orman Bakanlığı" olduğu da varsayım.
- [ ] Atlet poşetin **2–5 numara ölçüleri**.
- [ ] **Çalışma saatleri**, **MERSİS no**, çerez süreleri. (Teslim süresi geldi: baskılı işlerde klişe onayından sonra 15 gün.)
- [ ] Canlı sitedeki sayaçlar (m², müşteri sayısı vb.).
- [ ] Eksik referans logoları: THY, Volvo, ŞOK, Garanti Bankası, Seyidoğlu, Sultanbacı, Çiğköftem, Zırhlı. Şu an yazı kartı olarak duruyorlar.
- [ ] Google Haritalar işletme profili linki (varsa).
- [ ] Ek iş örneği fotoğrafları.

**Yapılacak geliştirmeler:**
- [x] İpek Pişmaniye yapay zekâ görseli kaldırıldı (1 Aralık 2026, tüm gerçek iş fotoğraflarıyla birlikte).
- [ ] **Yasal metinler** (KVKK, aydınlatma, açık rıza, çerez) canlı siteyle aynı yapıda ama **taslak**; her sayfada sarı not var. Canlı siteden birebir alınamadı. **WordPress'e geçişte resmî metin birebir aktarılmalı.**
- [ ] **EN/DE sayfaları.**
- [ ] **WordPress'e geçiş** (aşağıda).
- [ ] **SEO ve KVKK:** çerez onay paneli (YouTube, Google Fonts, Maps, Analytics, Clarity, Meta Pixel), meta ve şema kontrolü, 301 yönlendirmeleri.
- [ ] **Arama terimi havuzu (Google Ads için):** ana sayfa SSS arama kutusuna yazılan ifadeler `window.dataLayer`'a GA4 `search` olayı olarak gidiyor (`search_term`, `sonuc_sayisi`, `kaynak`). Canlıda GA4/GTM çerez onayıyla kurulunca toplanır. Yapılacaklar: GA4'te `search_term` özel boyutu ve rapor; **sonuç bulamayan aramalar** ayrı liste (yeni SSS ve anahtar kelime adayı); dönemsel olarak dışa aktarılıp Google Ads anahtar kelime ve negatif kelime çalışmasında kullanılacak. WordPress eklentisinde ayrıca kendi veritabanına kayıt düşünülebilir.

---

## 9. WordPress'e geçiş planı (konuşulan)

- Canlı site WordPress + Elementor. 2027 sürümü **özel bir tema ve eklenti** olarak kurulacak:
  - Tema: bu HTML/CSS/JS'in parçalanmış hâli.
  - Eklenti: Poşet Asistanı, teklif talepleri paneli, **gerçek e-posta doğrulama kodu**, geri bildirim kayıtları, form gönderimleri.
- Kurulumu Claude, kullanıcının bilgisayarından yapabilir (Claude masaüstü uygulaması, Chrome eklentisi).
- **Kurallar:**
  - Önce **test sitesi** (staging).
  - Geri alınamaz adımlardan önce kullanıcıya **sorulur**.
  - **Şifreleri kullanıcı kendisi girer.**
- URL'ler canlı siteyle aynı tutuldu (`/urunler/...`, `/hakkimizda/`, `/kvkk/`...). Bu SEO kaybını azaltır.

---

## 10. Çalışma kuralları (önceki oturumdan çıkanlar)

- Her değişiklikten sonra `build.py`'yi çalıştır, sonra **mobil (390 ve 360 px) ve masaüstünde (1366 px)** test et: yatay taşma 0 olmalı, JS hatası olmamalı. Sonra commit at ve push'la. Commit mesajları Türkçe ve açıklayıcı.
- Yalnızca `tools/parts/`, `tools/pages.py` ve `tools/build.py` düzenlenir. **Üretilen HTML'lere elle dokunulmaz.**
- CSS sınıf çakışmalarına dikkat et. Örneğin referanslar sayfasındaki `.rworks` ve `.rwork` ana sayfadaki `.works` ile çakıştı ve görselleri kırptı; o yüzden ayrıldılar. `.chips` sınıfı yalnızca `.cform` içinde stilleniyor.
- Sitedeki Pages sürümü 1–2 dakikada güncellenir. Kullanıcı eski hâli görürse sayfayı yenilemesi yeterli; `?v=` ile önbellek bozuluyor.
- Kullanıcı telefondan ekran görüntüsüyle geri bildirim veriyor. Görüntüdeki sorunu yerelde yeniden üretip düzelt.
- Bilinmeyen bilgi **uydurulmaz**; `ph()` yer tutucusuyla işaretlenir.

---

## 11. Önemli dosya ve fonksiyon referansı

| Ne arıyorsun | Nerede |
|---|---|
| Menü metinleri ve linkleri | `tools/build.py` → `header()` |
| Footer | `tools/parts/footer.html` |
| Ürün verisi | `tools/parts/products.json` |
| Referans logoları | `tools/parts/refs.json` + `assets/refs/` |
| Kurumsal ve yasal sayfa metinleri | `tools/pages.py` (`HAKKIMIZDA`, `CERTS`, `ILETISIM`, `MUSTERI`, `CEREZ`, `SSS_GROUPS`…) |
| Asistan adımları | `app.js` → `drawQ()`, `order()`, `canGo()`, `SECP`, `sizeOpts()`, `applySize()`, `CON`, `MODELLE` |
| Ölçüye göre taslak | `app.js` → `tGeom()` (şekil, cm), `drawTaslak()` (çizim, ölçü okları, baskı alanı) |
| Baskı alanları | `app.js` → `SAFE` |
| Maket ve baskı çizimi | `app.js` → `buildPrint`, `prepLogo` |
| Sektöre göre öneriler | `app.js` → sektör listesi (`SP`) |
| Arama indeksi | `app.js` → arama bloğu |
| Geri bildirim kutusu | `app.js` → feedback bloğu, `.fb` CSS |
| İhracat haritası | `assets/ihracat-haritasi.svg` (üretici: `tools/kaynak/harita/gen.mjs`) |

---

*Bu dosya depoda (`DEVIR.md`) ve gönderilen zip içinde bulunur. Yeni oturumda iş bittikçe bu dosyayı güncel tut.*

14. **Atlet maketi (Önizleme adımı) 1 Aralık 2026'dan itibaren ŞOK poşeti şeklinde** (`assets/mockup/atlet.png`, `atlet-foto-maket.py ... 0.25`). Gölge haritası kırışıklığı %75 azaltılmış; fotoğraf, logo ve yazı sitede yok. El geçmeli ve kulplu maketler çizim olarak kaldı.
15. **"Poşette gör / Önizleme" adımı kaldırıldı** (1 Aralık 2026, kullanıcı kararı): `MODELLE=false` (app.js). Adımlar 5: Sektör, Ürün, Ölçü, Tasarım, İletişim. Müşterinin son tasarımı İletişim adımında sağ paneldeki taslak görselinde görünür. Geri getirmek için `MODELLE=true`; ŞOK maketi (madde 14) kodda hazır duruyor.
16. **Ana sayfa "Poşetinizi tasarlayın, teklif alın" bölümü** (1 Aralık 2026): sol pencerede fotoğraf/maket yok; vektör atlet poşet (`drawTaslak`) üzerinde ~11,5 sn'lik döngülü animasyon (firma adı yazılır, telefon ve logo gelir, imleç renk düğmelerine tıklar, poşet boyanır). Kod: app.js "Ana sayfa: Poşetinizi tasarlayın" bloğu (`frame(t)` zaman çizelgesi); ekrandan çıkınca/sekme gizlenince durur; `prefers-reduced-motion` için sarı, tamamlanmış sabit hal. Site bitince buraya nasıl tasarım yapılıp teklif alınacağını anlatan gerçek tanıtım animasyonu konacak.
17. **2 Aralık 2026 ana sayfa düzeltmeleri (kullanıcı kararı):** ana sayfada üst arama çubuğu yok (hero'daki arama yeterli; diğer sayfalarda var). Hero rozeti kaldırıldı, başlık "GÜVEN VE İSTİKRAR.". Sektörler 5'e indi: Market ve Mağaza, Fırın ve Pastane, E-ticaret Ürünleri, Kuru Temizleme ve Halı Poşeti, Sanayi ve Otomotiv (manav/gıda/tekstil sektörleri kalktı). Ürün listeleri `SECP` (app.js); "Siz önerin" yalnızca `SECOZ` sektörlerinde (market, fırın, sanayi). Aynı 5 sektör hero kartında, sektör kartlarında, hamburger menüde, yüzen asistanda (build.py `quick()`/`header()`) ve site aramasında. Fırın'daki "Kasa Poşeti" = Koli-Kasa Poşeti; "Kasa İçi Poşet" eprati.com'da ayrı ürün olarak yok, eklenmedi. "Ölçüyü bilmiyor musunuz?" bandı kaldırıldı. Referans kartları: yalnızca ikon + yeşil ürün adı etiketi, 4'lü slider.
18. **Impeccable denetimi (2 Aralık):** Skill geçici klasöre kuruldu (projeye eklenmedi), `impeccable detect` + elle kontrol çalıştırıldı, 15/20 çıktı; P1–P3 düzeltildi: mobil menü düğmesine `aria-label`, dokunma alanları (masaüstü ≥24 px, mobil 44 px), harita iğnelerine geniş tıklama alanı, kontrast (logo kutuları, arama yer tutucusu, WhatsApp kartı, yer tutucu görseller, Eldora etiketi), `prefers-reduced-motion` ile iğne animasyonu kapanır, açılır asistanda h3→h2 (başlık sırası), `text-wrap: balance/pretty`, Hakkımızda paragraf genişliği 60ch, sertifika kartı üst şeridi yan şerit yerine küçük etiket. Bilerek bırakılanlar: Inter yazı tipi (marka kararı), kayan logo şeridi (hareket azaltmada duruyor), çizgili yer tutucu zemin (gerçek fotoğraflar gelince kalkar). Yeniden denetim: yer tutucular dolunca `impeccable detect` tekrar çalıştırılmalı.
19. **Halı poşeti sayfası (2 Aralık):** Ürüne özel düzen (`hali_fill` build.py, `HT`/`drawHali` app.js). Veri `products.json` → `halitab` (11 satır: genişlik, 1 kg'da metre, kullanım; kullanıcı tablosu, 38/42 cm şimdilik yok). Baskı türü kartları: Baskısız / Standart baskılı / Özel baskılı (üçünde ölçü aynı; fotoğraflar `assets/urun/hali-*.webp`, özel baskıda canvas rulo + logo). Ölçü seçici (kullanıma göre), metre çubuklu tablo, "Bobin darası düşülür" bölümü + SVG animasyon (bobin ağırlığı rakamı verilmedi, bilinmiyor). Ürün SSS'leri `faq` alanında: ürün sayfasında bölüm + FAQPage JSON-LD + SSS sayfasında ürün adıyla grup (her ürüne `faq` eklenince otomatik). Asistan halı için henüz özel akış içermiyor (sonraki adım: baskısız/standartta tasarım adımı atlanacak).
20. **Asistan ve sektörler (2 Aralık):** "Kuru Temizleme ve Halı Poşeti" ikiye ayrıldı: `kuru` (Kuru Temizleme) ve `hali` (Halı Poşeti); sıra: Market, Fırın, E-ticaret, Kuru Temizleme, Sanayi ve Otomotiv, Halı Poşeti (6 kutu, 2'li ızgara). Eski `?sektor=kt` → `kuru`. Tek ürünlü sektörde ürün adımı otomatik geçilir. Halı poşetinde asistan: 3. adım "Ne paketleyeceksiniz?" (tablodaki halı türleri; altında genişlik ve 1 kg ≈ metre; "Ölçümü biliyorum" ile yalnız genişlik; "Bilmiyorum"), içerik alt adımı yok; 4. adım "Baskı türünü seçin" (Baskısız / Standart baskılı / Özel baskılı; poşet rengi ve baskı tarafı yok, özelde logo yükleme); özette "Satış: Net kg, bobin darası düşülür".
21. **Halı poşeti malzeme ve asistan (2 Aralık):** Malzeme seçimi eklendi: `MATS` = Şeffaf · LDPE (tamamen şeffaf) / Buzlu · MDPE (buzlu). Kullanıcı mesajında hem "HDPE ve LDPE" hem "MDPE buzlu" geçti; MDPE kullanıldı, teyit bekleniyor. Ürün sayfasında malzeme kartları, rulo çizimi şeffaf/buzlu değişir, form ve özette "Malzeme". Asistanda halı için "Ölçümü biliyorum" kaldırıldı (yalnız halı türleri + Bilmiyorum), 4. adımda önizleme notu yerine seçilen baskı türünün fotoğrafı, malzeme seçimi; özette Malzeme.
22. **Asistan ürüne özel (2 Aralık):** `PROF` (app.js) ürün profilleri: kuru temizleme için ölçü başlığı/açıklaması, ölçü ipuçları (60 × 90 ceket/gömlek/bluz; 120/150/180 pardesü-kaban), "60 cm makine rulosu" seçeneği (`A.size='makine'`), renk yalnız Şeffaf/Beyaz, baskı Baskısız/Baskılı, özette "Sunum" (makine rulosu / çek-kopar, ölçüden türetilir). İçerik adımı ("Poşete ne koyacaksınız?") yalnız atlet, el geçmeli, kulplu ve "Siz önerin"de (`CONP`). Sağ paneldeki açıklama seçilen ürünün kendi ilk cümlesi (products.json `desc`). Yeni ürüne özel ayar için `PROF`'a kayıt eklenir.
23. **Halı ölçü seçici sadeleşti (2 Aralık):** Halı türü butonları + öneri kutusu + cetvel + çubuklu tablo kaldırıldı; tek kart ızgarası (genişlik, kullanım, 1 kg ≈ m) ve altta "Seçiminiz" satırı + teklif düğmesi. Özel baskılı rulo çiziminde şeffafta masura görünmez; şeffaf parlak beyaz, buzlu mat-gri tonda.
24. **Kuru temizleme ölçü rehberi (2 Aralık):** Ürün sayfasına `kuru_fill` (build.py) ile "Hangi giysiye hangi ölçü?" bölümü; SVG çizim (askı, giysi, kesikli poşet hattı, En/Boy okları), 60 × 90/120/150/180 düğmeleri çizimi ve sayfadaki ölçü seçimini günceller. Gerçek ürün fotoğrafı kullanılmadı (kullanıcı isteği).
25. **Tek akış: Ürünü seç → Ürünü tanı → Tasarla → Teklif al (2 Aralık):**
   - Menü 4 sekme: 01 Ürünlere göz atın (sektöre göre → asistan, kategoriye göre, tüm ürünler; her ekranda açık gelir), 02 Teklif almak, 03 Eprati'yi tanımak, 04 Size ulaşmak. Başlıkta "Ürünler" düğmesi (urunler/). Menü yüksekliği açık panele göre ayarlanır (`fitX`).
   - Asistan adımları: Sektör → Ürün → Ürün bilgisi (yeni, adım 9: açıklama, özellikler, bilgi kutuları, ölçüler, ilk 5 SSS, halıda bobin darası notu, "Tüm detaylar: ürün sayfası ↗") → Ölçü → Tasarım → İletişim. Veri build.py PJS e[11].
   - Ürün sayfalarındaki alt teklif formu kaldırıldı; yerine "Tasarlayın ve teklif alın" bölümü. Tüm teklif düğmeleri (`a[data-as]`, başlıktaki Teklif Al) seçimlerle asistana gider (`asLink`): ?urun, en/koruk/boy/renk/kulp veya halıda olcu/pr/mat; asistan Tasarım adımından açılır.
   - Halı "bobin darası" bölümündeki animasyon kaldırıldı (yalnız metin). Atlet ürün sayfasında fotoğraf maket yerine vektör çizim (`VEC`).
26. **Beyaz poşet ve menü (2 Aralık):** Beyaz poşet rengi #FFFFFF (önceden #F6F6F4 gri görünüyordu); beyaz poşette körük #F1EEE6, üst kat #EEEBE2 (kırık beyaz). Menüde "Ürünlere göz atın" yalnız "Tüm ürünler" ve kategori listesi; sektör ve kategori kartları kaldırıldı.
27. **Atlet poşet ölçüleri (2 Aralık):** Kullanıcının listesiyle 14 standart ölçü (Mini Boy 21+7+7 × 35 … Ultra Mega Boy 60+20+20 × 93); boy adları "Kullanım" alanında, asistan ölçü kartlarında da görünür. Yer tutucu satırlar ve "aktarılacak" notu kaldırıldı; SSS cevabı güncellendi (app.js FAQ, build.py, pages.py).
28. **Kuru temizleme malzemesi ve atlet grupları (3 Aralık):** Kuru temizlemede renk yerine "Malzeme": Şeffaf (LDPE) / Hışır (HDPE, hafif buzlu) (`KMAT`, ürün sayfası ve asistan); kg'de adet tablosu kullanıcının aralıklarıyla (50 / 65–66 … 23–24 / 32–33). Atlet poşet `sizes` satırları 5. alan grup (std/firin/pasta), 6. alan ikon: 5 fırın ölçüsü (Simit-Poğaça … 8-10 Ekmeklik) ve 5 pasta-tatlı ölçüsü. Ürün sayfasında grup sekmeleri (Standart / Fırınlar için / Pasta ve tatlılar için) ve ikonlu ölçü düğmeleri; asistanda "Fırın ve Pastane" sektörü + atlet → "Poşete ne koyacaksınız?" (ekmek ve pasta grupları, ikonlu kartlar), bu ölçülerde içerik sorusu atlanır; diğer sektörlerde standart 14 ölçü. İkonlar: ekmeklik, simit, pasta, baklava (IC). Bekleyen: kutu ölçüsünden poşet bulma (kural ve örnek kutu ölçüleri kullanıcıdan gelecek).
29. **Tek akış — bulucu + ürün sayfası + tasarım ekranı (3 Aralık):**
   - Çizimler kullanıcı referansına göre: atlet (körükler en içinde, orta açık şerit, askı dili delikli), kulplu (pahlı plastik kulp, dip körüğü bandı; ölçüye göre yatay/dikey), el geçmeli (oval delik, isteğe bağlı takviye `U.tak`/`A.tak`). Ürün sayfasında atlet/el geçmeli/kulplu önizleme ve renk skalası vektör (`VEC`).
   - Poşet Asistanı = bulucu: Sektör → Ürün → Ürün bilgisi → Poşete ne koyacaksınız (isteğe bağlı; fırın+atlet ve içerik gerekmeyen ürünlerde atlanır) → Ölçü → ürün sayfası (`goProduct`: ?olcu=sN veya en/boy/koruk, &icerik).
   - Ürün sayfası: sade ölçü kartları (ad + ölçü, gruplar sekmeli), renk, el geçmelide takviye Var/Yok; "Standart ölçüler" tablosu ve alttaki teklif bölümü kaldırıldı; URL'den gelen seçimleri uygular.
   - Tasarım + teklif tek ekran: ürün sayfasındaki "Tasarla ve teklif al" → poset-asistani/?urun=…&tasarla=1 (studio modu `A.studio`: yalnız Tasarım → İletişim → doğrulama; geri → ürün sayfası).
   - "Formla uğraşmak istemiyor musunuz?", "WhatsApp ile gönder" ve "Takıldınız mı? WhatsApp" kaldırıldı (yalnız form).
30. **Asistan sadeleşti (3 Aralık):** "Ürün bilgisi" adımı ve "Tüm detaylar: ürün sayfası" bağlantısı kaldırıldı. Akış: Sektör → Ürün → Poşete ne koyacaksınız (isteğe bağlı) → Ölçüsü ne olsun (ürün sayfasındaki gibi grup sekmeli ölçü kartları, `sizeHtml`/`A.sgrp`) → seçilen ölçüyle ürün sayfası. Ürün sayfasında tek "Tasarla ve teklif al" (masaüstünde soldaki kutu, mobilde seçimlerin altındaki düğme); kenardaki "Teklif Al" paneli kendiliğinden açılmaz.
31. **Asistan → ürün sayfası (3 Aralık):** Asistanda ölçü adımı da kaldırıldı. Akış: Sektör → Ürün → Poşete ne koyacaksınız (yalnız atlet/el geçmeli/kulplu ve "Siz önerin") → ürün sayfası (`goProduct`: &icerik; fırın+atlet → &grp=firin, ürün sayfası Fırınlar için sekmesiyle açılır). İçerik sorusu olmayan ürünlerde ürün seçilince, tek ürünlü sektörlerde (Kuru Temizleme, Halı Poşeti) sektör seçilince doğrudan ürün sayfası açılır. "Parça veya büyük eşya" açıklaması "Yedek parça, büyük eşya". Ölçü görseli kutuda ortalandı.

32. Asistan → ürün sayfası yönlendirmesinde `#usize` eki kaldırıldı; tüm sayfalar açılışta en üstten başlar (41 sayfa denetlendi).
33. Ürün sayfası açılışta "Ölçü görseli" sekmesiyle başlar; seçili ölçü poşet çiziminde hemen görünür (halı hariç: halıda rulo önizlemesi kalır).

34. Prototip şifre kilidi (build.py GATE): her sayfada şifre sorulur, doğru girilince tarayıcı hatırlar; localhost’ta kapalıdır. Şifrenin kendisi depoda yoktur, yalnızca SHA-256 özeti vardır. Değiştirmek için GATE içindeki H özetini yenileyin. noindex etiketleri zaten tüm sayfalarda var.
35. Kargo poşeti tasarımsız akışa geçti: ürün sayfasında çeşit (Fatura cepli / Fatura cepsiz / Tek tarafı şeffaf) ve stok ölçü kartları (+5 cm yapışkan kapak) seçilir, vektör çizim (drawKargo) gösterilir. Her ölçü için "Sitemizden hemen satın al" (eldora.com.tr ürün linki, products.json → kargo.links) ve "Teklif al" yolu var. Baskılı en az adet: 45×55 40.000, 35×45 50.000, 30×38 60.000, 24×30 70.000, 22×30 80.000, 18×27,5 90.000; özel ölçüde içine sığdığı en küçük standart ölçünün adedi (kMin). Teklif formu `poset-asistani/?urun=kargo-poseti&kargo=TUR&en=&boy=` → tasarım adımı yok (İletişim → Doğrulama); baskılı seçilip en az adetten az yazılırsa uyarı + baskısız satın alma linki çıkar. "Eldora" yazan kullanıcı metinleri "sitemizden" olarak değişti.
36. Kargo çiziminde +5 cm yapışkan kısım her ölçüde sabit yükseklikte; "Yapışkan kapak" → "Yapışkan kısım". Kargo özellikleri tek madde. Ürün sayfasında "diğer ürünler" bölümü products.json `rel`/`relt` ile özelleştirilebilir (kargo: OPP-CPP Bantlı Torba + Fatura Cebi, başlık "E-ticaret ürünlerinde diğer ürünler"). Yeni ürün: Fatura Cebi (mağaza ambalajları; ölçüleri yer tutucu, eklenecek). Asistan E-ticaret: Kargo Poşeti, OPP-CPP Bantlı Torba, Fatura Cebi. build.py `nbsp_fix`: tüm sitede görünen metinde "5 cm", "+ 5", "45 × 55" gibi ölçüler satır sonunda bölünmez.
37. Stok ölçülü ürün modülü genelleşti (products.json `kargo`: kind, flap, print, custom). Fatura Cebi: 18×14, 26×17, 26×19 cm (en × boy), çizim referansa göre (beyaz cep, üstte açık gri şerit), "Sitemizden hemen satın al" + "Teklif al" (baskı seçimi yok). Not: eldora.com.tr'de 26×17 yok, 26×14 var; 26×17 kartı fatura-cebi-26x14-cm sayfasına bağlı, doğrulanmalı. OPP-CPP Bantlı Torba: ust 'bant5' → çizimde sabit +5 cm yapışkan kısım (boy hariç), standart ölçü yok, `minq` 40.000: teklif formunda 40.000 altı gönderilemez; Eldora'ya yönlendirme yok.
38. Fatura Cebi ölçüleri 18×14, 26×14, 26×19 cm (kullanıcı onayı: 26×17 = 26×14).
39. Kuru temizleme poşeti: ürün sayfasında Satış şekli (Çek-kopar / Makine rulosu), Malzeme (Şeffaf LDPE / Hışır HDPE) ve Askı deliği (Düz / Omuzluklu; yalnız çek-kopar) seçimi (#kctl). Vektör çizim drawKuru: çek-kopar = üstte rulo, perfore çizgisi, askı deliği (omuzluklu: omuz dikişleri), en/boy; makine rulosu = yatay rulo + en ölçüsü (60 cm ya da özel genişlik). Ölçü kartlarında seçilen malzemeye göre yaklaşık adet/kg (products.json `kpk`). eprati.com'daki SSS'ler kendi cümlelerimizle ürüne eklendi. Asistan: `olcu=makine&en=` özel genişlik, `aski=omuz` taşınır; özet satırları "Satış şekli" ve "Askı deliği".
40. Tüm ürünlere SSS eklendi (products.json `faq`; sayfada SSS bölümü + FAQPage JSON-LD). eprati.com'da SSS yalnızca atlet, el geçmeli, kulplu, kuru temizleme ve halıda vardı; bunlar kendi cümlelerimizle ve yeni ölçü listeleriyle uyumlu yazıldı. Diğer ürünlerin SSS'leri ürün açıklamaları ve kullanıcının verdiği bilgilerden (kargo en az adetleri, OPP 40.000 vb.) yazıldı; uydurma rakam yok. SSS alt yazısındaki WhatsApp yönlendirmesi teklif formuyla değiştirildi.
41. Ölçüler ELDORA_POŞET_ÖLÇÜLERİ.xlsx esas alınarak güncellendi (kullanıcı kararı): atlet 14 standart + 8 fırın (230 g ekmek) + 5 pasta; el geçmeli 20 ölçü (Mini 1–Mega 2, takviye bilgisiyle; dip körük isteğe göre notu); kulplu pasta 5 ölçü (en × boy × dip körük) + mağaza 17 ölçü (Excel'deki Battal 1–2 = Büyük 1–2 tekrarı ve ikinci "Jumbo 3 68×68" satırı alınmadı, kullanıcıya soruldu); halı 13 ölçü; kuru temizleme adet/kg tek değer (50/33/30/25) ve kullanım alanları; koli-kasa 3 ölçü (yan körüklü, çizimde "Yan körükler" yazısı); plast kâğıt 4 ölçü. Ölçüsü olmayan ürünlerde "Standart ölçüler yakında eklenecek" notu. Kargo ölçüleri değişmedi. Excel'deki yeni ürünler (rulo atlet, çamaşırhane, palet örtüsü, tek kullanımlık örtü, boya örtüsü) henüz eklenmedi. Makine rulosu "60 × 675 / 45 adet/kg" kullanıcı düzeltecek.
42. Rulo manav poşeti = Excel'deki "rulo atlet poşet" (marketlerin manav reyonu). mock 'ruloatlet' (VEC): tGeom'da üstte rulo, rulodan çıkan sonraki poşetin sapları, kesik perfore çizgisi (poşetin dibi), altta U saplar, ortada körük şeridi; baskı alanı kenarlardan, dipten ve sap kesiminden 5'er cm. 5 ölçü: 21+7+7×40, 22+7+7×45, 24+7+7×50, 26+8+8×55, 28+8+8×60. Açıklama/özellik/bilgi kutuları/SSS güncellendi.
43. Asistan: Rulo Manav Poşeti "Market ve Mağaza" ve "Fırın ve Pastane" sektörlerinde Atlet Poşet’ten hemen sonra listelenir.
44. Rulo manav poşeti için yeni ikon "ruloatlet": soldaki rulodan açılan film, perfore çizgisi ve sağ uçta sap kesimi (gerçek ürün fotoğrafındaki yatay görünüm). Eski "rulo" ikonu diğer yerlerde değişmedi.
45. Tasarım ekranı yazı: Firma adı ve slogan iki satır yazılabilir (textarea, Enter ile; en çok 2 satır). Yazı baskı alanına sığmıyorsa firma/slogan önce otomatik iki satıra bölünür; yine sığmazsa boyut sığan en büyük değere çekilir ve kaydırıcı ile cm etiketi bu gerçek değeri gösterir (önceden etiket büyüyor ama yazı değişmiyordu). Uyarı: "Bu, baskı alanına sığan en büyük boyut."
46. DENEME (geri alınabilir): Atlet poşette fotoğraf tabanlı önizleme. assets/urun/atlet-foto.webp, kullanıcının örnek fotoğrafından üretildi (arka plan ve gölge ayrıldı, EPRATİ logosu/yaprak/alt yazı silindi, kenarlar yumuşak alfa, askı deliği gerçek boşluk). drawTaslak, tip 'atlet' ve opt.vector yoksa drawAtletPhoto ile çizer: gövde rengi × buruşukluk gölgesi + parlama; baskı/logo katmanı buruşukluklarla birlikte; poşet seçilen en/boy oranına esnetilir (0,45–0,72 arası). Ölçü görseli sekmesi ve asistan ölçü adımı vector:true ile vektör kalır. Geri almak için drawTaslak başındaki ATP satırını kaldırın.
47. Tasarım ekranında poşet görselinin etrafında ölçü okları yok (dims:false, big:true, daha dar kenar boşluğu); yerine başlığın altında "Seçtiğiniz ölçü: … · Ölçüyü değiştir" çubuğu (.szbar) var, link ürün sayfasına seçimle döner. Ürün sayfası sekme sırası: Ölçü görseli → Önizleme → Renk skalası → İş örnekleri; sayfa ilk sekmeyle (Ölçü görseli) açılır, renk seçilince Önizleme'ye geçer.
48. Tasarım ekranında yazı tipi, boyut ve renk ayarları varsayılan olarak açık (A.adv=true); seçili yazı kartının altında görünür, buton gizlemeye yarar.
49. Rulo manav poşeti baskısız ve yalnız şeffaf (products.json `noprint`): ürün sayfasında renk/baskı seçimi ve Renk skalası sekmesi yok, "Baskılı yapılabilir" etiketi yok, CTA "Teklif al"; asistanda tasarım adımı atlanır (İletişim → Doğrulama), üstte "Seçtiğiniz ölçü · Ölçüyü değiştir", özet: Renk Şeffaf, Baskı Baskısız. Özellik/bilgi/SSS metinleri güncellendi.
50. Kuru temizleme ölçü rehberi çizimi yenilendi: omuzluklu poşet (tepede askı deliğinden çıkan kanca), poşetin omuz eğimine paralel askı kolları, giysi askıdan sarkar; her ölçüde giysi tipi Excel kullanım alanına göre (90 gömlek, 120 mont, 150 kemerli palto, 180 abiye); tüm ölçüler aynı ölçekte, uzun poşet gerçekten uzun. Metinler Excel kullanım alanlarıyla güncellendi.
51. Yeni sayfa: kg-adet-hesaplama/ (menü 03 ve kuru/halı ürün sayfalarından link). İki mod: "Ürün tablomuzdan" (kuru temizleme adet/kg = products.json kpk, halı m/kg = halitab; kg↔adet/metre çevirisi) ve "Ölçüye göre hesapla" (2×(en+2×körük)×boy×mikron×yoğunluk; LDPE 0,92, HDPE 0,95). Doğrulama: 60×90, 20 mikron LDPE → 19,9 g ≈ 50 adet/kg, Eprati tablosuyla aynı. Fiyat yok. Ürünler sayfası açıklamasındaki ürün sayısı artık otomatik.
52. Ana sayfa, hero'nun altında "Sade poşetin altında markanız var." bölümü (#markaniz, deneme): sıvı geçişle baskısız şeffaf atlet poşetin altından yeşil, "MARKANIZ" baskılı poşet çıkar. Three.js kullanılmadı; aynı teknik ~5 KB düz WebGL ile (app.js sondaki `rvlcv` modülü): iki doku drawAtletPhoto ile tarayıcıda çizilir, 256×256 ping-pong maske imleç izini tutar, FBM gürültüyle bozularak yayılır ve ~3 sn'de söner. Fare yoksa ya da 2,5 sn hareket yoksa fırça kendi gezer (telefon). "Hareketi azalt" açıksa ya da WebGL yoksa baskılı poşet sabit gösterilir; bölüm ekran dışındayken çizim durur. Geri almak için: home.html'deki #markaniz bölümü, app.js'deki rvlcv modülü ve site.css'teki ".rvl" bloğu silinir.
53. "Form doldurmak istemiyor musunuz?" kutusu geri geldi (kullanıcı isteği, 14 Aralık; 29. maddedeki kaldırma kararının yerine geçer): ürün sayfasında "Tasarla ve teklif al" butonunun altında, Poşet Asistanı ve tasarım ekranında sağdaki özet panelinin altında. "WhatsApp'tan yazın" (yeşil) + "0212 651 66 69" (arama). WhatsApp mesajı seçimlerle hazır açılır (app.js sonundaki `a[data-wa]` tıklama işleyicisi): "Merhaba, {ürün} için teklif almak istiyorum. Ölçü: {ölçü}. Renk: {renk}." Kargo poşetinde çeşit ve stok ölçü, asistanda recommend()/sizeLabel() kullanılır; seçim yoksa yalnız "Merhaba, teklif almak istiyorum."
54. (14 Aralık) Teklif gönderirken e-posta/telefon doğrulama kodu adımı kaldırıldı: İletişim adımında "Teklifi gönder →" doğrudan teşekkür ekranına (adım 7) geçer ve `epr:done` olayını tetikler (sunucu aşamasında form buradan gönderilecek). Adım 6 akıştan çıktı (order()), kod bilgi kutusu ve "doğrulayacağız" metni silindi; tek adımlı akışta (kargo, baskısız) üstte "Son adım · İletişim" yazar. SSS'deki üyelik cevabı güncellendi. Ana sayfada "Nasıl teklif alınır?" bölümündeki "WhatsApp'tan sorun" butonunun yerine "Form doldurmak istemiyor musunuz?" kutusu kondu. Not: kod adımı olmadığı için sunucuda spam'e karşı honeypot alanı + istek sınırı (rate limit) şart.
55. (14 Aralık) Ana sayfada "1 kilo poşette kaç adet var, biliyor musunuz?" bölümü (#kg-adet, "Nasıl teklif alınır?" ile ürün kategorileri arasında): 3 şıklı tahmin (60 × 90 cm kuru temizleme, doğru cevap ≈ 50 adet/kg, products.json kpk ile aynı), cevaptan sonra kısa bilgi ve kg-adet-hesaplama/ linki. Değerler değişirse app.js sonundaki `kgq` modülündeki metin de güncellenmeli.
56. (14 Aralık) Ana sayfa #markaniz poşetinde "poşetin anatomisi": 6 tıklanabilir nokta (sap, askı dili ve deliği, baskı alanı, yan körük, kalınlık → kg-adet linki, dip kaynağı). Konumlar drawAtletPhoto'nun döndürdüğü poşet geometrisinden % olarak hesaplanır (app.js `hots()`); bilgi kartı poşetin içinde kalacak şekilde px ile konumlanır, Esc / × ile kapanır.
57. (14 Aralık) Tasarım ekranında (yalnız atlet) "3D döndür" butonu: önizlemenin üstüne döndürülebilir 3D poşet açılır (app.js `b3Open`, düz WebGL). Ön ve arka yüz gerçek poşet fotoğrafından çizilen doku + müşterinin tasarımı (tek yüz baskıda arka baskısız, çift yüz aynıda arka = ön, ayrı tasarımda arka yüz tasarımı); yan yüzler V şeklinde içe katlı körük (derinlik körüğün 0,9 katı). Sürükleyerek çevrilir, dokunulmazsa yavaşça kendi döner; tasarım değiştikçe 250 ms sonra doku yenilenir (redrawAst → b3Sync); ekran yeniden çizilse de açık kalır (B3.keep), "Taslağa dön" ile kapanır. Not: drawAtletPhoto'ya `nosh` (gölgesiz) seçeneği ve dönüşe bw/bh yeniden eklendi.
58. (14 Aralık) 57. maddedeki 3D poşet kaldırıldı (kullanıcı: "grafik gibi duruyor"). drawAtletPhoto'daki `nosh` ve bw/bh dönüşü anatomi noktaları için kaldı.
59. (14 Aralık) 56. maddedeki poşetin anatomisi noktaları kaldırıldı (kullanıcı isteği).
60. (14 Aralık) Sertifikalar sayfası gerçek belgelerle dolduruldu (kaynak: kullanıcının Drive klasörü, 6 PDF; görseller assets/sertifikalar/*.webp, 1400 px). Sıra: İşletme Kayıt Belgesi (gıda; Beylikdüzü İlçe Tarım ve Orman Md., TR-34-K-282635, 18.11.2024; öne çıkan) · ISO 9001:2015 (Invicta, MTS-32719) · ISO 22000 (IDCERT, HACCP-100473) · ISO 14001:2015 (Invicta, MTS-32720) · ISO 45001 (IDCERT, OHSAS-100474) · ISO 10002 (IDCERT, MM-100472) · Geçici Faaliyet Belgesi (İstanbul ÇŞİDİM, hava emisyon, 265034820.1.1). ISO belgelerinin geçerliliği 07.09.2027, geçici faaliyet belgesinin 02.03.2027 — yenilenince pages.py CERTS ve görseller güncellenmeli. Eski "Gıda Tescil Belgesi / Tarım ve Orman Bakanlığı" ifadesi belgedeki adla düzeltildi.
61. (14 Aralık) Referanslar > Örnek işler: ŞOK (atlet) ve Turkish Support Services (el geçmeli) gerçek ürün fotoğrafları geri geldi (git geçmişindeki *-orijinal.png, arka planı ayrılmış; assets/isler/). İpek Pişmaniye (kulplu) görseli geçmişte yapay zekâ görseli olarak not edildiği için eklenmedi; kullanıcıya soruldu. Kalan 4 kart yer tutucu.
62. (14 Aralık) Ana sayfa 'Her ölçekte markayı taşıyoruz' kaydırıcısında atlet ve el geçmeli kartlarına da ŞOK ve Turkish Support Services fotoğrafları kondu (app.js WORKS: 3. alan görsel, 4. alan müşteri); diğer kartlar ikon.
63. (14 Aralık) Kargo poşeti iş örneği: Matt Notebook yılbaşı tasarımı (kullanıcının 32×38+5 cm baskı PDF'i; kırmızı Pantone 3517 C, yeşil 2265 C) ile maket görseli assets/isler/kargo-matt-notebook.webp. Arkada arka yüz, önde kapağı kapalı ön yüz (kapak 5 cm, katlanınca ters döner); kırışıklık, ışık ve kenar kaynağı betikle üretildi (tools/kaynak/mockup/kargo-maket.py). Fotoğraf değil maket olduğu için alt yazıda '(maket)' yazar. Referanslar > Örnek işler 3. kart ve ana sayfa kaydırıcısındaki Kargo Poşeti kartı.
64. (14 Aralık) Kullanıcının Drive klasöründen (1h06R9gp…/2026 Yeni Fuar Tasarımı Fotoları ve yeni ürünler): ŞOK logosu referanslara eklendi (assets/refs/sok.webp, sarı zemin ayrıldı; refs.json). Referanslar > Örnek işler 12 karta çıktı, yer tutucular kalktı: ŞOK, İpek Pişmaniye, Turkish Support Services, Keban Et, Seyidoğlu·Sultan Bacı, Yemeksepeti, Et ve Süt Kurumu, Ekmekçi Gurme, Zırhlı Gross, Green Salads, Matt Notebook (maket), metalize/lamineli baloncuklu torba kolajı (5 renk). Drive'daki dosyaların çoğu 'ChatGPT Image' adlı temsili görseller olduğu için başlığın altına 'Görseller … temsili görünümüdür' notu kondu. Kullanılmayanlar: EPRATİ'nin kendi atlet poşeti, Et ve Süt Kurumu'nun ikinci sürümü, Ürün Detay1 (yakın çekim), PSD'ler. Ana sayfa kaydırıcısında kulplu kartı İpek Pişmaniye görseli.
65. (14 Aralık) Ürün sayfalarında 'İş örnekleri' sekmesi dolduruldu (products.json works: [görsel, müşteri, not]): atlet 6 (ŞOK, Zırhlı Gross, Keban Et, Yemeksepeti, Et ve Süt Kurumu, Green Salads), kulplu 3 (İpek, Seyidoğlu, Ekmekçi Gurme), el geçmeli 1 (Turkish Support Services). Kargo sayfasında sekmeler gizli olduğu için çizimin altına ayrı 'İş örnekleri' kutusu (build.py kargo dalı, .kworks; Matt Notebook maketi). Metalize/lamineli torba kolajı sitede karşılık gelen ürün sayfası olmadığından yalnız Referanslar'da.
66. (14 Aralık) Atlet poşet önizleme/tasarım tabanı değişti: ŞOK fotoğrafından (Drive) baskı silinip (inpaint + alttan kırışık dokusu), kırışıklık ~%45 azaltılıp gri gölge haritasına çevrildi → assets/urun/atlet-foto.webp (eski: tools/kaynak/mockup/atlet-foto-eski.webp). ATP_MOUTH .283 → .322 (ölçüldü). Geri dönmek için eski dosyayı geri koyup ATP_MOUTH=.283. Ürün sayfası iş örnekleri kaydırıcısında görsel artık alanı dolduruyor (.cslide yükseklik %100, img max 640px).
67. (15 Aralık) Ana sayfa #kg-adet: tahmin sorusu kaldırıldı; yalnız başlık 'Kilogram – adet hesaplama aracı', tek açıklama cümlesi ve 'Hesaplama aracını açın' butonu (app.js kgq modülü silindi).
68. (15 Aralık) Ana sayfa 'Poşetinizi tasarlayın, teklif alın' bölümü: otomatik animasyon yerine canlı mini tasarım. Sol: atlet poşet (yeni taban) + poşetin sağında numaralı alan etiketleri (1 Logo, 2 Firma adı, 3 Telefon/web, 4 Adres; kesik çizgiyle alana bağlı); altında aynı numaralı form (logo yükle, 3 metin alanı, 6 renk). Yazılan her şey anında poşette kendi yerinde görünür; adres uzunsa iki satır. 'Bu tasarımla devam et' → poset-asistani/?urun=atlet-poset&olcu=s5&renk=…; yazılar sessionStorage 'eprTx', logo 'eprLogo' ile tasarım ekranına taşınır (stüdyo açılışında okunup silinir). Sağdaki adımlar sadeleşti.
69. (15 Aralık) Ana sayfa #kg-adet: sağda hareketli terazi (app.js sondaki kgscale modülü, canvas). Döngü: poşet destesi kefeye düşer, kefe seker, ekran 0,00→1,00 kg sayar, üstte '≈ 50 adet' etiketi; sırayla kuru temizleme 60×90 (50 adet), 60×180 (25 adet), halı poşeti 40 cm (90 metre) — products.json kpk/halitab değerleri. Hareketi azalt açıksa sabit son kare; ekran dışında durur. Kullanıcı diğer ürünlerin kg/adet değerlerini verecek; gelince IT dizisine eklenir.
70. (15 Aralık) 68. maddedeki canlı mini tasarım geri alındı (kullanıcı beğenmedi); 'Poşetinizi tasarlayın' bölümü eski otomatik animasyonuna döndü.
71. (15 Aralık) Ürün sayfası iş örnekleri: müşteri adı alt yazısı tamamen kaldırıldı (kaydırıcı ve kargo kutusu); görsel alanda dikey ortalı (.cslide padding 36px, img max 680px / %78).
72. (15 Aralık) Ürün sayfalarında 'Önizleme' sekmesi kaldırıldı (build.py prod_fill; tüm ürünler). Varsayılan 'Ölçü görseli'; renk seçimi ölçü çiziminde görünür. setTab('pv') çağrıları ölçü sekmesine yönlenir. Halı poşetinde ölçü çizimi olmadığından o panel 'Ürün görseli' adıyla kalır. Ürün sayfasındaki 'Logonuzu deneyin' de bu panelle birlikte gitti (logo tasarım ekranında yüklenir).
73. (15 Aralık) El geçmeli ve kulplu poşete de fotoğraf tabanı (atlet gibi): Turkish Support Services ve Seyidoğlu fotoğraflarından baskı silindi (inpaint + aynalanmış kırışık dokusu), kırışıklık azaltıldı → assets/urun/elgecme-foto.webp, kulplu-foto.webp (betik tools/kaynak/mockup/baskisiz-taban.py). app.js PHB + drawPhotoBag: tasarım ekranında renk/baskı fotoğraf üstüne; kulplu sapı seçilen kulp rengini alır. Kulplu fotoğraf yatay olduğundan yalnız yatay ölçülerde (en/boy ≈ 1,15–2,6) kullanılır; dikey kulplu ölçülerde (ör. 25 × 35) eski vektör çizim kalır. Ölçü görseli sekmesi vektör (ölçü okları için).
74. (15 Aralık) (a) Kargo ürün sayfasındaki ayrı 'İş örnekleri' kutusu kaldırıldı; Matt Notebook Referanslar'da. (b) Referanslar > Örnek işler ürün türüne göre gruplandı (Atlet poşet, Kulplu poşet, El geçmeli poşet, Kargo poşeti, Metalize ve lamineli torba); kart alt yazısı yalnız müşteri. (c) Her ürün sayfasında SSS'nin altında kayan referans logoları (pages.py marquee_html; eski kuru/halı logo ızgarasının yerine): kuru → refs kuru, halı → refs hali, diğerleri kategoriye göre SEKTOR listesi (mağaza/gıda/endüstriyel/tekstil). Sektör ayrımı marka adından tahminle yapıldı; kullanıcı düzeltebilir. Üzerine gelince durur, hareketi azaltta kaydırılabilir şerit. (d) İş örnekleri sekmesinde viewer alt boşluğu (56 px) sıfırlandı; poşet artık tam ortada.
75. (15 Aralık) Referanslar örnek iş kartları küçültüldü: masaüstünde satırda 6 (auto-fill, min 160 px, kare görsel); telefonda yatay kaydırma, ekranda ~2 kart.
76. (15 Aralık) Ana sayfa 'Her ölçekte markayı taşıyoruz' kaydırıcısı: Drive'daki tüm iş fotoğrafları eklendi (14 kart), müşteri adı alt yazısı kaldırıldı (yalnız ürün etiketi; müşteri adı alt metinde). Filigran denemesi: assets/isler/sok-atlet.webp'ye çapraz 'EPRATİ' + '© eprati.com' gömüldü (filigransız asıl: tools/kaynak/mockup/sok-atlet-filigransiz.webp); beğenilirse tüm iş fotoğraflarına uygulanacak. Footer'a telif uyarısı (5846 sayılı FSEK; poşetlerdeki markalar sahiplerine ait). Ürün fotoğraflarında sağ tık ve sürükleme engeli (caydırıcı, tam koruma değil). CANLIYA GEÇERKEN: tüm görsellere filigran, WordPress'te görsel sıcak bağlantı (hotlink) engeli.77. (16 Aralık) Ana sayfa SSS arama (1. aşama): '#sss' altında 'Sorunuzu yazın' kutusu + 6 hazır soru çipi. build.py assets/sss.json üretir (ana sayfa FAQ + pages.py SSS_GROUPS + products.json tüm ürün faq'ları, tekrarlar ayıklanır; ~99 soru). app.js modülü: Türkçe karakter normalize, eş anlamlılar (poşet/torba, teslim/termin/gün, baskı/logo, fiyat/teklif, en az/minimum, kg/kilo…), en iyi 6 sonuç + ürün etiketi + ürün sayfası bağlantısı. Fiyat sorularında 'fiyat ölçü ve adede göre değişir, teklif alın' notu. Sonuç yoksa: WhatsApp (soru hazır yazılı) + teklif formu butonu. 2. aşama (sunucuda): cevapsız aramaların kaydı, isteğe bağlı yapay zekâ asistanı.
78. (16 Aralık) Termin bilgisi işlendi: baskılı işlerde teslim süresi klişe onayından sonra 15 gün (atlet, kulplu, torba SSS'leri + SSS sayfası genel cevabı; 'Genel bilgi eklenecek' yer tutucusu kalktı). SSS sayfasına 'Numune gönderiyor musunuz?' eklendi (isteyene gönderiliyor). SSS aramasında kg/kilo geçen sorularda kg–adet hesaplama aracına yönlendirme notu (kg/adet tabloları henüz hazır değil). Arama terimi havuzu: aramalar 1,5 sn sonra window.dataLayer'a GA4 'search' olayı (search_term, sonuc_sayisi, kaynak) olarak yazılır; CANLIDA GA4/GTM çerez onayıyla kurulunca toplanır, Google Ads anahtar kelime çalışmasında kullanılacak.
79. (17 Aralık) İlk ziyaret rehberi (ana sayfa): siteye ilk giren ziyaretçiye 1,4 sn sonra adım adım ipuçları (arama kutusu, Poşet Asistanı, Teklif Al, Ürünler, WhatsApp, Menü; mobilde görünmeyen adım atlanır, Teklif Al/WhatsApp için alt çubuk kullanılır). Hedef öğe aydınlatılır, kart okla bağlanır; İleri/Geri, ×, Esc, ok tuşları. 'Bir daha gösterme' varsayılan işaretli → localStorage eprTur; işareti kaldırılırsa yalnız bu oturum için gizlenir. Sayfa kaydırılmış ya da #çapa ile açılmışsa başlamaz; şifre kilidi ve menü açıkken bekler. Menü altına 'Site rehberi' (?rehber=1) bağlantısı: rehberi yeniden açar. Kod: app.js sonundaki 'İlk ziyaret rehberi' modülü, CSS .tur-*.
80. (17 Aralık) Atlet önizleme tabanı yenilendi: kullanıcı ŞOK fotoğrafını Gemini (Nano Banana 3, kendi aboneliği, API değil) ile baskısız ve şeffaf hale getirdi. Çıktı 1640×2432; kırpılıp 900 px genişliğe indirildi, parlaklık dağılımı eski tabana göre eşlendi (%85), assets/urun/atlet-foto.webp (55 KB). Ağız oranı ölçüldü (.321–.325), ATP_MOUTH=.322 aynı kaldı; en/boy oranı aynı. Kaynaklar: tools/kaynak/mockup/atlet-gemini-nb3.png (Gemini asıl), atlet-foto-elle-temizlenmis.webp (önceki taban, geri dönmek için). Yöntem başarılı: kulplu/el geçmeli ve fotoğrafı olmayan ürünlerde de gerçek fotoğraf + Gemini ile baskı silme kullanılabilir (yeni ürün üretmeden, yalnız gerçek fotoğrafı düzenleyerek).
81. (17 Aralık) Kullanıcı: 'poşet çok kırışık'. Atlet tabanında kırışıklık azaltıldı (frekans ayrımı: ince kırışıklar ×0,35, büyük kıvrımlar ×0,45, ton eski tabana hizalı). Betik: tools/kaynak/mockup/kirisik-azalt.py (katsayılarla yeniden üretilebilir).
82. (17 Aralık) El geçmeli tabanı da Gemini (Nano Banana 3) çıktısıyla yenilendi: Turkish Support Services fotoğrafı baskısız/şeffaf. Sap deliği oranı (.157) ve en/boy (.845) eskisiyle aynı ölçüldü, PHB ayarı değişmedi. Kırışıklık azaltma 0,35/0,45 (kirisik-azalt.py artık kaynak/ref/çıktı parametresi alır). Kaynaklar: elgecme-gemini-nb3.png, elgecme-foto-elle-temizlenmis.webp. Kulplu bekleniyor.
83. (17 Aralık) Kulplu tabanı da Gemini (Nano Banana 3) çıktısıyla yenilendi (Seyidoğlu fotoğrafı, baskısız beyaz). Gövde üstü (.232) ve en/boy (1.514) eskisiyle aynı ölçüldü, PHB ayarı değişmedi; 900×595, kırışıklık 0,35/0,45. Kaynaklar: kulplu-gemini-nb3.png, kulplu-foto-elle-temizlenmis.webp. Böylece atlet, el geçmeli ve kulplu fotoğraf tabanlarının üçü de Gemini ile yenilendi. Dikey (portre) kulplu ölçüler hâlâ vektör çizime düşer; dikey kulplu fotoğraf gelirse aynı yöntem.
84. (17 Aralık) ŞOK Yemek kulplu poşeti iş örneklerine eklendi (kulplu ürün sayfası, Referanslar, ana sayfa kaydırıcısı). Görsel: kullanıcının 40×25 cm (+7 cm körük) PDF baskı dosyası (tools/kaynak/mockup/sok-yemek-40x25.pdf) yeni kulplu fotoğraf tabanına giydirildi (gövde 40:25 oranına esnetildi, gölge/parlaklık tabandan, sarı kulp) → assets/isler/sok-yemek-kulplu.webp. Kullanıcı: el geçmeli ve kulplunun dikey ve yatay sürümleri var. Dikey kulplu için Tello JNS fotoğrafı Gemini'de temizlenecek (bekleniyor); gelince PHB'ye dikey kulplu tabanı eklenecek ve Neva Butik (35×45, 45×50 dikey kulplu, PDF) iş örneği olarak giydirilebilir. Yatay el geçmeli fotoğrafı bekleniyor.
85. (17 Aralık) Dikey kulplu fotoğraf tabanı eklendi: Tello JNS (gri, mat) fotoğrafından baskı silindi (çevre ortalamasıyla dolgu), ışık eğimi düzlendi, beyaza çevrildi → assets/urun/kulplu-dikey-foto.webp (betik: tools/kaynak/mockup/kulplu-dikey-taban.py 2.4 0.35). app.js: PHB.kulpluD {bt:.152, ht:.002, r:[.6,1.1], hx:[.29,.40]}; phbKey(opt) kulpluda en/boy<1.15 ise dikey tabanı seçer; kulp boyama bandı PHB.hx/ht ile ayarlı. Artık kulpluda varsayılan 40×50 dahil dikey ölçüler de fotoğraflı. Gemini'de temizlenmiş dikey kulplu gelirse yalnız webp değiştirilir (bt yeniden ölçülmeli). El geçmeli zaten fotoğraflı (kullanıcı eski görüntüyü önbellekten görmüş olabilir).
86. (17 Aralık) Dikey kulplu tabanı Gemini çıktısıyla değiştirildi (kullanıcı Tello fotoğrafını Nano Banana 3'te temizledi): kulplu-dikey-gemini-nb3.png → assets/urun/kulplu-dikey-foto.webp (900×1420, ton yatay kulpluya hizalı, kirisik-azalt 0,9/0,8; betik artık yarı saydam gölgeyi kırpmaz). bt .146–.156 ve kulp aralığı .30–.68 önceki ölçümle aynı, PHB.kulpluD değişmedi. Elle yapılan taban: kulplu-dikey-foto-elle.webp.
87. (17 Aralık) Neva Butik (35×45 dikey kulplu, beyaz, pembe kulp) iş örneği: kullanıcının baskı PDF'i (tools/kaynak/mockup/neva.pdf) dikey kulplu Gemini tabanına giydirildi → assets/isler/neva-butik-kulplu.webp; kulplu ürün sayfası, Referanslar ve ana sayfa kaydırıcısına eklendi. Yatay el geçmeli fotoğrafını kullanıcı arayacak.
88. (17 Aralık) 12 yeni iş örneği (ürün sayfaları, Referanslar, ana sayfa kaydırıcısı). (a) Baskı dosyalarından maket, yeni betik tools/kaynak/mockup/giydir.py (taban tasarım oranına esnetilir, x: dış kenar + kulp iç kenarları, y: üst + ağız/delik + alt parça parça eşlenir; açık nötr gri film gösterimi beyaza çevrilir): Ladin atlet + Ladin kulplu (krem, kahve kulp), Hot Bakery bej ve zeytin atlet, Köylü Baba atlet (klişe sayfası = düz poşet), Ness Mayo el geçmeli 40×50 (dosya adı 'kulplu' ama tasarım el geçmeli; çizili delik çerçevesi silindi). (b) Kullanıcının lacivert zeminli atlet kolajından (tools/kaynak/mockup/isler/atlet-kolaj-lacivert.png) arka plan ayrıldı (lacivert uzaklığına göre yumuşak alfa + kenar renk arındırma): Lubberink, Zırhlıoğlu, Al-Taiba, Raleigh's First, İpek Pişmaniye (atlet), Baruthane Pilavcısı. Kolaj küçük (poşet başına ~300×480 px); büyük asılları gelirse değiştirilmeli. Kaynak dosyalar tools/kaynak/mockup/isler/.
89. (17 Aralık) Kullanıcı düzeltmesi: atlet maketlerinde askı sekmesi beyaz kalmıştı, saplara baskı gelmişti, poşet tasarım oranına esnetilmişti. Yeni kural: atlet maketleri ŞOK fotoğraf tabanının KENDİ oranında; tüm poşet (saplar, askı sekmesi) poşet rengine boyanır; baskı yalnız ağız çizgisinin altına, oranı korunarak (desenli zeminde 'cover', diğerlerinde 'contain') yerleşir. **Atlet saplarında asla baskı olmaz.** giydir.py atlet() fonksiyonu. Ladin, Hot Bakery bej/zeytin, Köylü Baba yeniden üretildi.
90. (17 Aralık) Metalize ve lamineli torba fotoğrafı (müşteri işi değil, genel ürün görseli) ana sayfa iş örnekleri kaydırıcısından ve Referanslar'dan kaldırıldı (kullanıcı isteği). Dosya assets/isler/metalize-lamineli-torba.webp yerinde duruyor.
91. (17 Aralık) Lacivert kolajdan alınan 6 atlet görseli düşük kaliteli bulundu (bulanık, kenarda lacivert çizgi). Kullanıcı kararı: kaliteli görsel yoksa baskısız orijinal poşet konur, tasarım sonra eklenir. Lubberink (sarı), Zırhlıoğlu, Al-Taiba, Raleigh's First, İpek Pişmaniye (atlet), Baruthane Pilavcısı şimdilik ŞOK tabanında BASKISIZ poşet (giydir.atlet, boş baskı). Tasarım/baskı dosyaları gelince giydir.atlet ile üretilecek. **BEKLİYOR: bu 6 müşterinin baskı dosyaları.** Kolaj kesitleri: /home/claude/nb3/w/c*.png (geçici).

