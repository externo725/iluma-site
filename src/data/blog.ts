export type Post = { slug: string; title: string; description: string; date: string; related: string[]; body: string };

export const posts: Post[] = [
  {
    slug: 'guzellik-merkezi-acmak',
    title: 'Güzellik merkezi açmak: lazerle başlama rehberi',
    description: 'Güzellik merkezi açarken hizmet seçimi, cihaz yatırımı, yer, personel ve ilk müşteriler. Lazer epilasyonla başlamanın adımları.',
    date: '2026-12-02',
    related: ['iluma-ice', 'iluma-pro'],
    body: `
<p>Güzellik merkezi açmak isteyenlerin ilk sorusu genellikle "hangi hizmetle başlamalıyım?" olur. Lazer epilasyon, tekrar eden seansları sayesinde düzenli gelir getiren ve salonun temelini oluşturan hizmetlerden biridir. Bu rehberde başlarken atmanız gereken adımları sıraladık.</p>
<h2>1. Hizmet planı</h2>
<p>Tek bir ana hizmetle başlayıp zamanla genişlemek, ilk yatırımı kontrol altında tutar. Lazer epilasyon ana hizmet olduğunda müşteri her 4-8 haftada bir geri gelir; bu da cilt bakımı gibi ek hizmetleri satmak için doğal bir fırsat yaratır.</p>
<h2>2. Yer seçimi</h2>
<p>Ulaşımı kolay, kadın müşterinin kendini rahat hissettiği ve mahremiyetin korunduğu bir mekan seçin. Lazer odası için prizi, havalandırması ve cihazın rahatça hareket edeceği alanı olan bir oda yeterlidir.</p>
<h2>3. Cihaz yatırımı</h2>
<p>Salonun en büyük kalemi cihazdır. Fiyat kadar garanti, servis süresi, yedek başlık ve eğitim de önemlidir. Fiyatı neyin belirlediğini <a href="/lazer-epilasyon-cihazi-fiyatlari">lazer epilasyon cihazı fiyatları</a> sayfamızda anlattık. Bütçe dostu bir başlangıç için <a href="/lazer-epilasyon-cihazlari/iluma-ice">İLUMA-ICE</a>, hızlı büyümeyi hedefleyenler için <a href="/lazer-epilasyon-cihazlari/iluma-pro">İLUMA-PRO</a> iyi bir seçimdir.</p>
<h2>4. Ödeme planı</h2>
<p>Peşinatsız ve vade farksız taksit, cihazın ilk aylardaki kazancıyla ödenmesini sağlar. Böylece nakit sermayenizi dekorasyon, kira ve tanıtım için ayırabilirsiniz.</p>
<h2>5. Uygulayıcı ve eğitim</h2>
<p>Cihazı kullanacak kişinin eğitimli olması hem sonuç hem müşteri güvenliği için şarttır. Cihazı aldığınız firmanın kurulumda eğitim verip vermediğini sorun. İzin ve belgeler konusunda bulunduğunuz ilin ilgili kurumlarından güncel bilgi almayı unutmayın.</p>
<h2>6. İlk müşteriler</h2>
<p>Açılış kampanyası, tanıdık çevre ve sosyal medya ilk müşterileri getirir. Cihazdaki cilt analiz kamerasıyla seans sonucunu müşteriye göstermek, tavsiyeyle büyümenin en kolay yoludur.</p>
<p>Hangi ilde olursanız olun, cihazınızı <a href="/hizmet-bolgeleri">Türkiye'nin her yerine</a> teslim edip kuruyoruz.</p>`,
  },
  {
    slug: 'lazer-epilasyon-cihazi-taksitle-nasil-alinir',
    title: 'Lazer epilasyon cihazı taksitle nasıl alınır?',
    description: 'Peşinatsız ve vade farksız taksitle lazer cihazı almak: kredi kartı taksiti, takasla peşinat ve cihazın kendi kazancıyla ödenmesi.',
    date: '2026-12-02',
    related: ['ilumax', 'iluma-pro', 'iluma-ice'],
    body: `
<p>Lazer epilasyon cihazı salonun en büyük yatırımıdır; çoğu salon sahibi bu yatırımı taksitle yapar. Doğru ödeme planı, cihazın kendi kazancıyla ödenmesini sağlar.</p>
<h2>Kredi kartına taksit</h2>
<p>En yaygın yöntem kredi kartına taksittir. İLUMA'da kredi kartına peşinatsız 12 ay vade farksız taksit uygulanır; yani taksitli fiyat peşin fiyattan farklı değildir.</p>
<h2>Takasla başlangıç</h2>
<p>Elinizde eski bir cihaz varsa <a href="/ikinci-el-lazer-epilasyon-cihazi">takas değeri</a> yeni cihazın fiyatından düşülür. Bu, aylık taksit tutarını da azaltır.</p>
<h2>Cihaz kendini kaç ayda öder?</h2>
<p>Aylık taksiti, cihazın aylık getireceği ciroyla karşılaştırın. Günde birkaç seansla bile taksitin genellikle rahatça karşılandığını görürsünüz. Kendi rakamlarınızla hesaplamak için <a href="/lazer-epilasyon-cihazi-fiyatlari#kazanc">kazanç hesaplayıcımızı</a> kullanın ya da <a href="/rehber/lazer-cihazi-kendini-kac-ayda-oder">bu yazıyı</a> okuyun.</p>
<h2>Taksit teklifini karşılaştırırken</h2>
<ul><li>Vade farkı var mı, toplam ne ödeyeceksiniz?</li><li>Peşinat isteniyor mu?</li><li>Kurulum, eğitim ve garanti fiyata dahil mi?</li><li>Kampanya indirimi taksitte de geçerli mi?</li></ul>
<p>Size özel ödeme planı için WhatsApp'tan yazın. Fiyatı belirleyen diğer etkenler için <a href="/lazer-epilasyon-cihazi-fiyatlari">fiyat rehberimize</a> bakın.</p>`,
  },
  {
    slug: 'tek-baslik-mi-cift-baslik-mi',
    title: 'Tek başlık mı, çift başlık mı? Günlük seans sayısına göre seçim',
    description: 'Tek başlıklı ve çift başlıklı lazer epilasyon cihazı arasındaki fark, hangi salon için hangisinin mantıklı olduğu.',
    date: '2026-12-02',
    related: ['ilumax', 'iluma-pro'],
    body: `
<p>Lazer epilasyon cihazı seçerken karşınıza çıkan sorulardan biri başlık sayısıdır. Doğru cevap, salonunuzun günde kaç seans yaptığına ve müşteri profilinize bağlıdır.</p>
<h2>Tek başlıklı cihaz</h2>
<p>Tek başlıklı cihazlar, belirli bir başlık tipinde uzmanlaşır. Soğuk hava başlığı geniş bölgelerde hız sağlar, buz başlık temas soğutmasıyla hassas ciltlerde konfor sunar. Günlük seans sayısı orta düzeyde olan ve müşteri profili belli salonlar için yeterlidir.</p>
<h2>Çift başlıklı cihaz</h2>
<p>Çift başlıklı cihazlar iki başlığı tek gövdede birleştirir. <a href="/lazer-epilasyon-cihazlari/ilumax">İLUMAX</a>'ta soğuk hava başlığı ile buz başlık bir aradadır; müşteriye ve bölgeye göre başlık seçersiniz.</p>
<h2>Hangisi size uygun?</h2>
<ul><li><b>Günde az seans, yeni salon:</b> tek başlık yeterli; bütçe dostu başlangıç yapın.</li><li><b>Hızlı sonuç, yoğun gün:</b> soğuk hava başlıklı ve yedek başlıklı <a href="/lazer-epilasyon-cihazlari/iluma-pro">İLUMA-PRO</a>.</li><li><b>Çok sayıda seans, farklı cilt tipleri:</b> çift başlıklı İLUMAX.</li></ul>
<h2>Kesintisiz çalışma</h2>
<p>Başlık, cihazın en çok yıpranan parçasıdır. İkinci başlık ya da yedek başlık, bakım gerektiğinde randevuların iptal edilmesini önler. Yoğun çalışan salonlar için bu, başlık sayısının en büyük avantajıdır.</p>
<p>Modelleri yan yana görmek için <a href="/lazer-epilasyon-cihazi-karsilastirma">karşılaştırma tablomuza</a> bakın.</p>`,
  },
  {
    slug: 'lazer-cihazi-alirken-sorulacak-10-soru',
    title: 'Lazer cihazı alırken satıcıya sormanız gereken 10 soru',
    description: 'Lazer epilasyon cihazı satın almadan önce satıcıya sorulması gereken garanti, servis, başlık, eğitim ve ödeme soruları.',
    date: '2026-12-02',
    related: ['ilumax', 'iluma-pro', 'iluma-ice'],
    body: `
<p>Lazer epilasyon cihazı satan çok sayıda firma var ve hepsi benzer sözler veriyor. Doğru seçimi yapmak için satıcıya şu 10 soruyu sorun ve cevapları yazılı alın.</p>
<h2>Cihaz</h2>
<ol><li><b>Başlıktaki lambanın kökeni ne?</b> Lamba cihazın kalbidir.</li><li><b>Gücü ve soğutma sıcaklığı kaç?</b> Teknik değerler her belgede aynı olmalı.</li><li><b>Kaç seansta sonuç veriyor?</b> Seans sayısı müşteri memnuniyetini belirler.</li><li><b>Yedek başlık var mı?</b> Başlık arızasında işiniz durmasın.</li></ol>
<h2>Garanti ve servis</h2>
<ol start="5"><li><b>Garanti süresi ne kadar, neyi kapsıyor?</b></li><li><b>Servis kaç saatte geliyor?</b> Süreyi yazılı isteyin.</li><li><b>Yedek parça bulunuyor mu?</b></li></ol>
<h2>Kurulum ve ödeme</h2>
<ol start="8"><li><b>Kurulum ve uygulayıcı eğitimi fiyata dahil mi?</b></li><li><b>Taksitte vade farkı var mı?</b></li><li><b>Eski cihazımı takas ediyor musunuz?</b></li></ol>
<p>Bu soruların İLUMA'daki cevaplarını <a href="/sss">sık sorulanlar</a> sayfamızda, fiyatı belirleyen etkenleri <a href="/lazer-epilasyon-cihazi-fiyatlari">fiyat rehberimizde</a> bulabilirsiniz.</p>`,
  },
  {
    slug: 'lazer-cihazi-bakimi',
    title: 'Lazer epilasyon cihazında günlük ve haftalık bakım',
    description: 'Lazer cihazının ömrünü uzatan günlük ve haftalık bakım: başlık temizliği, su seviyesi, filtre ve doğru kapatma.',
    date: '2026-12-02',
    related: ['ilumax', 'iluma-pro', 'iluma-ice'],
    body: `
<p>Lazer epilasyon cihazının ömrü, gösterdiğiniz özene bağlıdır. Basit bir bakım rutini hem arızaları azaltır hem de seans kalitesini korur. Aşağıdaki öneriler genel niteliktedir; cihazınızın kullanım kılavuzu ve kurulumda verilen eğitim her zaman önceliklidir.</p>
<h2>Her seanstan sonra</h2>
<ul><li>Başlık ucunu ve kristali üreticinin önerdiği şekilde temizleyin.</li><li>Kristalde çizik ya da çatlak olup olmadığına bakın; çatlak kristalle uygulama yapmayın.</li></ul>
<h2>Her gün</h2>
<ul><li>Cihazı açmadan önce su seviyesini kontrol edin.</li><li>Hortum ve kabloların ezilmediğinden, bükülmediğinden emin olun.</li><li>Gün sonunda cihazı kılavuzdaki sırayla kapatın.</li></ul>
<h2>Her hafta</h2>
<ul><li>Hava girişlerini ve fan çevresini tozdan arındırın.</li><li>Soğutmanın her zamanki seviyeye inip inmediğini gözlemleyin.</li></ul>
<h2>Ne zaman servis çağırmalı?</h2>
<p>Atış gücünde düşme, soğutmanın yetersiz kalması, hata mesajları ya da su sızıntısı fark ettiğinizde cihazı zorlamadan servisle iletişime geçin. Fotoğraf ve video gönderirseniz ön değerlendirmeyi hızla yaparız. Ayrıntılar için <a href="/lazer-cihazi-teknik-servis">teknik servis</a> sayfamıza bakın.</p>`,
  },
  {
    slug: 'lazer-epilasyon-cihazi-alirken-dikkat-edilmesi-gerekenler',
    title: 'Lazer epilasyon cihazı alırken dikkat edilmesi gereken 7 şey',
    description: 'Salonunuz için diode lazer cihazı seçerken garanti, atış sınırı, soğutma ve servisi nasıl değerlendirmelisiniz?',
    date: '2026-12-01',
    related: ['ilumax', 'iluma-pro'],
    body: `
<p>Lazer epilasyon cihazı bir güzellik merkezinin en büyük yatırımlarından biridir. Doğru cihaz yıllarca kazandırır; yanlış cihaz ise servis bekleyerek geçen günler demektir. Satın almadan önce şu yedi noktaya bakın.</p>
<h2>1. Atış sınırı</h2>
<p>Bazı cihazlar belirli bir atış sayısından sonra bar değişimi ister. Sınırsız atış garantisi, uzun vadede maliyetinizi öngörülebilir kılar.</p>
<h2>2. Soğutma sistemi</h2>
<p>Müşteri konforu doğrudan soğutmaya bağlıdır. Hava ve su soğutmayı birlikte kullanan, başlık sıcaklığını -25 dereceye kadar indiren sistemler seansları acısız hale getirir.</p>
<h2>3. Belgeler</h2>
<p>CE ve ISO belgelerini mutlaka isteyin. Belgesiz cihazlar hem müşteri güvenliği hem de denetimler açısından risk taşır.</p>
<h2>4. Teknik servis süresi</h2>
<p>Cihaz arızalandığında her gün kayıptır. Servisin kaç saatte geldiğini yazılı olarak sorun.</p>
<h2>5. Garanti kapsamı</h2>
<p>Garantinin süresi kadar neyi kapsadığı da önemlidir. Bar, başlık ve anakartın kapsamda olup olmadığını öğrenin.</p>
<h2>6. Ödeme esnekliği</h2>
<p>Peşinatsız ve vade farksız taksit, cihazın kendi kazancıyla ödenmesini sağlar.</p>
<h2>7. Eğitim</h2>
<p>En iyi cihaz bile doğru kullanılmazsa sonuç vermez. Kurulumda uygulayıcı eğitimi verilip verilmediğini sorun.</p>`,
  },
  {
    slug: 'lazer-cihazi-kendini-kac-ayda-oder',
    title: 'Lazer epilasyon cihazı kendini kaç ayda öder?',
    description: 'Günlük seans sayısı ve seans ücretinizle cihazınızın aylık kazancını basitçe hesaplayın.',
    date: '2026-12-01',
    related: ['iluma-pro', 'iluma-ice'],
    body: `
<p>Bir lazer cihazının ne kadar sürede kendini ödeyeceği üç rakama bağlıdır: günde kaç seans yaptığınız, seans başına ne kadar aldığınız ve ayda kaç gün çalıştığınız.</p>
<h2>Basit formül</h2>
<p><strong>Aylık ciro = günlük seans × seans ücreti × aylık çalışma günü</strong></p>
<p>Örneğin günde 8 seans, seans başı 900 TL ve ayda 24 gün çalışan bir salonun aylık lazer cirosu 172.800 TL olur. Bu rakamdan kira, personel ve sarf giderlerinizi düşerek net kazancınızı bulursunuz.</p>
<h2>Geri ödeme süresi</h2>
<p>Cihaz bedelini aylık net kazancınıza bölün. 12 ay vade farksız taksitle aldığınızda ise cihaz, taksitleri kendi kazancıyla ödemeye başlar.</p>
<p>Kendi rakamlarınızla hesaplamak için ana sayfamızdaki kazanç hesaplayıcıyı kullanabilir, cihaz fiyatını ve taksit planını WhatsApp'tan isteyebilirsiniz.</p>`,
  },
  {
    slug: 'hatayda-guzellik-merkezi-acmak',
    title: 'Hatay\'da güzellik merkezi açmak: lazer epilasyonla başlamak',
    description: 'Hatay\'da yeni bir güzellik merkezi açarken lazer epilasyonu neden ilk hizmetiniz yapmalısınız?',
    date: '2026-12-01',
    related: ['iluma-ice', 'ilumax'],
    body: `
<p>Hatay yeniden ayağa kalkarken yeni işletmeler de birer birer açılıyor. Güzellik merkezi açmayı düşünüyorsanız lazer epilasyon, düzenli ve tekrar eden müşteri getiren en güçlü hizmetlerden biridir.</p>
<h2>Neden lazer epilasyon?</h2>
<p>Bir müşteri tam sonuç için cihaza göre 5-8 seans gelir. Bu da her yeni müşterinin aylarca salonunuza uğraması ve diğer hizmetlerinizi de denemesi demektir.</p>
<h2>Başlangıç için ne gerekir?</h2>
<ul><li>Belgeli bir diode lazer cihazı</li><li>Sedye, etejer ve estetisyen koltuğu</li><li>Eğitimli bir uygulayıcı</li><li>Hızlı ulaşabileceğiniz teknik servis</li></ul>
<p>Yıl sonu kampanyamızda her cihazla birlikte sedye, etejer, estetisyen koltuğu ve hydra facial hediye ediyoruz. Yani salonunuzun temel ekipmanı tek seferde tamamlanıyor.</p>
<h2>Kurulum ve servis</h2>
<p>Adana'daki merkezimizden Hatay'ın tüm ilçelerine kurulum yapıyor ve teknik servis veriyoruz.</p>`,
  },
  {
    slug: 'buz-baslik-mi-soguk-hava-basligi-mi',
    title: 'Buz başlık mı, soğuk hava başlığı mı? Salonunuz için doğru seçim',
    description: 'Buz başlıklı ve soğuk hava başlıklı lazer epilasyon cihazları arasındaki farklar ve hangi salona hangisinin uygun olduğu.',
    date: '2026-12-02',
    related: ['ilumax', 'iluma-pro', 'iluma-ice'],
    body: `
<p>Lazer epilasyon cihazı seçerken en çok sorulan sorulardan biri başlık tipidir. İki yaygın soğutma yaklaşımı vardır: temas soğutmalı buz başlık ve soğuk hava başlığı.</p>
<h2>Buz başlık</h2>
<p>Buz başlıkta başlığın cilde değen yüzeyi soğutulur. İLUMA-ICE'ta bu yüzey -25 dereceye kadar iner ve lazer atışı sırasında cildi korur. Hassas bölgelerde ve konfor odaklı uygulamalarda tercih edilir.</p>
<h2>Soğuk hava başlığı</h2>
<p>Soğuk hava başlığında soğutma su ve hava ile birlikte yapılır. İLUMA-PRO'da su ve hava soğutma birlikte -25 dereceye iner ve 5-6 seansta %90 dökülme sağlanır. Geniş bölgelerde hız arayan salonlar için idealdir.</p>
<h2>İkisi birden: çift başlık</h2>
<p>Müşteri profiliniz çeşitliyse seçim yapmak zorunda değilsiniz. İLUMAX, soğuk hava başlığı ve buz başlığı aynı cihazda sunar; bölgeye ve müşteriye göre başlık değiştirirsiniz.</p>
<h2>Kısaca</h2>
<ul><li>Yeni başlıyorsanız: İLUMA-ICE (buz başlık, 7-8 seansta %90)</li><li>Hız ve süreklilik istiyorsanız: İLUMA-PRO (soğuk hava, 5-6 seansta %90, yedek başlık)</li><li>Her müşteriye hizmet vermek istiyorsanız: İLUMAX (iki başlık, 5-6 seansta %90)</li></ul>`,
  },
  {
    slug: 'diode-lazer-mi-ipl-mi',
    title: 'Diode lazer mi, IPL mi? Epilasyon cihazı seçerken bilmeniz gerekenler',
    description: 'Diode lazer ve IPL epilasyon teknolojileri arasındaki temel farklar ve güzellik merkezleri için hangisinin daha mantıklı olduğu.',
    date: '2026-12-02',
    related: ['iluma-pro', 'ilumax'],
    body: `
<p>Epilasyon cihazı araştırırken karşınıza çıkan iki teknoloji diode lazer ve IPL'dir. İkisi de ışık enerjisiyle kıl kökünü hedefler, ama çalışma biçimleri farklıdır.</p>
<h2>Diode lazer</h2>
<p>Diode lazer tek ve belirli bir dalga boyunda ışık üretir. Enerji kıl köküne odaklandığı için sonuç daha öngörülebilirdir. Güçlü soğutmayla birlikte kullanıldığında uygulama konforludur.</p>
<h2>IPL</h2>
<p>IPL (yoğun atımlı ışık) geniş bir dalga boyu aralığında ışık verir. Cilt bakımı gibi farklı uygulamalarda da kullanılır; epilasyonda ise genellikle daha fazla seans gerektirir.</p>
<h2>Salonunuz için ne anlama gelir?</h2>
<p>Lazer epilasyonu ana hizmetiniz yapacaksanız diode lazer daha az seansta sonuç verir; bu da müşteri memnuniyeti ve tavsiye demektir. İLUMA cihazları diode lazer teknolojisiyle 5-8 seans arasında %90 dökülme sağlar.</p>`,
  },
];
