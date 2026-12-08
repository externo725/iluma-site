export type ServiceItem = { slug: string; title: string; h1: string; description: string; body: string[]; points: string[]; faq: [string, string][] };

export const serviceItems: ServiceItem[] = [
  {
    slug: 'diode-lazer-bar-degisimi',
    title: 'Diode lazer bar değişimi',
    h1: 'Diode lazer bar değişimi',
    description: 'Diode lazer cihazlarında bar değişimi: orijinal yedek parça, 7/24 destek. Adana merkezli, Türkiye geneli destek.',
    body: [
      'Diode lazer cihazında bar, atışın üretildiği kalbin kendisidir. Atış gücünde düşme, sonuçlarda gerileme ya da hata mesajları çoğu zaman barın değişim zamanının geldiğini gösterir.',
      'Teknik ekibimiz cihazınızı kontrol eder, barın durumunu ölçer ve gerekirse orijinal yedek parçayla değişimi yapar. Değişimden sonra cihaz test atışlarıyla doğrulanır.',
    ],
    points: ['Ücretsiz ön kontrol için WhatsApp\'tan fotoğraf ve video', 'Orijinal yedek parça', 'Değişim sonrası test atışı', 'Her işlemde kredi kartına 2 taksit, vade farksız'],
    faq: [
      ['Barın değişmesi gerektiğini nasıl anlarım?', 'Atış gücünün düşmesi, seans sonuçlarının gerilemesi veya cihazın hata vermesi en yaygın işaretlerdir. Fotoğraf ve video gönderin, ön değerlendirmeyi yapalım.'],
      ['Bar değişimi ne kadar sürer?', 'Süre parçanın durumuna göre değişir; fotoğraf ve videoyla ön değerlendirme yapıp size net süre veriyoruz.'],
    ],
  },
  {
    slug: 'lazer-baslik-tamiri',
    title: 'Lazer başlık tamiri ve değişimi',
    h1: 'Lazer başlık tamiri ve değişimi',
    description: 'Soğuk hava ve buz başlık tamiri, başlık kapağı, buton, hortum ve kristal değişimi, sıfır soğuk hava başlığı satışı. 7/24 teknik destek.',
    body: [
      'Başlık, cihazın müşteriye dokunan tek parçasıdır ve en çok yıpranan bölümdür. Kapak, buton, soğuk hava jakı, hortum ya da kristaldeki küçük bir arıza bütün seansları durdurabilir.',
      'Başlık kapağı, buton, soğuk hava jakı ve hortumu değişimi; diode lazer, soğuk hava lazer ve buz lazer kristal değişimi yapıyoruz. Gerekirse sıfır soğuk hava başlığı da temin ediyoruz.',
    ],
    points: ['Başlık kapağı, buton, jak ve hortum değişimi', 'Diode, soğuk hava ve buz lazer kristal değişimi', 'Sıfır soğuk hava başlığı satışı', 'Orijinal yedek parça'],
    faq: [
      ['Kristal çatladı, cihaz kullanılabilir mi?', 'Çatlak kristalle uygulama yapmayın; cilt güvenliği için kristal değişmelidir. Fotoğrafını gönderin, hemen yönlendirelim.'],
      ['Başka marka cihazların başlığını tamir ediyor musunuz?', 'Farklı marka diode lazer cihazlarının başlıklarını da değerlendiriyoruz. Model bilgisini WhatsApp\'tan iletin.'],
    ],
  },
  {
    slug: 'lazer-cihazi-sogutma-tamiri',
    title: 'Lazer cihazı soğutma ve elektronik tamiri',
    h1: 'Soğutma sistemi ve elektronik tamiri',
    description: 'Lazer cihazında soğutma sistemi tamiri, su ve tesisat revizyonu, anakart, ekran, PLC ve power tamiratı, 1200-2000 W power temini.',
    body: [
      'Soğutma yetersiz kaldığında cihaz kendini korumak için durur ya da müşteri seansı rahatsız geçirir. Su tesisatı, pompa ve soğutma ünitesinin düzenli bakımı cihaz ömrünü uzatır.',
      'Soğutma sistemi tamiratı, cihaz su ve tesisat bölümü revizyonu, anakart, ekran, PLC ve power tamiratı yapıyoruz. 1200-2000 watt power temini ve cihaz genel bakımı da hizmetlerimiz arasında.',
    ],
    points: ['Soğutma sistemi tamiratı', 'Su ve tesisat revizyonu', 'Anakart, ekran, PLC ve power tamiratı', 'Power temini (1200-2000 watt)', 'Cihaz genel bakımı'],
    faq: [
      ['Cihaz sürekli soğutma hatası veriyor, ne yapmalıyım?', 'Cihazı çalıştırmaya devam etmeyin. Hata ekranının fotoğrafını gönderin; uzaktan ön kontrol yapıp gerekirse ekip yönlendirelim.'],
      ['Genel bakım ne sıklıkla yapılmalı?', 'Kullanım yoğunluğuna göre değişir. Cihazınızı ve kullanımınızı anlatın, size uygun bakım aralığını önerelim.'],
    ],
  },
];
