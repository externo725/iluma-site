// ─────────────────────────────────────────────────────────────
//  SİTE AYARLARI — numara, hesaplar, kampanya tarihi burada.
//  Bir değeri değiştirip siteyi yeniden yayınlamanız yeterli.
// ─────────────────────────────────────────────────────────────
export const SITE = {
  name: 'İLUMA Medical Technologies',
  short: 'İLUMA',
  slogan: 'Güzellik güçtür, gücünü koru.',
  url: 'https://www.ilumamedical.com',

  // WhatsApp: ülke koduyla, boşluksuz
  whatsapp: '905340372129',
  phoneDisplay: '0534 037 21 29',
  email: 'ilumamedikal01@gmail.com',

  address: {
    street: 'Gülbahçesi Mah. 13440 Sk. No: 25/B',
    district: 'Seyhan',
    city: 'Adana',
    country: 'TR',
  },
  serviceAreas: ['Hatay', 'Adana', 'Mersin', 'Osmaniye', 'Kahramanmaraş', 'Gaziantep'],
  hours: 'Pazar günü dahil haftanın her günü',

  social: {
    instagram: 'https://www.instagram.com/ilumamedical',
    instagramService: 'https://www.instagram.com/ilumateknikservis',
    tiktok: 'https://www.tiktok.com/@ilumamedical',
  },

  // Kampanya: bitiş anında indirim rozetleri ve geri sayım otomatik gizlenir
  campaign: {
    active: true,
    discount: 40,
    endsAt: '2026-12-31T23:59:59+03:00',
    label: 'Yıl sonuna özel',
  },

  // Ölçüm kimlikleri — boş bırakılanlar sayfaya hiç eklenmez.
  // Pikseller yalnızca ziyaretçi çerez bandında "Kabul et" dedikten sonra yüklenir.
  analytics: {
    metaPixelId: '',   // ör. '123456789012345'
    tiktokPixelId: '', // ör. 'C1ABCDEF2GHIJK3LMNOP'
    ga4Id: '',         // ör. 'G-XXXXXXXXXX'
    gtmId: '',         // isteğe bağlı, ör. 'GTM-XXXXXXX' (doluysa olaylar dataLayer'a da gider)
  },

  // Arama motoru doğrulama kodları (Search Console / Bing / Yandex "HTML etiketi" yöntemindeki content değeri)
  verify: {
    google: '',
    bing: '',
    yandex: '',
  },

  // Google Ads dönüşümleri — Ads panelinde "Dönüşümler" altında oluşturulan kimlik ve etiketler.
  // Boşken hiçbir Ads kodu yüklenmez.
  googleAds: {
    id: '',             // ör. 'AW-123456789'
    whatsappLabel: '',  // WhatsApp tıklaması dönüşüm etiketi, ör. 'AbCdEfGhIjk'
    phoneLabel: '',     // Telefon tıklaması dönüşüm etiketi
  },
};

export const waMessage = (device?: string) =>
  device
    ? `Merhaba, ${device} cihazının %${SITE.campaign.discount} ${SITE.campaign.label.toLowerCase()} indirimli fiyatını öğrenmek istiyorum.`
    : `Merhaba, iluma lazer epilasyon cihazları ve %${SITE.campaign.discount} indirim hakkında bilgi almak istiyorum.`;

export const waLink = (deviceOrText?: string, raw = false) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(raw && deviceOrText ? deviceOrText : waMessage(deviceOrText))}`;

export const telLink = `tel:+${SITE.whatsapp}`;
