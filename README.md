# Eprati 2027

> **Devir/talimat dosyası: [DEVIR.md](DEVIR.md)**. Projeyi devralan önce onu okumalı.

Eprati Plastik yeni site prototipi. Canlı: https://lkmn34.github.io/eprati-2027/

## Yapı
- `index.html` — ana sayfa
- `poset-asistani/` — Poşet Asistanı
- `urunler/` — 4 kategori + 24 ürün sayfası (canlı sitedeki URL yapısıyla aynı)
- Kurumsal/yasal: `hakkimizda/`, `sertifikalarimiz/`, `referanslar/`, `sss/`, `iletisim/`, `kvkk/` ve yasal metinler
- `assets/` — ortak CSS, JS, ihracat haritası
- `sitemap.xml`, `robots.txt`, `404.html`

## Düzenleme
Sayfalar `tools/parts/` içindeki parçalardan üretilir: `python3 tools/build.py`
Alan adı değişince `tools/build.py` içindeki `BASE` güncellenir.

Test: `python3 -m http.server 8765` + `python3 tools/test/smoke.py` / `tools/test/tum-sayfalar.py`
