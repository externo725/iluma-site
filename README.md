# İLUMA web sitesi

Astro ile yapılmış, GitHub Pages'te yayınlanan statik site. Tasarım: A · Altın Işık.

## En sık değişecek yerler

| Ne | Dosya |
| --- | --- |
| WhatsApp numarası, e-posta, adres, Instagram/TikTok, kampanya bitiş tarihi ve indirim oranı, Pixel kimlikleri | `src/config.ts` |
| Cihaz adları, görselleri, özellikleri, cihaz SSS'leri | `src/data/devices.ts` |
| 10 madde, hediye paketi, servis listesi, genel SSS | `src/data/content.ts` |
| Şehir sayfaları (Hatay, Adana; yeni şehir eklenebilir) | `src/data/cities.ts` |
| Blog yazıları | `src/data/blog.ts` |
| Renkler ve yazı tipleri | `src/styles/global.css` |
| Cihaz fotoğrafları, logo | `public/img/`, `public/logo-*.png` |

Kampanya bitiş anı geldiğinde indirim rozetleri, geri sayım ve hediye bölümü kendiliğinden gizlenir. Yeni kampanyada `src/config.ts` içindeki `campaign` alanını güncelleyin.

Meta Pixel, TikTok Pixel ve Google Analytics kimliklerini `analytics` alanına yazdığınızda kodlar otomatik eklenir. Her WhatsApp tıklaması "Contact" olayı olarak gönderilir.

## Çalıştırma

```
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/ klasörü
```

## GitHub Pages'te yayın

Her `main` dalına gönderimde `.github/workflows/deploy.yml` siteyi derleyip GitHub Pages'e yükler.

1. Depo: Settings → Pages → Source: **GitHub Actions**.
2. Alan adınızı alın (ör. ilumamedikal.com) ve alan adı panelinde DNS kayıtlarını girin:
   - `www` için **CNAME** → `<github-kullanici-adiniz>.github.io`
   - kök alan (`@`) için **A** kayıtları → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
3. `public/CNAME` dosyasına alan adınızı yazın (şu an `www.ilumamedical.com`), `src/config.ts` içindeki `url` ve `public/robots.txt` adresini aynı yapın.
4. Settings → Pages → Custom domain alanına aynı adresi girin, DNS doğrulanınca **Enforce HTTPS** kutusunu işaretleyin.
5. Google Search Console'a siteyi ekleyip `sitemap-index.xml` adresini gönderin.

Not: Ücretsiz GitHub hesaplarında Pages yalnızca **herkese açık (public)** depolarda çalışır.

## Sayfalar ve adres yapısı

| Adres | Sayfa |
|---|---|
| `/` | Ana sayfa |
| `/lazer-epilasyon-cihazlari` | Cihazlar (merkez sayfa) |
| `/lazer-epilasyon-cihazlari/ilumax`, `/iluma-pro`, `/iluma-ice` | Cihaz sayfaları |
| `/lazer-epilasyon-cihazi-karsilastirma` | Karşılaştırma tablosu |
| `/kampanya` | Yıl sonu %40 kampanyası |
| `/ikinci-el-lazer-epilasyon-cihazi` | İkinci el ve takas |
| `/lazer-cihazi-teknik-servis` ve 3 alt sayfa | Teknik servis |
| `/lazer-epilasyon-cihazi-fiyatlari` | Fiyatı belirleyen etkenler ve kazanç hesaplayıcı |
| `/hizmet-bolgeleri` | Türkiye geneli, 7 bölge |
| `/bolge/<bolge>-lazer-epilasyon-cihazi` | 7 bölge sayfası (81 ilin hepsi) |
| `/<sehir>-lazer-epilasyon-cihazi` | 13 şehir sayfası |
| `/rehber` ve `/rehber/<yazi>` | Blog (10 yazı) |
| `/sss`, `/hakkimizda`, `/iletisim`, `/gizlilik-ve-kvkk` | Kurumsal |

Tüm adresler `src/lib/routes.ts` dosyasında tek yerde tanımlıdır. Yeni şehir için `src/data/cities.ts` (özgün metinle; kopya şablon yazmayın), bölgeler için `src/data/regions.ts`, müşteri yorumları için `src/data/testimonials.ts`, yeni yazı için `src/data/blog.ts`, yeni servis için `src/data/services.ts` dosyasına bir kayıt eklemeniz yeterli; menü, site haritası ve iç bağlantılar kendiliğinden güncellenir.

## Tema

Site cihazın ayarını izler: telefon veya bilgisayar karanlık moddaysa karanlık temayla, değilse açık temayla açılır. Dark Reader gibi bir karanlık mod eklentisi açıksa site kendi karanlık temasına geçer ve eklentinin renkleri yeniden çevirmesini kilitler. Sağ üstteki düğmeyle yapılan seçim tarayıcıda saklanır ve otomatik ayarın önüne geçer.

## Ölçüm ve KVKK

`src/config.ts` içinde Meta, TikTok, GA4, GTM veya Google Ads kimliği girildiğinde çerez bandı açılır; pikseller yalnızca "Kabul et" sonrası yüklenir (Google Consent Mode v2 varsayılanı "reddedildi"). Her WhatsApp ve telefon tıklaması Meta/TikTok'a "Contact", GA4'e `whatsapp_click` / `phone_click`, Google Ads'e ise `googleAds` alanındaki etiketle dönüşüm olarak gönderilir. Reklamdan gelen ziyaretçinin UTM / gclid bilgisi oturum boyunca saklanır ve WhatsApp mesajının sonuna kısa bir "(Ref: kaynak / kampanya)" notu eklenir. Search Console, Bing ve Yandex doğrulama kodları `verify` alanına yazılır.
