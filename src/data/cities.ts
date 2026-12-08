// Şehir sayfaları. Her kayıt kendi özgün metniyle gelir; şablon yalnızca sayfa yapısıdır.
// Teslim süresi, referans salon ve il bazlı servis bilgisi netleştikçe ilgili alanlara ekleyin.
export type City = {
  slug: string; city: string; region: string; scope: 'şehir içi' | 'şehir dışı';
  districts: string[]; sides?: { name: string; districts: string[] }[];
  intro: string; market: string[]; pick: string; pickWhy: string; faq: [string, string][];
};

export const cities: City[] = [
  {
    slug: 'istanbul-lazer-epilasyon-cihazi', city: 'İstanbul', region: 'marmara', scope: 'şehir dışı',
    districts: [],
    sides: [
      { name: 'Avrupa Yakası', districts: ['Bakırköy', 'Beşiktaş', 'Şişli', 'Beylikdüzü', 'Esenyurt', 'Bahçelievler', 'Bağcılar', 'Başakşehir', 'Fatih', 'Sarıyer', 'Küçükçekmece', 'Avcılar'] },
      { name: 'Anadolu Yakası', districts: ['Kadıköy', 'Üsküdar', 'Ataşehir', 'Maltepe', 'Kartal', 'Pendik', 'Ümraniye', 'Tuzla', 'Sancaktepe', 'Çekmeköy', 'Beykoz', 'Sultanbeyli'] },
    ],
    intro: 'İstanbul\'daki güzellik merkezlerine İLUMA lazer epilasyon cihazlarını satıyor, salonunuza teslim ediyor, kuruyor ve uygulayıcılarınızı eğitiyoruz. Avrupa ve Anadolu yakasındaki tüm ilçelere hizmet veriyoruz.',
    market: [
      'İstanbul, Türkiye\'de lazer epilasyon rekabetinin en yoğun olduğu şehir. Aynı caddede birkaç salonun yan yana çalıştığı semtlerde müşteriyi elde tutan şey, seansın kısa sürmesi ve konforlu geçmesi. Bekleme süresi uzayan ya da seansı acılı geçen salon, müşterisini birkaç sokak ötedeki rakibine kaptırabiliyor.',
      'Kira ve personel giderinin yüksek olduğu bir şehirde cihazın gün içinde boş beklemesi de pahalıya patlar. Bu yüzden İstanbul\'daki salonlar için asıl soru "hangi cihaz ucuz" değil, "hangi cihaz günde daha fazla seansı aksatmadan çıkarır" sorusudur.',
    ],
    pick: 'ilumax',
    pickWhy: 'Soğuk hava ve buz başlığı tek gövdede birleştiren İLUMAX, yoğun gün boyunca geniş bölgeleri hızla tarayıp hassas bölgelerde konforu korur. İkinci başlık, birinde bakım gerektiğinde işin durmamasını da sağlar.',
    faq: [
      ['İstanbul\'un iki yakasına da kurulum yapıyor musunuz?', 'Evet. Avrupa ve Anadolu yakasındaki tüm ilçelerde salonunuza teslimat, kurulum ve uygulayıcı eğitimi yapıyoruz.'],
      ['İstanbul\'da teknik servis nasıl veriliyor?', '7/24 destek hattımızdan önce uzaktan ön değerlendirme yapıyor, ardından en kısa sürede müdahale ediyoruz. Önce WhatsApp\'tan fotoğraf ve video ile ön değerlendirme yapıyoruz.'],
      ['Rekabetin yoğun olduğu bir semtte hangi model daha mantıklı?', 'Günlük seans sayınız yüksekse çift başlıklı İLUMAX, hızlı sonuç ve yedek başlık istiyorsanız İLUMA-PRO öneriyoruz. Cihaz testimizle 30 saniyede size uygun modeli görebilirsiniz.'],
    ],
  },
  {
    slug: 'ankara-lazer-epilasyon-cihazi', city: 'Ankara', region: 'ic-anadolu', scope: 'şehir dışı',
    districts: ['Çankaya', 'Keçiören', 'Yenimahalle', 'Mamak', 'Etimesgut', 'Sincan', 'Altındağ', 'Pursaklar', 'Gölbaşı', 'Polatlı', 'Elmadağ', 'Kahramankazan'],
    intro: 'Ankara\'daki güzellik merkezlerine İLUMA lazer epilasyon cihazı satışı, teslimatı, kurulumu ve uygulayıcı eğitimi sağlıyoruz. Çankaya\'dan Etimesgut\'a, Keçiören\'den Gölbaşı\'na tüm ilçelere hizmet veriyoruz.',
    market: [
      'Ankara\'da salon müşterisi sonuç ve güvene bakar; hangi cihazın kullanıldığını soran, seans sayısını karşılaştıran bilinçli bir kitle var. Bu kitleye seans sonucunu göstermek, tekrar randevuyu kolaylaştırır. İLUMA cihazlarındaki cilt analiz kamerası tam da bu işe yarar: patlayan kılları ekranda müşteriye gösterebilirsiniz.',
      'Kışların uzun ve soğuk geçtiği şehirde lazer epilasyon talebi yıl boyunca sürer; yaz öncesi ise belirgin biçimde artar. Dört mevsim uygulanabilen bir cihaz, yılın her ayında gelir demektir.',
    ],
    pick: 'iluma-pro',
    pickWhy: 'Orijinal İngiliz lambalı soğuk hava başlığı ve 1 adet yedek başlıkla gelen İLUMA-PRO, 5-6 seansta %90 dökülme sağlar. Sonuç odaklı Ankara müşterisine hızlı ilerleme gösterirken yedek başlık sayesinde cihazınız durmaz.',
    faq: [
      ['Ankara\'ya teslimat ve kurulum yapıyor musunuz?', 'Evet. Ankara\'nın tüm ilçelerine cihaz teslimatı, kurulum ve uygulayıcı eğitimi yapıyoruz. Teslim tarihi sipariş sırasında sizinle birlikte planlanır.'],
      ['Ankara\'da servis süresi ne kadar?', '7/24 destek hattımızdan önce uzaktan ön değerlendirme yapıyor, ardından en kısa sürede müdahale ediyoruz.'],
      ['Seans sonucunu müşteriye nasıl gösterebilirim?', 'Tüm İLUMA modellerinde bulunan cilt analiz kamerası, uygulama bölgesindeki patlayan kılları ekranda gösterir.'],
    ],
  },
  {
    slug: 'izmir-lazer-epilasyon-cihazi', city: 'İzmir', region: 'ege', scope: 'şehir dışı',
    districts: ['Karşıyaka', 'Bornova', 'Konak', 'Buca', 'Bayraklı', 'Çiğli', 'Karabağlar', 'Gaziemir', 'Narlıdere', 'Balçova', 'Menemen', 'Torbalı', 'Urla', 'Çeşme'],
    intro: 'İzmir\'deki güzellik merkezlerine İLUMA lazer epilasyon cihazlarını teslim ediyor, kuruyor ve eğitimini veriyoruz. Karşıyaka, Bornova, Buca ve Konak başta olmak üzere tüm ilçelere ve Çeşme, Urla gibi sahil ilçelerine hizmet veriyoruz.',
    market: [
      'İzmir\'de lazer epilasyon talebi bahardan itibaren yükselir, yaz boyunca sahil ilçelerinde zirve yapar. Sezon öncesi yoğunlukta cihazın gün boyu kesintisiz çalışması, salonun yıllık kazancını belirleyen dönemdir.',
      'Sıcak ve nemli yaz aylarında seans konforu doğrudan soğutmaya bağlıdır. Su ve hava soğutmanın birlikte çalıştığı, başlık sıcaklığını -25 dereceye indiren bir sistem, sıcak havada da seansın rahat geçmesini sağlar.',
    ],
    pick: 'ilumax',
    pickWhy: 'Sezonda yoğun çalışan İzmir salonları için çift başlıklı İLUMAX öneriyoruz: su ve hava soğutma birlikte -25 dereceye iner, iki başlık sayesinde hem hız hem konfor bir arada olur.',
    faq: [
      ['Çeşme ve Urla gibi sahil ilçelerine kurulum yapıyor musunuz?', 'Evet. İzmir merkez ilçelerinin yanı sıra sahil ilçelerine de teslimat ve kurulum yapıyoruz.'],
      ['Yaz sezonundan önce cihaz almak için ne zaman yazmalıyım?', 'Kurulum ve eğitimi sezon başlamadan tamamlamak için birkaç hafta önceden planlamanızı öneririz. Kampanya dönemindeki siparişlerde %40 indirim de geçerlidir.'],
      ['İzmir\'de teknik servis nasıl?', '7/24 destek hattımızdan önce uzaktan ön değerlendirme yapıyor, ardından en kısa sürede müdahale ediyoruz.'],
    ],
  },
  {
    slug: 'bursa-lazer-epilasyon-cihazi', city: 'Bursa', region: 'marmara', scope: 'şehir dışı',
    districts: ['Osmangazi', 'Nilüfer', 'Yıldırım', 'İnegöl', 'Gemlik', 'Mudanya', 'Gürsu', 'Kestel', 'Mustafakemalpaşa', 'Karacabey', 'Orhangazi'],
    intro: 'Bursa\'daki güzellik merkezlerine İLUMA lazer epilasyon cihazı satışı, teslimatı ve kurulumu yapıyoruz. Nilüfer, Osmangazi ve Yıldırım\'ın yanı sıra İnegöl, Gemlik ve Mudanya\'ya da hizmet veriyoruz.',
    market: [
      'Bursa, sanayisi ve hızla büyüyen yeni yerleşim bölgeleriyle yeni salonların sık açıldığı bir şehir. Nilüfer gibi gelişen ilçelerde ilk yatırımı doğru yapmak, salonun ilk yılını belirliyor.',
      'Yeni açılan bir salon için cihazın kendi kazancıyla ödenmesi önemlidir. Peşinatsız 12 ay vade farksız taksit, ilk aylarda nakit akışını rahatlatır; elinizde eski bir cihaz varsa takas değeri de fiyattan düşülür.',
    ],
    pick: 'iluma-pro',
    pickWhy: 'Bursa\'da yeni açılan ve büyümeyi hedefleyen salonlara İLUMA-PRO\'yu öneriyoruz: hızlı sonuç verir, yedek başlıkla gelir ve taksitle ilk günden kazandırmaya başlar.',
    faq: [
      ['İnegöl ve Gemlik\'e de kurulum yapıyor musunuz?', 'Evet. Bursa\'nın merkez ilçelerine ve İnegöl, Gemlik, Mudanya gibi ilçelerine teslimat ve kurulum yapıyoruz.'],
      ['Yeni salon açıyorum, ödeme nasıl olur?', 'Kredi kartına peşinatsız 12 ay vade farksız taksit uyguluyoruz. Size özel ödeme planını WhatsApp\'tan gönderiyoruz.'],
      ['Elimdeki eski cihazı verebilir miyim?', 'Evet. Eski cihazınızın takas değeri yeni cihazın fiyatından düşülür. Fotoğraf ve model bilgisini WhatsApp\'tan gönderin.'],
    ],
  },
  {
    slug: 'antalya-lazer-epilasyon-cihazi', city: 'Antalya', region: 'akdeniz', scope: 'şehir dışı',
    districts: ['Muratpaşa', 'Konyaaltı', 'Kepez', 'Döşemealtı', 'Aksu', 'Alanya', 'Manavgat', 'Serik', 'Kemer', 'Kumluca', 'Kaş', 'Gazipaşa'],
    intro: 'Antalya\'daki güzellik merkezlerine İLUMA lazer epilasyon cihazlarını teslim ediyor, kuruyor ve eğitimini veriyoruz. Muratpaşa, Konyaaltı ve Kepez\'in yanı sıra Alanya, Manavgat ve Kemer\'e de hizmet veriyoruz.',
    market: [
      'Antalya\'da lazer epilasyon işinin ritmini turizm sezonu belirler. Yaz öncesinde ve sezon boyunca hem yerel hem de şehre çalışmaya ya da tatile gelen müşterilerle talep belirgin biçimde artar. Bu dönemde cihazın tek bir gün durması bile ciddi kayıp demektir.',
      'Uzun ve sıcak yazlarda müşteri konforu için güçlü soğutma şarttır. Ayrıca sezonda salonların uzun saatler çalıştığını düşünürsek, yedek başlık ya da çift başlık cihazın durma riskini azaltır.',
    ],
    pick: 'ilumax',
    pickWhy: 'Sezonda uzun saatler çalışan Antalya salonları için çift başlıklı İLUMAX öneriyoruz. İki başlık hem farklı bölge ve ciltlere hizmet verir hem de birinde bakım gerektiğinde iş durmaz.',
    faq: [
      ['Alanya ve Manavgat\'a kurulum yapıyor musunuz?', 'Evet. Antalya merkezin yanı sıra Alanya, Manavgat, Serik ve Kemer gibi ilçelere de teslimat ve kurulum yapıyoruz.'],
      ['Sezon ortasında arıza olursa ne oluyor?', '7/24 destek hattımızdan önce uzaktan ön değerlendirme yapıyor, ardından en kısa sürede müdahale ediyoruz. 7/24 destek hattımızdan önce uzaktan ön değerlendirme yapıyoruz.'],
      ['Sezondan önce taksitle alabilir miyim?', 'Evet. Peşinatsız 12 ay vade farksız taksitle cihazı sezon başlamadan kurup sezon kazancıyla ödeyebilirsiniz.'],
    ],
  },
  {
    slug: 'konya-lazer-epilasyon-cihazi', city: 'Konya', region: 'ic-anadolu', scope: 'şehir dışı',
    districts: ['Selçuklu', 'Meram', 'Karatay', 'Ereğli', 'Akşehir', 'Beyşehir', 'Seydişehir', 'Çumra', 'Ilgın', 'Kulu'],
    intro: 'Konya\'daki güzellik merkezlerine İLUMA lazer epilasyon cihazı satışı, teslimatı, kurulumu ve uygulayıcı eğitimi sağlıyoruz. Selçuklu, Meram ve Karatay ile Ereğli, Akşehir gibi ilçelere hizmet veriyoruz.',
    market: [
      'Konya, yüzölçümü en büyük ilimiz; merkez ilçelerin yanında kendi çevresine hizmet veren büyük ilçeleri de var. İlçelerde açılan salonlar için en büyük endişe, cihaz arızalandığında servisin ne kadar sürede geleceğidir.',
      'Kadın müşterilerin mahremiyete önem verdiği salonlarda müşteri bağlılığı yüksektir ve tavsiyeyle büyür. Konforlu seans ve görünür sonuç, kulaktan kulağa yayılan en güçlü reklamdır.',
    ],
    pick: 'iluma-ice',
    pickWhy: 'Buz başlıklı İLUMA-ICE, temas soğutmasıyla hassas ciltlerde konforlu bir seans sunar ve bütçe dostu bir başlangıç sağlar. İlçelerde yeni açılan salonlar için iyi bir ilk adımdır.',
    faq: [
      ['Konya\'nın ilçelerine de kurulum yapıyor musunuz?', 'Evet. Merkez ilçelerin yanı sıra Ereğli, Akşehir, Beyşehir gibi ilçelere de teslimat ve kurulum yapıyoruz.'],
      ['İlçedeyim, servis nasıl gelecek?', '7/24 destek hattımızdan önce uzaktan ön değerlendirme yapıyor, ardından en kısa sürede müdahale ediyoruz. Önce WhatsApp\'tan ön değerlendirme yapıyoruz.'],
      ['Hassas ciltler için hangi model uygun?', 'Temas soğutmalı buz başlığıyla İLUMA-ICE ya da iki başlığı bir arada sunan İLUMAX hassas ciltlerde konfor sağlar.'],
    ],
  },
  {
    slug: 'kocaeli-lazer-epilasyon-cihazi', city: 'Kocaeli', region: 'marmara', scope: 'şehir dışı',
    districts: ['İzmit', 'Gebze', 'Darıca', 'Çayırova', 'Dilovası', 'Körfez', 'Derince', 'Gölcük', 'Kartepe', 'Başiskele', 'Karamürsel', 'Kandıra'],
    intro: 'Kocaeli\'ndeki güzellik merkezlerine İLUMA lazer epilasyon cihazlarını teslim ediyor, kuruyor ve eğitimini veriyoruz. İzmit, Gebze, Darıca ve Gölcük başta olmak üzere tüm ilçelere hizmet veriyoruz.',
    market: [
      'Kocaeli, sanayi bölgeleri ve İstanbul\'a yakınlığıyla çalışan nüfusun yoğun olduğu bir il. Çalışan müşteri akşam ve hafta sonu randevularını tercih eder; bu saatlerde salon dolar ve seans süresi kritik hale gelir.',
      'Gebze ve Darıca gibi ilçelerde salonlar İstanbul\'daki rakiplerle de yarışır. Kısa, konforlu seans ve görünür sonuç müşteriyi şehir değiştirmeden sizde tutar.',
    ],
    pick: 'iluma-pro',
    pickWhy: 'Akşam ve hafta sonu yoğunluğu yaşayan Kocaeli salonları için soğuk hava başlıklı, yedek başlıklı İLUMA-PRO öneriyoruz: geniş bölgeleri hızla tarar ve 5-6 seansta %90 dökülme sağlar.',
    faq: [
      ['Gebze ve Darıca\'ya kurulum yapıyor musunuz?', 'Evet. İzmit merkezin yanı sıra Gebze, Darıca, Çayırova ve tüm ilçelere teslimat ve kurulum yapıyoruz.'],
      ['Kocaeli\'nde servis süresi ne kadar?', '7/24 destek hattımızdan önce uzaktan ön değerlendirme yapıyor, ardından en kısa sürede müdahale ediyoruz.'],
      ['Yoğun akşam saatleri için hangi cihaz uygun?', 'Hızlı seans için soğuk hava başlıklı İLUMA-PRO ya da çift başlıklı İLUMAX öneriyoruz.'],
    ],
  },
  {
    slug: 'adana-lazer-epilasyon-cihazi', city: 'Adana', region: 'akdeniz', scope: 'şehir içi',
    districts: ['Seyhan', 'Çukurova', 'Yüreğir', 'Sarıçam', 'Ceyhan', 'Kozan', 'İmamoğlu', 'Karataş'],
    intro: 'Adana Seyhan\'daki merkezimizden şehrin tüm güzellik merkezlerine İLUMA lazer epilasyon cihazı satışı, kurulumu ve teknik servisi sağlıyoruz.',
    market: [
      'Merkezimiz Adana\'da olduğu için cihazları yerinde görebilir, çalışırken inceleyebilirsiniz. Şehir içindeki salonlara teknik servis en hızlı biçimde ulaşır.',
      'Uzun ve sıcak yazların yaşandığı Adana\'da müşteri konforu için soğutma belirleyicidir. Su ve hava soğutmanın birlikte çalıştığı sistemler seansın rahat geçmesini sağlar.',
    ],
    pick: 'ilumax',
    pickWhy: 'Sıcak aylarda yoğun çalışan Adana salonları için iki başlığı ve -25 derece su + hava soğutmayı bir arada sunan İLUMAX öneriyoruz.',
    faq: [
      ['Cihazları Adana\'da yerinde görebilir miyim?', 'Evet. Merkezimiz Adana Seyhan\'da. Ziyaret için WhatsApp\'tan gün ve saat belirleyelim.'],
      ['Adana\'da servis süresi ne kadar?', 'Merkezimiz Adana\'da olduğu için şehir içindeki salonlara en hızlı biçimde müdahale ediyoruz.'],
    ],
  },
  {
    slug: 'mersin-lazer-epilasyon-cihazi', city: 'Mersin', region: 'akdeniz', scope: 'şehir dışı',
    districts: ['Yenişehir', 'Mezitli', 'Toroslar', 'Akdeniz', 'Tarsus', 'Erdemli', 'Silifke'],
    intro: 'Mersin\'deki güzellik merkezlerine İLUMA lazer epilasyon cihazı satışı, kurulumu, uygulayıcı eğitimi ve teknik servis sunuyoruz.',
    market: [
      'Sahil şehri Mersin\'de lazer epilasyon talebi yaz öncesinde belirgin biçimde artar. Yoğun sezonda cihazın durmaması salonun yıllık kazancını belirler.',
      'Adana\'daki merkezimize yakınlığı sayesinde Mersin\'deki salonlara kurulum ve servis planlaması kolaydır.',
    ],
    pick: 'iluma-pro',
    pickWhy: 'Mersin\'in yoğun sezonunda cihazınızın durmaması için yedek başlıklı İLUMA-PRO\'yu öneriyoruz.',
    faq: [
      ['Tarsus ve Erdemli\'ye kurulum yapıyor musunuz?', 'Evet. Mersin merkezin yanı sıra Tarsus, Erdemli ve Silifke\'ye de teslimat ve kurulum yapıyoruz.'],
      ['Mersin\'de servis süresi ne kadar?', '7/24 destek hattımızdan önce uzaktan ön değerlendirme yapıyor, ardından en kısa sürede müdahale ediyoruz.'],
    ],
  },
  {
    slug: 'gaziantep-lazer-epilasyon-cihazi', city: 'Gaziantep', region: 'guneydogu', scope: 'şehir dışı',
    districts: ['Şahinbey', 'Şehitkamil', 'Nizip', 'İslahiye', 'Oğuzeli', 'Nurdağı'],
    intro: 'Gaziantep\'teki güzellik merkezlerine İLUMA lazer epilasyon cihazı satışı, kurulumu ve teknik servisi sağlıyoruz.',
    market: [
      'Güneydoğu\'nun en büyük şehri Gaziantep\'te salonlar hem şehir içinden hem de çevre illerden müşteri ağırlar. Yoğun müşteri trafiğinde seans hızı ve cihazın kesintisiz çalışması öne çıkar.',
      'Yaz aylarının sıcak geçtiği şehirde güçlü soğutma, seansın konforlu geçmesi için önemlidir.',
    ],
    pick: 'ilumax',
    pickWhy: 'Yoğun müşteri trafiği olan Gaziantep salonları için çift başlıklı İLUMAX öne çıkıyor.',
    faq: [
      ['Nizip ve İslahiye\'ye kurulum yapıyor musunuz?', 'Evet. Şahinbey ve Şehitkamil\'in yanı sıra Nizip, İslahiye ve diğer ilçelere de kurulum yapıyoruz.'],
      ['Gaziantep\'te servis süresi ne kadar?', '7/24 destek hattımızdan önce uzaktan ön değerlendirme yapıyor, ardından en kısa sürede müdahale ediyoruz.'],
    ],
  },
  {
    slug: 'hatay-lazer-epilasyon-cihazi', city: 'Hatay', region: 'akdeniz', scope: 'şehir dışı',
    districts: ['Antakya', 'İskenderun', 'Defne', 'Dörtyol', 'Kırıkhan', 'Reyhanlı', 'Samandağ', 'Arsuz', 'Payas', 'Erzin', 'Hassa', 'Altınözü'],
    intro: 'Hatay\'da güzellik merkezi işletiyor ya da yeni bir salon açıyorsanız, İLUMA lazer epilasyon cihazlarını salonunuza kuruyor ve satış sonrası teknik servisle yanınızda oluyoruz.',
    market: [
      'Hatay yeniden ayağa kalkarken yeni açılan salonlar için kurulum, eğitim ve takas seçenekleriyle başlangıcı kolaylaştırıyoruz.',
      'Peşinatsız 12 ay vade farksız taksit, yeni salonun ilk aylarındaki yükü hafifletir.',
    ],
    pick: 'iluma-ice',
    pickWhy: 'Yeni açılan salonlar için bütçe dostu başlangıç sunan, hassas ciltlerde konforlu buz başlıklı İLUMA-ICE öneriyoruz.',
    faq: [
      ['İskenderun ve Dörtyol\'a kurulum yapıyor musunuz?', 'Evet. Antakya, İskenderun, Defne, Dörtyol ve tüm ilçelere kurulum yapıyoruz.'],
      ['Hatay\'da servis süresi ne kadar?', '7/24 destek hattımızdan önce uzaktan ön değerlendirme yapıyor, ardından en kısa sürede müdahale ediyoruz.'],
    ],
  },
  {
    slug: 'osmaniye-lazer-epilasyon-cihazi', city: 'Osmaniye', region: 'akdeniz', scope: 'şehir dışı',
    districts: ['Merkez', 'Kadirli', 'Düziçi', 'Bahçe', 'Toprakkale', 'Sumbas', 'Hasanbeyli'],
    intro: 'Osmaniye\'de lazer epilasyon hizmeti vermek isteyen salonlara İLUMA cihazlarını kuruyor, eğitimi veriyor ve servisle destekliyoruz.',
    market: [
      'Adana\'daki merkezimize yakın olan Osmaniye\'de kurulum ve servis planlaması hızlıdır.',
      'Yeni başlayan salonlar için takas ve taksit seçenekleri bütçeyi rahatlatır.',
    ],
    pick: 'iluma-ice',
    pickWhy: 'Yeni başlayan salonlar için bütçe dostu İLUMA-ICE öneriyoruz.',
    faq: [
      ['Kadirli ve Düziçi\'ne kurulum yapıyor musunuz?', 'Evet. Osmaniye merkez ve tüm ilçelere kurulum yapıyoruz.'],
    ],
  },
  {
    slug: 'kahramanmaras-lazer-epilasyon-cihazi', city: 'Kahramanmaraş', region: 'akdeniz', scope: 'şehir dışı',
    districts: ['Onikişubat', 'Dulkadiroğlu', 'Elbistan', 'Afşin', 'Türkoğlu', 'Pazarcık'],
    intro: 'Kahramanmaraş\'ta güzellik merkezlerine İLUMA lazer epilasyon cihazlarının satışını, kurulumunu ve servisini yapıyoruz.',
    market: [
      'Yeniden açılan salonlar için peşinatsız 12 ay vade farksız taksit ve takas imkanı sunuyoruz.',
      'Elbistan ve Afşin gibi büyük ilçelere de kurulum ve servis veriyoruz.',
    ],
    pick: 'iluma-pro',
    pickWhy: 'Hızlı sonuç ve yedek başlıkla cihazın durmamasını sağlayan İLUMA-PRO öneriyoruz.',
    faq: [
      ['Elbistan\'a kurulum yapıyor musunuz?', 'Evet. Onikişubat, Dulkadiroğlu ve Elbistan, Afşin gibi ilçelere kurulum yapıyoruz.'],
    ],
  },
];
export const cityByName = (name: string) => cities.find((c) => c.city === name);
