// 7 coğrafi bölge, 81 il. Kendi sayfası olan iller şehir sayfasına bağlanır.
export type Region = { slug: string; name: string; provinces: string[]; intro: string; note: string };
export const regions: Region[] = [
  { slug: 'marmara', name: 'Marmara', provinces: ['İstanbul', 'Bursa', 'Kocaeli', 'Sakarya', 'Tekirdağ', 'Balıkesir', 'Çanakkale', 'Edirne', 'Kırklareli', 'Yalova', 'Bilecik'],
    intro: 'Türkiye\'nin en kalabalık bölgesi Marmara\'da salon sayısı ve rekabet en yüksek seviyede. İstanbul\'dan Edirne\'ye, Bursa\'dan Çanakkale\'ye 11 ilin tamamına İLUMA lazer epilasyon cihazı satışı, teslimatı, kurulumu ve uygulayıcı eğitimi sağlıyoruz.',
    note: 'Rekabetin yoğun olduğu Marmara illerinde kısa ve konforlu seans fark yaratır; yüksek seans sayısına sahip salonlar için çift başlıklı İLUMAX, hızlı sonuç isteyenler için İLUMA-PRO öne çıkar.' },
  { slug: 'ege', name: 'Ege', provinces: ['İzmir', 'Manisa', 'Aydın', 'Denizli', 'Muğla', 'Afyonkarahisar', 'Kütahya', 'Uşak'],
    intro: 'Ege\'de İzmir\'den Muğla\'ya, Denizli\'den Afyonkarahisar\'a 8 ilin tamamındaki güzellik merkezlerine İLUMA lazer epilasyon cihazlarını teslim ediyor, kuruyor ve eğitimini veriyoruz.',
    note: 'Sahil illerinde yaz sezonu talebi belirgin biçimde artırır; sıcak aylarda -25 derece su ve hava soğutma seans konforunu korur.' },
  { slug: 'akdeniz', name: 'Akdeniz', provinces: ['Antalya', 'Adana', 'Mersin', 'Hatay', 'Kahramanmaraş', 'Osmaniye', 'Isparta', 'Burdur'],
    intro: 'Merkezimizin bulunduğu Akdeniz Bölgesi\'nde Antalya\'dan Hatay\'a 8 ilin tamamına satış, kurulum, eğitim ve teknik servis veriyoruz. Adana\'ya yakın illerde kurulum ve servis planlaması daha da hızlıdır.',
    note: 'Uzun ve sıcak yazlar nedeniyle bölgede güçlü soğutma ve kesintisiz çalışma öne çıkar; sezonda yoğun çalışan salonlar için çift başlık ya da yedek başlık öneriyoruz.' },
  { slug: 'ic-anadolu', name: 'İç Anadolu', provinces: ['Ankara', 'Konya', 'Kayseri', 'Eskişehir', 'Sivas', 'Kırıkkale', 'Aksaray', 'Karaman', 'Kırşehir', 'Niğde', 'Nevşehir', 'Yozgat', 'Çankırı'],
    intro: 'İç Anadolu\'da Ankara, Konya, Kayseri ve Eskişehir başta olmak üzere 13 ilin tamamındaki güzellik merkezlerine İLUMA lazer epilasyon cihazı satışı, teslimatı ve kurulumu yapıyoruz.',
    note: 'Dört mevsim uygulanabilen İLUMA cihazları, kışı uzun geçen bölgede yılın her ayında gelir sağlar.' },
  { slug: 'karadeniz', name: 'Karadeniz', provinces: ['Samsun', 'Trabzon', 'Ordu', 'Giresun', 'Rize', 'Artvin', 'Gümüşhane', 'Bayburt', 'Tokat', 'Amasya', 'Çorum', 'Sinop', 'Kastamonu', 'Bartın', 'Karabük', 'Zonguldak', 'Düzce', 'Bolu'],
    intro: 'Karadeniz\'de Samsun\'dan Artvin\'e, Düzce\'den Çorum\'a 18 ilin tamamına İLUMA lazer epilasyon cihazı satışı, teslimatı, kurulumu ve uygulayıcı eğitimi sağlıyoruz.',
    note: 'Merkeze uzak ilçelerde servis güvencesi önemlidir; yedek başlıkla gelen İLUMA-PRO, bakım gerektiğinde işin durmamasını sağlar.' },
  { slug: 'dogu-anadolu', name: 'Doğu Anadolu', provinces: ['Erzurum', 'Erzincan', 'Malatya', 'Elazığ', 'Tunceli', 'Bingöl', 'Muş', 'Bitlis', 'Van', 'Hakkari', 'Ağrı', 'Iğdır', 'Kars', 'Ardahan'],
    intro: 'Doğu Anadolu\'da Malatya, Erzurum, Van ve Elazığ başta olmak üzere 14 ilin tamamındaki güzellik merkezlerine İLUMA lazer epilasyon cihazlarını teslim ediyor ve kuruyoruz.',
    note: 'Yeni açılan salonlar için peşinatsız 12 ay vade farksız taksit ve takas seçenekleri ilk yatırımı kolaylaştırır.' },
  { slug: 'guneydogu', name: 'Güneydoğu Anadolu', provinces: ['Gaziantep', 'Şanlıurfa', 'Diyarbakır', 'Mardin', 'Batman', 'Siirt', 'Şırnak', 'Adıyaman', 'Kilis'],
    intro: 'Güneydoğu Anadolu\'da Gaziantep, Şanlıurfa ve Diyarbakır başta olmak üzere 9 ilin tamamına İLUMA lazer epilasyon cihazı satışı, kurulumu ve teknik servisi sağlıyoruz.',
    note: 'Sıcak yazlarda müşteri konforu için güçlü soğutma şarttır; yoğun salonlar için çift başlıklı İLUMAX öne çıkar.' },
];
export const getRegion = (slug: string) => regions.find((r) => r.slug === slug)!;
