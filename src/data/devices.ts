// Gerçek İLUMA modelleri. slug değişirse sayfa adresi de değişir.
import ilumax from '../assets/devices/ilumax.jpg';
import pro from '../assets/devices/iluma-pro.jpg';
import ice from '../assets/devices/iluma-ice.jpg';
import type { ImageMetadata } from 'astro';

export type Device = {
  slug: string;
  name: string;
  type: string;
  head: string;
  tagline: string;
  image: ImageMetadata;
  best: string;
  sessions: string;
  cooling: string;
  screen: string;
  spare: string;
  bullets: string[];
  specs: [string, string][];
  description: string;
  long: string[];
  seoTitle: string;
  seoDescription: string;
  faq: [string, string][];
};

const common: [string, string][] = [
  ['Güç', '2000 watt power, 22.000 mikrofarad kapasitör'],
  ['Kullanım', 'Dört mevsim uygulanabilir'],
  ['Cilt analiz kamerası', 'Var, patlayan kılların görünümünü sağlar'],
  ['İşçilik', 'A kalite işçilikle üretim'],
  ['Garanti', '2 yıl'],
  ['Teknik servis', '7/24 destek hattı'],
  ['Ödeme', 'Peşinatsız 12 ay vade farksız kredi kartı taksiti'],
];

