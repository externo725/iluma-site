// ─────────────────────────────────────────────────────────────
//  SİTE AYARLARI — numara, hesaplar, kampanya tarihi burada.
//  Bir değeri değiştirip siteyi yeniden yayınlamanız yeterli.
// ─────────────────────────────────────────────────────────────
export const SITE = {
  name: 'İLUMA Medical Technologies',
  short: 'İLUMA',
  slogan: 'Güzellik güçtür, gücünü koru.',
  url: 'https://www.ilumamedikal.com', // alan adınız belli olunca değiştirin

  // WhatsApp: ülke koduyla, boşluksuz (katalogdaki numara — onay bekliyor)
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
    tiktok: 'https://www.tiktok.com/@ilumamedical', // hesap adı onay bekliyor
  },

  // Kampanya: bitiş anında indirim rozetleri ve geri sayım otomatik gizlenir
  campaign: {
    active: true,
    discount: 40,
    endsAt: '2026-12-31T23:59:59+03:00',
    label: 'Yıl sonuna özel',
  },

  // Ölçüm kimlikleri — boş bırakılanlar sayfaya hiç eklenmez
  analytics: {
    metaPixelId: '',
    tiktokPixelId: '',
    ga4Id: '',
  },
};

export const waMessage = (device?: string) =>
  device
    ? `Merhaba, ${device} cihazının %${SITE.campaign.discount} ${SITE.campaign.label.toLowerCase()} indirimli fiyatını öğrenmek istiyorum.`
    : `Merhaba, iluma lazer epilasyon cihazları ve %${SITE.campaign.discount} indirim hakkında bilgi almak istiyorum.`;

export const waLink = (deviceOrText?: string, raw = false) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(raw && deviceOrText ? deviceOrText : waMessage(deviceOrText))}`;

export const telLink = `tel:+${SITE.whatsapp}`;