export const devices: Device[] = [
  {
    slug: 'ilumax',
    name: 'İLUMAX',
    type: 'Çift başlıklı lazer epilasyon cihazı',
    head: 'Soğuk hava başlığı + buz başlık',
    tagline: 'İki başlık, tek cihaz',
    image: ilumax,
    best: 'Yoğun çalışan, her bölgeye hizmet veren merkezler',
    sessions: '5-6 seansta %90',
    cooling: 'Su + hava, -25°C',
    screen: '15.6 inç',
    spare: '—',
    bullets: ['Soğuk hava + buz başlık bir arada', '5-6 seansta %90 dökülme', 'Su ve hava soğutma, -25°C'],
    specs: [
      ['Başlıklar', 'Orijinal İngiliz lambalı soğuk hava başlığı + orijinal İngiliz lambalı buz başlık'],
      ['Sonuç', '5-6 seans arasında %90 dökülme'],
      ['Soğutma', 'Su soğutma, hava soğutma, -25 derece'],
      ['Ekran', '15.6 inç, yapay zeka temalı'],
      ...common,
    ],
    description:
      'İLUMAX, soğuk hava ve buz başlığı tek gövdede birleştiren çift başlıklı lazer epilasyon cihazıdır. Orijinal İngiliz lambalı iki başlıkla her cilt ve bölge için doğru başlığı seçersiniz.',
    long: [
      'Salonunuza gelen her müşteri aynı değildir: kimi hassas cildiyle konfor ister, kimi en kısa sürede sonuç. İLUMAX bu iki beklentiyi tek cihazda karşılar. Soğuk hava başlığı geniş bölgelerde hız kazandırır, buz başlık ise temas soğutmasıyla hassas bölgelerde konfor sağlar.',
      'Su ve hava soğutma birlikte çalışır ve başlık sıcaklığını -25 dereceye indirir. 2000 watt güç ve 22.000 mikrofarad kapasitör gün boyu kesintisiz performans sunar. 15.6 inç yapay zeka temalı ekranından seans ayarları saniyeler içinde değişir.',
      'Dahili cilt analiz kamerası, uygulama bölgesindeki patlayan kılları görüntüler. Seans sonucunu müşterinize ekranda gösterebilir, güven ve tekrar randevu kazanırsınız.',
    ],
    seoTitle: 'İLUMAX Çift Başlıklı Diode Lazer Epilasyon Cihazı',
    seoDescription: 'İLUMAX çift başlıklı lazer epilasyon cihazı: soğuk hava + buz başlık, 5-6 seansta %90 dökülme, -25°C soğutma, 2000 W, cilt analiz kamerası. %40 yıl sonu indirimi.',
    faq: [
      ['Çift başlığın avantajı nedir?', 'Soğuk hava ve buz başlık aynı cihazda olduğu için müşteriye ve bölgeye göre başlık seçersiniz; tek cihazla iki farklı uygulama yaparsınız.'],
      ['İLUMAX kaç seansta sonuç verir?', 'İLUMAX ile 5-6 seans arasında %90 dökülme sağlanır.'],
      ['Cilt analiz kamerası ne işe yarar?', 'Uygulama bölgesindeki patlayan kılların görünümünü sağlar; seans sonucunu müşterinize gösterebilirsiniz.'],
    ],
  },
  {
    slug: 'iluma-pro',
    name: 'İLUMA-PRO',
    type: 'Soğuk hava başlıklı lazer epilasyon cihazı',
    head: 'Soğuk hava başlığı',
    tagline: 'Hızlı sonuç, yedek başlık güvencesi',
    image: pro,
    best: 'Hızlı sonuç isteyen, büyüyen salonlar',
    sessions: '5-6 seansta %90',
    cooling: 'Su + hava, -25°C',
    screen: '15.6 inç',
    spare: '1 adet hediye',
    bullets: ['Orijinal İngiliz lambalı soğuk hava başlığı', '5-6 seansta %90 dökülme', '1 adet yedek başlık'],
    specs: [
      ['Başlık', 'Orijinal İngiliz lambalı soğuk hava başlığı'],
      ['Yedek başlık', '1 adet yedek başlık veriliyor'],
      ['Sonuç', '5-6 seans arasında %90 dökülme'],
      ['Soğutma', 'Su soğutma, hava soğutma, -25 derece'],
      ['Ekran', '15.6 inç, yapay zeka temalı'],
      ...common,
    ],
    description:
      'İLUMA-PRO, orijinal İngiliz lambalı soğuk hava başlığıyla 5-6 seansta %90 dökülme sağlar. Cihazla birlikte 1 adet yedek başlık verilir; salonunuz bir gün bile durmaz.',
    long: [
      'İLUMA-PRO hız ve süreklilik isteyen salonlar için tasarlandı. Orijinal İngiliz lambalı soğuk hava başlığı geniş bölgeleri hızla tarar ve 5-6 seans arasında %90 dökülme sağlar.',
      'Su ve hava soğutma birlikte -25 dereceye iner; müşteriniz seans boyunca konforludur. 2000 watt güç ve 22.000 mikrofarad kapasitör yoğun günlerde bile performansı sabit tutar.',
      'Cihazla birlikte verilen yedek başlık en büyük güvencenizdir: başlıkta bir sorun olduğunda yedeği takar, randevularınıza devam edersiniz.',
    ],
    seoTitle: 'İLUMA-PRO Soğuk Hava Başlıklı Diode Lazer',
    seoDescription: 'İLUMA-PRO soğuk hava başlıklı lazer epilasyon cihazı: 5-6 seansta %90 dökülme, 1 yedek başlık, -25°C su + hava soğutma, 15.6" ekran, 2000 W. %40 indirim.',
    faq: [
      ['Yedek başlık neden önemli?', 'Başlıkta bir sorun olduğunda yedeği takıp seanslara devam edersiniz; randevularınız iptal olmaz.'],
      ['Soğuk hava başlığı acıtır mı?', 'Su ve hava soğutma birlikte çalışır ve -25 dereceye iner; uygulama konforludur.'],
      ['İLUMA-PRO ile İLUMAX arasındaki fark nedir?', 'İLUMA-PRO tek soğuk hava başlığı ve 1 yedek başlıkla gelir; İLUMAX ise soğuk hava ve buz başlığı birlikte sunar.'],
    ],
  },
  {
    slug: 'iluma-ice',
    name: 'İLUMA-ICE',
    type: 'Buz başlıklı lazer epilasyon cihazı',
    head: 'Buz başlık',
    tagline: 'Buz başlıkla akıllı başlangıç',
    image: ice,
    best: 'Yeni açılan ya da lazere yeni başlayan salonlar',
    sessions: '7-8 seansta %90',
    cooling: 'Su, -25°C',
    screen: '10.4 inç',
    spare: '—',
    bullets: ['Orijinal İngiliz lambalı buz başlık', '7-8 seansta %90 dökülme', 'Su soğutma, -25°C'],
    specs: [
      ['Başlık', 'Orijinal İngiliz lambalı buz başlık'],
      ['Sonuç', '7-8 seans arasında %90 dökülme'],
      ['Soğutma', 'Su soğutma, -25 derece'],
      ['Ekran', '10.4 inç, yapay zeka temalı'],
      ...common,
    ],
    description:
      'İLUMA-ICE, orijinal İngiliz lambalı buz başlığıyla lazer epilasyona güçlü bir başlangıç yapmanızı sağlar. 7-8 seansta %90 dökülme sunar.',
    long: [
      'Lazer epilasyona yeni başlıyorsanız İLUMA-ICE doğru adımdır. Orijinal İngiliz lambalı buz başlık, temas yüzeyini -25 dereceye kadar soğutarak cildi korur ve müşterinize konforlu bir seans yaşatır.',
      'Büyük kardeşleriyle aynı 2000 watt güç ve 22.000 mikrofarad kapasitörle çalışır; 7-8 seans arasında %90 dökülme sağlar. 10.4 inç yapay zeka temalı ekranı kullanımı kolaylaştırır.',
      'Salonunuz büyüdüğünde takas programıyla İLUMA-ICE cihazınızı İLUMA-PRO veya İLUMAX modelinde peşinat olarak değerlendirebilirsiniz.',
    ],
    seoTitle: 'İLUMA-ICE Buz Başlıklı Profesyonel Diode Lazer',
    seoDescription: 'Salonlar için profesyonel buz başlıklı lazer epilasyon cihazı İLUMA-ICE: 7-8 seansta %90 dökülme, -25°C su soğutma, 10.4" ekran, 2000 W, cilt analiz kamerası, 2 yıl garanti. %40 indirim.',
    faq: [
      ['Buz başlık ne demek?', 'Başlığın temas yüzeyi -25 dereceye kadar soğutulur; lazer atışı sırasında cilt korunur ve müşteri konforlu bir seans geçirir.'],
      ['İLUMA-ICE kaç seansta sonuç verir?', 'İLUMA-ICE ile 7-8 seans arasında %90 dökülme sağlanır.'],
      ['İleride büyük modele geçebilir miyim?', 'Evet, takas programıyla İLUMA-ICE cihazınızı İLUMA-PRO veya İLUMAX modelinde peşinat olarak değerlendirebilirsiniz.'],
    ],
  },
];

export const getDevice = (slug: string) => devices.find((d) => d.slug === slug)!;
