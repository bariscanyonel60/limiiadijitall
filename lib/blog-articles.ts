export type BlogArticleSection =
  | {
      type: "paragraph";
      text: string;
      link?: { href: string; label: string };
      suffix?: string;
    }
  | { type: "heading"; text: string }
  | { type: "subheading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "callout"; title: string; text: string }
  | { type: "internalLink"; label: string; slug: string; description: string };

export type BlogArticle = {
  slug: string;
  tag: string;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  publishedAt: string;
  keywords: string[];
  sections: BlogArticleSection[];
  featured?: boolean;
};

const droneArticle: BlogArticle = {
  slug: "canakkale-drone-cekimi-emlak-satis-hizi",
  tag: "Drone Çekimi",
  title:
    "Çanakkale Drone Çekimi: Emlak ve Gayrimenkul Satışını Hızlandıran Havadan Tanıtım Rehberi",
  excerpt:
    "Çanakkale'de villa, arsa ve konut projelerinde profesyonel drone çekimi; ilanlarınızın daha hızlı ilgi görmesini ve güven veren bir ilk izlenim bırakmasını sağlar. Google'da en çok aranan drone ve emlak tanıtım kelimeleri bu rehberde.",
  readTime: "9 dk okuma",
  date: "12 Haziran 2026",
  publishedAt: "2026-06-12",
  featured: false,
  keywords: [
    "Çanakkale drone çekimi",
    "emlak drone çekimi",
    "gayrimenkul drone çekimi",
    "villa drone çekimi",
    "arsa tanıtım drone",
    "havadan emlak görüntüleme",
    "emlak tanıtım filmi Çanakkale",
    "drone ile emlak satışı",
    "profesyonel drone çekimi",
    "4K drone video çekimi",
  ],
  sections: [
    {
      type: "paragraph",
      text: "Çanakkale'de emlak pazarında alıcıların ilk kararı çoğu zaman ekranda verilir. Sahibinden, Emlakjet, kurumsal web sitesi veya Instagram'da gördükleri ilk 5 saniye; mülkün değerini, konumunu ve güvenilirliğini anlamaları için yeterli olur. Yer seviyesinden çekilmiş birkaç fotoğraf çoğu zaman arsanın büyüklüğünü, villanın deniz manzarasını veya projenin çevresindeki ulaşım avantajını tam anlatamaz. İşte bu noktada Çanakkale drone çekimi, gayrimenkul tanıtımında en güçlü farklardan biri haline gelir.",
    },
    {
      type: "paragraph",
      text: "Limia Dijital olarak Çanakkale merkez ve çevre ilçelerde villa, arsa, tarla, konut projesi ve ticari gayrimenkul portföyleri için 4K havadan video ve fotoğraf prodüksiyonu üretiyoruz. Bu rehberde; Google'da en çok aranan drone ve emlak tanıtım kelimelerini, havadan çekimin satış sürecine etkisini ve profesyonel bir çekimde nelere dikkat edilmesi gerektiğini paylaşıyoruz.",
    },
    {
      type: "heading",
      text: "Google'da en çok aranan drone ve emlak tanıtım kelimeleri",
    },
    {
      type: "paragraph",
      text: "Çanakkale bölgesinde potansiyel müşteriler ve emlak danışmanları genellikle şu aramaları yapar. İçeriğinizi ve hizmet sayfanızı bu niyetlere göre yapılandırmak organik görünürlüğü artırır:",
    },
    {
      type: "list",
      items: [
        "Çanakkale drone çekimi / Çanakkale havadan çekim",
        "emlak drone çekimi / gayrimenkul drone çekimi",
        "villa drone çekimi / villa tanıtım filmi",
        "arsa drone çekimi / tarla havadan görüntüleme",
        "emlak tanıtım filmi / gayrimenkul tanıtım videosu",
        "drone çekimi fiyatları / profesyonel drone kiralama",
        "4K drone video çekimi",
        "Biga drone çekimi, Gelibolu drone çekimi, Ezine drone çekimi, Ayvacık drone çekimi, Bozcaada drone çekimi",
      ],
    },
    {
      type: "callout",
      title: "Satış odaklı arama niyeti",
      text: "“Drone çekimi fiyat” aramaları bilgi niyetlidir; “villa tanıtım filmi Çanakkale” veya “arsa drone çekimi” aramaları ise satın alma niyetine daha yakındır. Portföyünüzü tanıtırken her iki niyeti de karşılayan içerik (fiyat rehberi + örnek çekim + iletişim) dönüşümü yükseltir.",
    },
    {
      type: "heading",
      text: "Drone çekimi emlak satışını neden hızlandırır?",
    },
    {
      type: "paragraph",
      text: "Havadan görüntüleme, alıcının mülkü üç boyutlu olarak algılamasını sağlar: parsel sınırları, komşu yapılaşma, yola cephe, deniz veya doğa manzarası, site içi konum ve çevredeki sosyal altyapı tek karede değil, sinematik bir akışla anlatılır. Özellikle Çanakkale gibi kıyı şeridi, köy yerleşimleri ve geniş arazi parsellerinin olduğu bir bölgede bu bilgi satış hızını doğrudan etkiler.",
    },
    {
      type: "list",
      items: [
        "İlan sayfasında kalma süresi artar; video içeren ilanlar daha uzun incelenir.",
        "WhatsApp ve sosyal medyada paylaşım oranı yükselir; Reels ve kısa video formatına uygundur.",
        "Uzak şehirdeki yatırımcı, lokasyonu sahaya gitmeden değerlendirebilir.",
        "Emlak danışmanının profesyonel algısı güçlenir; portföy sunumu standartlaşır.",
        "Fiyat pazarlığında güven artar; mülkün gerçek ölçeği şeffaf şekilde gösterilir.",
      ],
    },
    {
      type: "heading",
      text: "Hangi gayrimenkul türlerinde drone çekimi kritik?",
    },
    {
      type: "paragraph",
      text: "Her mülk tipinde drone şart değildir; ancak aşağıdaki segmentlerde havadan tanıtım genelde yatırımın geri dönüşünü kısaltır:",
    },
    {
      type: "list",
      items: [
        "Villa ve müstakil konut: Bahçe, havuz, manzara ve mahalle dokusu birlikte gösterilir.",
        "Arsa ve tarla: Metrekare hissi, imar yolu, elektrik-su hattı ve topoğrafya netleşir.",
        "Konut projeleri ve site: Blok yerleşimi, sosyal alanlar ve inşaat ilerlemesi anlatılır.",
        "Ticari gayrimenkul ve otel: Otopark, cephe, ulaşım aksları ve çevre yoğunluğu vurgulanır.",
        "Turizm tesisleri: Bozcaada, Assos, Kilyos kıyıları gibi bölgelerde destinasyon hissi güçlenir.",
      ],
    },
    {
      type: "heading",
      text: "Çanakkale ve ilçelerde drone çekim planı",
    },
    {
      type: "paragraph",
      text: "Limia Dijital ekibi Çanakkale merkez başta olmak üzere Biga, Gelibolu, Ezine, Ayvacık, Bayramiç, Lapseki ve Eceabat hattında sahada çekim yapar. Bölgenin rüzgar, ışık ve mevsim koşulları çekim planını etkiler; bu yüzden golden hour (gün doğumu / gün batımı) ve hava durumu önceden planlanır. Kıyı şeridinde tuzlu nem ve rüzgar, iç kesimde geniş parsel çekimleri için uçuş yüksekliği ve hız ayrı ayrı optimize edilir.",
    },
    {
      type: "callout",
      title: "Yerel SEO ipucu",
      text: "İlan başlığı ve açıklamasında yalnızca “drone çekim” yazmak yetmez. “Çanakkale Ezine villa drone çekimi” veya “Gelibolu arsa havadan tanıtım” gibi ilçe + mülk tipi + hizmet kombinasyonları hem Google hem platform içi aramalarda görünürlüğü artırır.",
    },
    {
      type: "heading",
      text: "Profesyonel drone çekiminde nelere dikkat edilmeli?",
    },
    {
      type: "list",
      items: [
        "SHGM kayıtlı pilot ve yasal uçuş izinleri (özellikle şehir merkezi ve askeri bölgelere yakın alanlarda).",
        "4K veya üzeri çözünürlük, stabil gimbal ve doğru en‑bitir hızı.",
        "Kurgu: yalnızca ham uçuş değil; müzik, başlangıç‑orta‑final planı ve marka/logolu kapanış.",
        "Dikey (9:16) versiyon: Instagram Reels, TikTok ve WhatsApp durumu için ayrı export.",
        "Fotoğraf seti: ilan kapak görseli için yüksek çözünürlüklü havadan kareler.",
        "Renk düzenleme: gökyüzü, deniz ve yeşil alanlarda doğal tonlar; aşırı filtreden kaçınma.",
      ],
    },
    {
      type: "heading",
      text: "Limia Dijital drone prodüksiyon süreci",
    },
    {
      type: "paragraph",
      text: "Keşif ve konum analizi ile başlıyoruz: mülk tipi, hedef alıcı kitlesi (yerel yatırımcı, İstanbul’dan yazlık alıcı, kurumsal kiracı vb.) ve yayın kanalları (Sahibinden, sosyal medya, emlak ofisi ekranı) netleştirilir. Çekim günü havadan ve gerektiğinde yerden tamamlayıcı görüntüler alınır. Kurgu sonrası yatay tanıtım filmi, dikey sosyal medya kesiti ve fotoğraf paketi teslim edilir. İsteğe bağlı olarak sosyal medya paylaşım metinleri ve reklam kreatifleri de hazırlanır.",
    },
    {
      type: "heading",
      text: "Sık sorulan sorular",
    },
    {
      type: "paragraph",
      text: "Çanakkale drone çekimi fiyatları; çekim süresi, lokasyon, kurgu kapsamı ve teslim formatına göre değişir. Tek bir standart fiyat yerine portföy büyüklüğüne göre paket sunmak daha doğrudur. Çekim öncesi uçuş yapılabilirliği ve hava şartları kontrol edilir; yağışlı ve çok rüzgarlı günlerde güvenlik nedeniyle erteleme yapılabilir. Ham görüntü mü yoksa kurgulanmış film mi istediğinizi brief aşamasında belirtmeniz teslim süresini kısaltır.",
    },
    {
      type: "callout",
      title: "Sonuç",
      text: "Çanakkale'de gayrimenkul sunumunda drone artık lüks değil, rekabet zorunluluğu. Doğru planlanmış havadan tanıtım; mülkünüzün değerini anında iletir, ilan kalitesini yükseltir ve satış döngüsünü kısaltır. Limia Dijital ile portföyünüz için ücretsiz ön görüşme ve çekim planı talep edebilirsiniz.",
    },
  ],
};

const supportingArticles: BlogArticle[] = [
  {
    slug: "canakkale-sosyal-medya-yonetimi-yerel-markalar",
    tag: "Sosyal Medya",
    featured: true,
    title:
      "Çanakkale Sosyal Medya Ajansı: Yerel Markalar ve Emlak Ofisleri İçin Büyüme Rehberi",
    excerpt:
      "Çanakkale sosyal medya ajansı arayan emlak ofisleri, inşaat firmaları ve yerel işletmeler için Instagram Reels, içerik takvimi ve güven veren sosyal medya stratejileri bu rehberde.",
    readTime: "10 dk okuma",
    date: "15 Ocak 2026",
    publishedAt: "2026-01-15",
    keywords: [
      "Çanakkale sosyal medya ajansı",
      "Çanakkale sosyal medya",
      "Çanakkale sosyal medya yönetimi",
      "Çanakkale emlak sosyal medya",
      "yerel işletme sosyal medya",
      "Instagram Reels Çanakkale",
      "emlak ofisi sosyal medya",
      "sosyal medya ajansı Çanakkale",
      "içerik üretimi Çanakkale",
      "gayrimenkul Instagram",
    ],
    sections: [
      {
        type: "paragraph",
        text: "Çanakkale'de bir emlak ofisi, inşaat firması, restoran veya butik işletme olarak sosyal medyada görünür olmak artık isteğe bağlı değil. Müşteriler sizi Google'da aradıktan sonra Instagram profilinize bakıyor; son paylaşım tarihinize, görsel kalitenize ve yorumlara güven kararı veriyor. Boş veya düzensiz bir profil, sahada güçlü bir marka olsanız bile dijitalde güven kaybettirir. Doğru bir Çanakkale sosyal medya ajansı ile çalışmak bu güveni sistemli şekilde inşa eder.",
      },
      {
        type: "paragraph",
        text: "Limia Dijital, Çanakkale ve çevre ilçelerde faaliyet gösteren bir Çanakkale sosyal medya ajansı olarak sosyal medya yönetimi, içerik üretimi ve reklam kampanyalarını tek çatı altında yürütür. Bu rehberde; yerel markaların hangi platformlara odaklanması gerektiğini, emlak sektörüne özel sosyal medya taktiklerini ve sürdürülebilir bir büyüme planını adım adım anlatıyoruz.",
      },
      {
        type: "heading",
        text: "Google'da en çok aranan sosyal medya ajansı kelimeleri",
      },
      {
        type: "paragraph",
        text: "Çanakkale'de hizmet arayan işletmeler ve bireysel danışmanlar genellikle şu aramaları yapar. İçerik ve hizmet sayfanızı bu kelimelere göre yapılandırmak organik görünürlüğü artırır:",
      },
      {
        type: "list",
        items: [
          "Çanakkale sosyal medya ajansı / Çanakkale sosyal medya yönetimi",
          "sosyal medya ajansı Çanakkale / Çanakkale emlak sosyal medya",
          "Instagram Reels çekimi Çanakkale / kısa video içerik üretimi",
          "yerel işletme sosyal medya / küçük işletme dijital pazarlama",
          "gayrimenkul Instagram / villa tanıtımı sosyal medya",
          "içerik takvimi oluşturma / sosyal medya planlama",
          "Meta reklam yönetimi Çanakkale / Instagram sponsorlu reklam",
        ],
      },
      {
        type: "callout",
        title: "Yerel SEO ipucu",
        text: "Yalnızca “sosyal medya yönetimi” yazmak yerine “Çanakkale sosyal medya ajansı” veya “Biga emlak sosyal medya yönetimi” gibi ilçe + sektör kombinasyonları hem Google hem platform içi aramalarda daha net eşleşme sağlar.",
      },
      {
        type: "heading",
        text: "Çanakkale sosyal medya ajansı ile çalışmanın avantajları",
      },
      {
        type: "paragraph",
        text: "Profesyonel bir Çanakkale sosyal medya ajansı; içerik takvimi, görsel üretim, reklam optimizasyonu ve topluluk yönetimini tek ekipte birleştirir. Ajans dışında her görevi ayrı freelancer veya iç ekip parçasıyla yürütmek hem maliyeti hem koordinasyon süresini artırır. Limia Dijital bu bütüncül modeli Çanakkale pazar dinamiklerine göre uygular.",
      },
      {
        type: "heading",
        text: "Çanakkale'de sosyal medya neden kritik?",
      },
      {
        type: "paragraph",
        text: "Çanakkale pazarı iki farklı kitleye hizmet eder: yıl boyu yaşayan yerel halk ve yaz aylarında gelen turist-yatırımcı kitlesi. Bu ikili yapı, içerik stratejinizin mevsimsel dalgalanmalara hazır olmasını gerektirir. Kış aylarında inşaat projesi ve arsa yatırımı anlatırken, yazın villa, yazlık ve turizm odaklı içeriklere ağırlık vermeniz gerekir.",
      },
      {
        type: "list",
        items: [
          "Güven inşası: Düzenli paylaşım, profesyonel görünüm ve hızlı yanıt güven verir.",
          "Referans etkisi: Memnun müşteri hikâyeleri ve portföy sunumları yeni müşteri çeker.",
          "Maliyet verimliliği: Doğru hedefleme ile billboard ve basılı reklama göre ölçülebilir sonuç.",
          "Rekabet avantajı: Rakipleriniz aktifken sizin sessiz kalmanız portföy kaybettirir.",
          "Çok kanallı yolculuk: İlan platformu → Instagram → WhatsApp → satış zinciri sosyal medyada başlar.",
        ],
      },
      {
        type: "heading",
        text: "Hangi sektörler sosyal medyadan en çok kazanır?",
      },
      {
        type: "subheading",
        text: "Emlak ofisleri ve gayrimenkul danışmanları",
      },
      {
        type: "paragraph",
        text: "Çanakkale emlak sosyal medya stratejisinin merkezinde portföy sunumu vardır. Statik fotoğraf yerine Reels formatında gezinti videoları, drone ile çekilmiş giriş sahneleri ve danışmanın kısa sesli anlatımları ilan tıklama oranını yükseltir. Her paylaşımda konum etiketi, mahalle adı ve mülk tipi (villa, arsa, daire) açıkça belirtilmelidir.",
      },
      {
        type: "subheading",
        text: "İnşaat firmaları ve konut projeleri",
      },
      {
        type: "paragraph",
        text: "Şantiye ilerlemesi, örnek daire turu, malzeme kalitesi ve teslim takvimi gibi konular haftalık içerik serilerine dönüştürülebilir. Alıcı “proje gerçekten ilerliyor mu?” sorusunun cevabını Instagram hikâyelerinde görürse güven artar.",
      },
      {
        type: "subheading",
        text: "Restoran, kafe ve turizm işletmeleri",
      },
      {
        type: "paragraph",
        text: "Bozcaada, Assos, Gelibolu ve merkezdeki işletmeler için mevsimsel kampanyalar belirleyicidir. Menü lansmanı, mekan atmosferi, müşteri yorumları ve etkinlik duyuruları Reels ile hızlı yayılır. Konum etiketi ve Google Haritalar bağlantısı mutlaka profilde sabitlenmelidir.",
      },
      {
        type: "subheading",
        text: "Yerel hizmet markaları",
      },
      {
        type: "paragraph",
        text: "Kuaför, klinik, eğitim kurumu veya teknik servis gibi işletmeler için “önce-sonra”, müşteri yorumu ve ekip tanıtımı formatları dönüşümü artırır. Çanakkale'de ağızdan ağıza yayılım hâlâ güçlüdür; sosyal medya bu yayılımı dijitalde hızlandırır.",
      },
      {
        type: "heading",
        text: "Etkili bir sosyal medya planının 5 bileşeni",
      },
      {
        type: "list",
        items: [
          "Marka dili: Renk paleti, yazı tipi, hitap tarzı ve görsel çerçeve tüm paylaşımlarda tutarlı olmalı.",
          "İçerik takvimi: Haftalık en az 3–5 paylaşım; emlak ofisleri için portföy + eğitim + güven içeriği karışımı.",
          "Reels ve kısa video: Dikey video, 15–45 saniye, güçlü ilk 2 saniye kancası.",
          "Topluluk yönetimi: Yorum ve DM yanıt süresi 24 saat içinde; kaçırılan mesaj kaçırılan müşteridir.",
          "Ölçümleme: Erişim, profil ziyareti, bağlantı tıklaması ve WhatsApp dönüşümleri aylık raporlanmalı.",
        ],
      },
      {
        type: "callout",
        title: "Emlak için altın kural",
        text: "Her portföy paylaşımında tek bir net mesaj seçin: konum avantajı, fiyat/performans, yatırım potansiyeli veya yaşam tarzı. Aynı gönderide dört mesaj vermek hem algoritmayı hem izleyiciyi yorar.",
      },
      {
        type: "heading",
        text: "Instagram Reels stratejisi: Çanakkale'de ne işe yarar?",
      },
      {
        type: "paragraph",
        text: "Reels, yerel işletmeler için en yüksek organik erişim sağlayan formattır. Çanakkale'nin deniz manzarası, tarihi dokusu ve kırsal arazi görüntüleri doğal olarak dikkat çeker; ancak rastgele çekim yerine planlı senaryo gerekir.",
      },
      {
        type: "list",
        items: [
          "Portföy turu: Odaya giriş → manzara → detay → fiyat/iletişim çağrısı.",
          "Bilgi içeriği: “Çanakkale'de arsa alırken 3 soru”, “Villa yatırımında bölge seçimi”.",
          "Sahne arkası: Çekim günü, ekip, drone kalkışı — insani ve samimi ton.",
          "Müşteri hikâyesi: (İzinli) teslim anı veya memnuniyet videosu.",
          "Trend ses kullanımı: Marka ciddiyetini bozmadan, sektöre uygun trendler.",
        ],
      },
      {
        type: "heading",
        text: "İçerik takvimi örneği: Emlak ofisi için 1 hafta",
      },
      {
        type: "paragraph",
        text: "Aşağıdaki plan, Çanakkale emlak sosyal medya hesapları için uygulanabilir bir başlangıç şablonudur:",
      },
      {
        type: "list",
        items: [
          "Pazartesi — Yeni portföy Reels: Villa veya daire gezinti videosu, mahalle etiketi.",
          "Salı — Bilgi kartı: “Ev alırken dikkat edilmesi gerekenler” (kaydırmalı carousel).",
          "Çarşamba — Sahne arkası: Ofis veya saha çekimi gününden kısa klip.",
          "Perşembe — Portföy fotoğraf seti: Profesyonel çekilmiş 5–7 kare, açıklamada özet.",
          "Cuma — Müşteri yorumu veya başarı hikâyesi (metin + görsel).",
          "Cumartesi — Story serisi: Anket, soru kutusu veya “bu haftanın fırsatı”.",
          "Pazar — Bölge tanıtımı: Ezine, Biga, merkez veya kıyı hattından atmosfer videosu.",
        ],
      },
      {
        type: "heading",
        text: "Sık yapılan hatalar ve nasıl düzeltilir?",
      },
      {
        type: "list",
        items: [
          "Düzensiz paylaşım: Ayda bir patlama yerine haftalık sabit ritim kurun.",
          "Düşük görsel kalite: Telefon flaşı, bulanık kare ve karanlık iç mekân fotoğrafları güven kaybettirir.",
          "Sadece satış dili: Her gönderi “satılık” değil; %40 eğitim ve güven içeriği ekleyin.",
          "Yanıtsız mesajlar: DM ve yorumlara otomatik değil, gerçek ve hızlı yanıt verin.",
          "Hashtag spam: 30 rastgele etiket yerine 8–12 hedefli etiket (#canakkaleemlak, #canakkalesatilik vb.).",
          "Platform çeşitliliği eksikliği: Instagram öncelikli olsa da Google İşletme Profili ve WhatsApp durumu da güncel tutulmalı.",
        ],
      },
      {
        type: "heading",
        text: "Ücretli reklam ne zaman devreye girmeli?",
      },
      {
        type: "paragraph",
        text: "Organik içerik güven inşa eder; Meta (Instagram/Facebook) reklamları ise belirli portföy veya kampanyayı hızla doğru kitleye taşır. Çanakkale'de emlak reklamlarında yaş, ilgi alanı (gayrimenkul, yatırım) ve konum hedeflemesi birlikte kullanılmalıdır. Yaz sezonu öncesi villa ve yazlık ilanları, kış aylarında arsa ve proje lansmanları için bütçe ayrılması verimlidir.",
      },
      {
        type: "callout",
        title: "Bütçe önerisi",
        text: "Yerel bir emlak ofisi için aylık organik içerik + düşük bütçeli test reklamları (günlük 50–150 TL aralığı) ile hangi ilan türünün daha çok WhatsApp mesajı getirdiği ölçülebilir. Ölçemediğiniz reklam, tahmin üzerine harcanmış paradır.",
      },
      {
        type: "heading",
        text: "Limia Dijital: Çanakkale sosyal medya ajansı süreci",
      },
      {
        type: "paragraph",
        text: "Çanakkale sosyal medya ajansı hizmetimiz şu adımlarla ilerler: marka analizi ve rakip incelemesi, içerik stratejisi ve takvim oluşturma, profesyonel fotoğraf/video çekimi, paylaşım ve topluluk yönetimi, aylık performans raporu. Emlak ofisleri için drone çekimi ve portföy prodüksiyonunu sosyal medya planıyla birleştirerek tek çatı altında tutuyoruz; böylece görsel kalite ile paylaşım stratejisi birbirinden kopmuyor.",
      },
      {
        type: "list",
        items: [
          "Marka kimliği ve profil optimizasyonu (biyografi, öne çıkanlar, iletişim butonları).",
          "Haftalık içerik üretimi ve planlı yayın.",
          "Reels ve story yönetimi.",
          "Yorum ve DM takibi.",
          "İsteğe bağlı Meta reklam kampanyası kurulumu ve optimizasyonu.",
          "Aylık rapor: erişim, etkileşim, profil ziyareti, dönüşüm.",
        ],
      },
      {
        type: "heading",
        text: "Sık sorulan sorular",
      },
      {
        type: "paragraph",
        text: "Çanakkale sosyal medya ajansı fiyatları; paylaşım sıklığı, çekim ihtiyacı, reklam bütçesi ve hesap sayısına göre değişir. Paket halinde sunmak hem sizin hem ajansın süreci netleştirir. İlk ay genellikle strateji ve profil düzenlemesi ağırlıklı geçer; ikinci aydan itibaren içerik ritmi oturur. Emlak sektöründe drone ve profesyonel fotoğraf çekimi sosyal medya paketine dahil edildiğinde ilan kalitesi ve etkileşim birlikte yükselir.",
      },
      {
        type: "callout",
        title: "Sonuç",
        text: "Çanakkale'de yerel marka büyümesinin en hızlı yolu, güven veren ve düzenli bir sosyal medya varlığıdır. Emlak ofisleri için portföy odaklı Reels, inşaat firmaları için şantiye şeffaflığı, turizm işletmeleri için mevsimsel kampanyalar — hepsi doğru bir Çanakkale sosyal medya ajansı ile yönetildiğinde sonuç verir. Limia Dijital ile ücretsiz ön analiz ve içerik planı için iletişime geçebilirsiniz.",
      },
    ],
  },
  {
    slug: "canakkale-dijital-pazarlama-ajansi-secimi",
    tag: "Dijital Strateji",
    title:
      "Çanakkale Dijital Pazarlama Ajansı Seçimi: 2026 Rehberi ve Kontrol Listesi",
    excerpt:
      "Çanakkale dijital pazarlama ajansı ararken portföy, raporlama, yerel pazar deneyimi ve prodüksiyon yeteneğini nasıl değerlendirirsiniz? Google Ads, sosyal medya ve dönüşüm odaklı ajans seçimi rehberi.",
    readTime: "9 dk okuma",
    date: "10 Şubat 2026",
    publishedAt: "2026-02-10",
    keywords: [
      "Çanakkale dijital pazarlama ajansı",
      "dijital pazarlama ajansı seçimi",
      "Google Ads Çanakkale",
      "sosyal medya ajansı Çanakkale",
      "yerel işletme dijital pazarlama",
      "dijital reklam yönetimi",
    ],
    sections: [
      {
        type: "paragraph",
        text: "Çanakkale'de işletmenizi büyütmek için dijital pazarlama ajansı ararken onlarca farklı teklif ve paketle karşılaşırsınız. Kimi ajans yalnızca reklam yönetimi sunar, kimi yalnızca sosyal medya paylaşımı yapar, kimisi ise prodüksiyon ve web tasarımını ayrı firmalara yönlendirir. Doğru ajans seçimi; bütçenizi korur, ölçülebilir sonuç üretir ve markanızın görsel kalitesini yükseltir.",
      },
      {
        type: "paragraph",
        text: "Bu rehberde Çanakkale dijital pazarlama ajansı seçerken sormanız gereken soruları, kırmızı bayrakları ve Limia Dijital'in bölgesel pazarlara yaklaşımını paylaşıyoruz.",
      },
      {
        type: "heading",
        text: "Google'da en çok aranan ajans kelimeleri",
      },
      {
        type: "list",
        items: [
          "Çanakkale dijital pazarlama ajansı",
          "Çanakkale sosyal medya ajansı",
          "Google reklam ajansı Çanakkale",
          "dijital pazarlama fiyatları",
          "yerel işletme reklam yönetimi",
          "emlak dijital pazarlama Çanakkale",
        ],
      },
      {
        type: "heading",
        text: "Ajans seçerken önce hedefinizi netleştirin",
      },
      {
        type: "paragraph",
        text: "Ajans aramadan önce tek bir soruya cevap verin: Ne satın alıyorsunuz? Marka bilinirliği mi, WhatsApp mesajı mı, randevu mu, emlak ilanı görüntülenmesi mi? Hedef net değilse ajans da net strateji sunamaz.",
      },
      {
        type: "list",
        items: [
          "Bilinirlik: Sosyal medya, video, yerel SEO.",
          "Talep (lead): Google Ads, Meta reklamları, landing page.",
          "Güven: Referans, portföy, profesyonel prodüksiyon.",
          "Satış hızlandırma: Emlak/gayrimenkul için drone + ilan + reklam üçlüsü.",
        ],
      },
      {
        type: "heading",
        text: "7 maddelik ajans değerlendirme kontrol listesi",
      },
      {
        type: "list",
        items: [
          "Yerel portföy: Çanakkale veya benzer bölgesel pazarlarda çalışma örneği var mı?",
          "Prodüksiyon yeteneği: Reklam kreatifi için sahada çekim yapabiliyor mu?",
          "Şeffaf raporlama: Harcama, tıklama, mesaj ve dönüşüm ayrı ayrı raporlanıyor mu?",
          "Strateji + uygulama: Yalnızca paylaşım mı, yoksa plan + test + optimizasyon mu?",
          "Sektör deneyimi: Emlak, inşaat, turizm gibi alanlarda örnek var mı?",
          "İletişim hızı: Hesap yöneticisine ulaşma süresi ve Türkçe brief alma kolaylığı.",
          "Sözleşme esnekliği: Uzun kilitli sözleşme mi, aylık ölçülebilir paket mi?",
        ],
      },
      {
        type: "callout",
        title: "Kırmızı bayrak",
        text: "“Garantili 1. sıra” vaadi, raporsuz aylık paket ve kreatif üretmeden yüksek reklam bütçesi isteyen ajanslardan kaçının. Dijital pazarlama test ve optimizasyon işidir; garanti değil.",
      },
      {
        type: "heading",
        text: "Çanakkale pazarında ajansın yerel avantajı",
      },
      {
        type: "paragraph",
        text: "Çanakkale'de yaz-kış farklı kitle, ilçe bazlı talep (Biga, Gelibolu, Ezine, Ayvacık) ve turizm dalgalanması vardır. Yerel deneyimli ajans; hangi ayda villa ilanı, hangi ayda arsa yatırımı öne çıkaracağını bilir. Uzak bir ajans genel şablon kullanır, yerel ajans mevsim ve bölge dilini kullanır.",
      },
      {
        type: "heading",
        text: "Hizmet kapsamları: Ne almalısınız?",
      },
      {
        type: "subheading",
        text: "Sosyal medya yönetimi",
      },
      {
        type: "paragraph",
        text: "Paylaşım takvimi, Reels üretimi, topluluk yönetimi ve sponsorlu içerik. Emlak ofisleri için portföy odaklı içerik ağırlığı kritiktir.",
      },
      {
        type: "subheading",
        text: "Google Ads ve Meta reklamları",
      },
      {
        type: "paragraph",
        text: "Arama ve görüntülü reklamlar; doğru anahtar kelime, negatif kelime ve dönüşüm izleme gerektirir. Reklam metni ile landing page uyumu olmadan bütçe boşa gider.",
      },
      {
        type: "subheading",
        text: "Prodüksiyon ve kreatif",
      },
      {
        type: "paragraph",
        text: "Drone, fotoğraf ve tanıtım filmi; reklam performansını doğrudan etkiler. Ajans kreatifi dışarıdan alıyorsa maliyet ve süre uzar.",
      },
      {
        type: "internalLink",
        label: "Çanakkale Sosyal Medya Ajansı Rehberi",
        slug: "canakkale-sosyal-medya-yonetimi-yerel-markalar",
        description:
          "Yerel markalar için içerik takvimi, Reels stratejisi ve emlak odaklı sosyal medya planı.",
      },
      {
        type: "heading",
        text: "Bütçe ve beklenti yönetimi",
      },
      {
        type: "paragraph",
        text: "Ajans ücreti ile reklam harcaması ayrı kalemlerdir. Aylık 5.000 TL reklam bütçesi olan bir emlak ofisi ile 500 TL bütçeli bir kafe aynı stratejiyi kullanamaz. İlk ay test, ikinci ay optimizasyon, üçüncü ay ölçekleme mantığıyla ilerlemek gerçekçidir.",
      },
      {
        type: "heading",
        text: "Limia Dijital ile çalışmak ne anlama gelir?",
      },
      {
        type: "paragraph",
        text: "Limia Dijital; strateji, prodüksiyon ve reklam yönetimini tek ekipte birleştirir. Çanakkale ve çevre ilçelerde sahada çekim yapar, sosyal medya ve Google/Meta kampanyalarını aynı marka diliyle yürütür. Özellikle gayrimenkul ve yerel hizmet markaları için portföy tanıtımı + dijital reklam entegrasyonu sunarız.",
      },
      {
        type: "callout",
        title: "Sonuç",
        text: "Doğru Çanakkale dijital pazarlama ajansı; size rapor sunan, yerel pazarı anlayan ve kreatif üretebilen ajanstır. Seçim yaparken portföy, şeffaflık ve hedef odaklılığı önceliklendirin.",
      },
    ],
  },
  {
    slug: "canakkale-profesyonel-fotograf-video-cekimi",
    tag: "Prodüksiyon",
    title:
      "Çanakkale Profesyonel Fotoğrafçı ve Video Çekimi: Prodüksiyon Rehberi",
    excerpt:
      "Çanakkale profesyonel fotoğrafçı ve video çekimi hizmetlerinde villa, kurumsal tanıtım, ürün ve gayrimenkul prodüksiyonu için çekim planı, ekipman ve teslim formatları.",
    readTime: "9 dk okuma",
    date: "5 Mart 2026",
    publishedAt: "2026-03-05",
    keywords: [
      "Çanakkale profesyonel fotoğrafçı",
      "Çanakkale video çekimi",
      "villa çekimi Çanakkale",
      "gayrimenkul tanıtım filmi",
      "kurumsal tanıtım videosu",
      "ürün fotoğrafçılığı",
      "4K video çekimi",
    ],
    sections: [
      {
        type: "paragraph",
        text: "Çanakkale'de villa, otel, restoran, emlak ofisi veya inşaat projesi için profesyonel fotoğraf ve video çekimi; markanızın dijitaldeki ilk izlenimini belirler. Telefonla çekilmiş düşük ışıklı görseller, yüksek bütçeli bir kampanyanın önünü keser. Profesyonel prodüksiyon ise ilan, web sitesi ve sosyal medyada aynı kalite standardını korur.",
      },
      {
        type: "heading",
        text: "En çok aranan prodüksiyon kelimeleri",
      },
      {
        type: "list",
        items: [
          "Çanakkale profesyonel fotoğrafçı",
          "Çanakkale video çekimi / tanıtım filmi çekimi",
          "villa fotoğraf çekimi / villa tanıtım videosu",
          "gayrimenkul tanıtım filmi",
          "kurumsal tanıtım videosu Çanakkale",
          "ürün fotoğrafçılığı / katalog çekimi",
          "4K video prodüksiyon",
        ],
      },
      {
        type: "heading",
        text: "Profesyonel çekim ile amatör çekim farkı",
      },
      {
        type: "list",
        items: [
          "Işık kontrolü: İç mekân pencereleri, tungsten ve doğal ışık dengesi.",
          "Kompozisyon: Geniş açı distorsiyonu, dikey çizgiler ve kadraj disiplini.",
          "Renk düzenleme: Doğal tonlar; aşırı filtre ve yapay HDR'den kaçınma.",
          "Hikâye akışı: Video'da giriş, gelişme ve kapanış planı.",
          "Çoklu format: Yatay web, dikey Reels, kare Instagram için ayrı export.",
          "Teslim disiplini: Ham dosya değil, kullanıma hazır optimize set.",
        ],
      },
      {
        type: "heading",
        text: "Çekim türlerine göre planlama",
      },
      {
        type: "subheading",
        text: "Gayrimenkul ve villa çekimi",
      },
      {
        type: "paragraph",
        text: "Staging (mekân hazırlığı), geniş açı lens, HDR fotoğraf ve gimbal ile yürüyüş videosu standart pakettir. Gün doğumu veya gün batımı dış cephe için idealdir. Drone ile desteklendiğinde konum avantajı tamamlanır.",
      },
      {
        type: "internalLink",
        label: "Çanakkale Drone Çekimi ve Emlak Satış Rehberi",
        slug: "canakkale-drone-cekimi-emlak-satis-hizi",
        description:
          "Havadan tanıtımın emlak satış hızına etkisi, çekim planı ve bölgesel SEO kelimeleri.",
      },
      {
        type: "subheading",
        text: "Kurumsal tanıtım filmi",
      },
      {
        type: "paragraph",
        text: "Marka hikâyesi, ekip, üretim süreci ve müşteri güveni anlatılır. Senaryo, seslendirme ve müzik lisansı önceden planlanmalıdır. 60–90 saniyelik ana film + 15 saniyelik reklam kesitleri birlikte teslim edilmelidir.",
      },
      {
        type: "subheading",
        text: "Ürün ve katalog çekimi",
      },
      {
        type: "paragraph",
        text: "Tek ürün, seri veya lifestyle çekimi; e-ticaret ve katalog için beyaz fon veya mekân içi kullanım sahneleri. Renk doğruluğu (ürün rengi) kritik olduğundan kalibrasyonlu ekran ve tutarlı ışık şarttır.",
      },
      {
        type: "heading",
        text: "Çekim öncesi hazırlık listesi",
      },
      {
        type: "list",
        items: [
          "Mekân temizliği ve düzen (kablolar, kişisel eşyalar, dağınıklık).",
          "Çekim listesi: Hangi oda, hangi açı, hangi detay.",
          "Hava ve ışık planı (dış çekim için).",
          "Yetki ve izinler (site, özel mülk, ticari alan).",
          "Marka öğeleri: Logo, renk, onaylı metin ve fiyat bilgisi.",
          "Teslim formatı: Web, baskı, sosyal medya boyutları netleştirilmeli.",
        ],
      },
      {
        type: "callout",
        title: "Prodüksiyon ipucu",
        text: "Tek çekim gününde fotoğraf + yatay video + dikey Reels çekmek toplam maliyeti düşürür. Ayrı günlerde yapılan çekimler hem zaman hem bütçe kaybettirir.",
      },
      {
        type: "heading",
        text: "Çanakkale'de lokasyon ve mevsim",
      },
      {
        type: "paragraph",
        text: "Kıyı şeridi, tarihi merkez ve kırsal villa çekimleri farklı ışık ve rüzgar koşulları gerektirir. Yaz aylarında turistik kalabalık kompozisyonu etkiler; sabah erken saat planlaması önerilir. İç mekân çekimlerinde klima ve pencere ışığı dengesi önceden test edilmelidir.",
      },
      {
        type: "heading",
        text: "Limia Dijital prodüksiyon süreci",
      },
      {
        type: "paragraph",
        text: "Brief ve keşif ile başlıyoruz; çekim günü fotoğraf ve video paralel alınır, kurgu sonrası web, ilan ve sosyal medya formatlarında teslim edilir. Gayrimenkul projelerinde drone, yer ve iç mekân çekimi tek pakette sunulabilir.",
      },
      {
        type: "paragraph",
        text: "Çanakkale'de uyguladığımız prodüksiyon standardı; ışık, kadraj ve kurgu disiplinini sahada bir arada tutar — bu çizgi, prodüksiyon ortağımız ",
        link: {
          href: "https://bariscanyonel.com",
          label: "Barış Can Yönel",
        },
        suffix:
          " portföyündeki villa, kurumsal ve gayrimenkul işleriyle de aynı profesyonel anlatım dilini paylaşır.",
      },
      {
        type: "callout",
        title: "Sonuç",
        text: "Profesyonel fotoğraf ve video; markanızın güven algısını yükseltir, ilan ve kampanya performansını destekler. Çanakkale'de prodüksiyon planı oluşturmak için Limia Dijital ile iletişime geçebilirsiniz.",
      },
    ],
  },
  {
    slug: "canakkale-gayrimenkul-pazarlama-drone",
    tag: "Gayrimenkul",
    title:
      "Çanakkale Gayrimenkul Pazarlama: Drone, İlan ve Dijital Satış Stratejisi",
    excerpt:
      "Çanakkale gayrimenkul pazarlama rehberi: arsa, villa ve konut projelerinde drone çekimi, ilan optimizasyonu, sosyal medya ve hızlı satış odaklı dijital stratejiler.",
    readTime: "10 dk okuma",
    date: "20 Nisan 2026",
    publishedAt: "2026-04-20",
    keywords: [
      "Çanakkale gayrimenkul pazarlama",
      "Çanakkale drone çekimi",
      "emlak ilan optimizasyonu",
      "gayrimenkul tanıtım filmi",
      "villa pazarlama Çanakkale",
      "arsa tanıtımı",
      "emlak sosyal medya",
    ],
    sections: [
      {
        type: "paragraph",
        text: "Çanakkale gayrimenkul pazarında rekabet her geçen yıl dijitalleşiyor. Alıcılar önce ekranda karar veriyor; arsa büyüklüğünü, villanın manzarasını ve projenin konumunu anlamak için havadan görüntü ve profesyonel ilan içeriği arıyor. Geleneksel “birkaç fotoğraf + kısa açıklama” modeli, özellikle yatırımcı ve şehir dışı alıcı kitlesinde yetersiz kalıyor.",
      },
      {
        type: "paragraph",
        text: "Bu rehberde gayrimenkul pazarlamasının dijital bileşenlerini; drone çekimi, ilan metni, sosyal medya ve satış hızına etkisini Çanakkale özelinde ele alıyoruz.",
      },
      {
        type: "heading",
        text: "Gayrimenkul pazarlamasında en çok aranan kelimeler",
      },
      {
        type: "list",
        items: [
          "Çanakkale gayrimenkul pazarlama",
          "Çanakkale emlak ilan fotoğrafı / emlak drone çekimi",
          "villa tanıtım filmi / arsa havadan görüntüleme",
          "gayrimenkul tanıtım videosu",
          "emlak sosyal medya yönetimi",
          "konut projesi tanıtımı",
          "hızlı emlak satışı ipuçları",
        ],
      },
      {
        type: "heading",
        text: "Gayrimenkul pazarlama hunisi: 4 aşama",
      },
      {
        type: "list",
        items: [
          "Dikkat: Profesyonel kapak görseli, drone giriş sahnesi, güçlü başlık.",
          "İlgi: Video tur, mahalle ve ulaşım bilgisi, parsel sınırları.",
          "Güven: Ofis markası, danışman yüzü, şeffaf ölçü ve konum bilgisi.",
          "Aksiyon: WhatsApp, arama veya form; tek tık iletişim.",
        ],
      },
      {
        type: "heading",
        text: "Mülk tipine göre pazarlama önceliği",
      },
      {
        type: "subheading",
        text: "Arsa ve tarla",
      },
      {
        type: "paragraph",
        text: "Drone olmadan parsel algısı zayıf kalır. Yola cephe, topoğrafya, komşu yapılaşma ve imar yolu havadan gösterilmelidir. İlan açıklamasında metrekare tek başına yetmez; yatırım hikâyesi anlatılmalıdır.",
      },
      {
        type: "subheading",
        text: "Villa ve müstakil konut",
      },
      {
        type: "paragraph",
        text: "İç mekân gezinti videosu, bahçe, havuz ve manzara birlikte sunulmalıdır. Golden hour dış çekim ve iç mekân HDR fotoğraf seti standart paket olmalıdır.",
      },
      {
        type: "subheading",
        text: "Konut projeleri",
      },
      {
        type: "paragraph",
        text: "Şantiye ilerlemesi, örnek daire, sosyal alanlar ve teslim takvimi düzenli içerik serisine dönüştürülmelidir. Yatırımcı güveni şeffaflıkla artar.",
      },
      {
        type: "internalLink",
        label: "Çanakkale Drone Çekimi: Emlak Satışını Hızlandıran Rehber",
        slug: "canakkale-drone-cekimi-emlak-satis-hizi",
        description:
          "Havadan çekimin satış sürecine etkisi, SHGM uyumu ve ilçe bazlı çekim planı.",
      },
      {
        type: "heading",
        text: "İlan optimizasyonu kontrol listesi",
      },
      {
        type: "list",
        items: [
          "Başlık: İlçe + mülk tipi + ayırt edici özellik (ör. “Ezine deniz manzaralı villa”).",
          "İlk fotoğraf: En güçlü açı; drone veya geniş salon görüntüsü.",
          "Video: En az 30 saniyelik gezinti veya drone giriş.",
          "Açıklama: Konum, ulaşım, imar, aidat/komisyon şeffaflığı.",
          "Etiketler: Platform içi arama için mahalle ve mülk tipi.",
          "Güncellik: Satılan ilan kaldırılmalı; aktif portföy düzenli yenilenmeli.",
        ],
      },
      {
        type: "callout",
        title: "Satış hızı",
        text: "Aynı mahallede iki benzer villa düşünün: profesyonel video + drone içeren ilan, statik 5 fotoğraflı ilana göre daha fazla mesaj ve gösterim alır. Görsel kalite doğrudan talep üretir.",
      },
      {
        type: "heading",
        text: "Sosyal medya ve reklam entegrasyonu",
      },
      {
        type: "paragraph",
        text: "İlan platformu tek kanal değildir. Instagram Reels, WhatsApp durumu ve sponsorlu Meta reklamları portföyü hedef kitleye taşır. Çanakkale emlak sosyal medya stratejisinde portföy videosu, bölge tanıtımı ve güven içeriği dengelenmelidir.",
      },
      {
        type: "internalLink",
        label: "Çanakkale Sosyal Medya Ajansı Rehberi",
        slug: "canakkale-sosyal-medya-yonetimi-yerel-markalar",
        description: "Emlak ofisleri için haftalık içerik takvimi ve Reels stratejisi.",
      },
      {
        type: "heading",
        text: "Çanakkale ve ilçelerde bölgesel mesaj",
      },
      {
        type: "paragraph",
        text: "Merkez, Biga, Gelibolu, Ezine ve Ayvacık hatlarında alıcı profili farklıdır. Yatırımcı arsa ararken yaşam tarzı odaklı villa alıcısından farklı dil kullanır. Her ilçe için ayrı örnek içerik ve anahtar kelime seti hazırlamak dönüşümü artırır.",
      },
      {
        type: "heading",
        text: "Limia Dijital gayrimenkul pazarlama paketi",
      },
      {
        type: "list",
        items: [
          "Drone + yer + iç mekân prodüksiyonu.",
          "İlan metni ve başlık optimizasyonu.",
          "Sosyal medya paylaşım formatları (Reels, story, carousel).",
          "İsteğe bağlı sponsorlu reklam kurulumu.",
          "Emlak ofisi marka dili ve portföy şablonları.",
        ],
      },
      {
        type: "callout",
        title: "Sonuç",
        text: "Çanakkale gayrimenkul pazarlamasında drone ve profesyonel prodüksiyon artık tamamlayıcı değil, temel beklenti haline geldi. Portföyünüzü dijitalde güçlendirmek için Limia Dijital ile ücretsiz ön görüşme planlayabilirsiniz.",
      },
    ],
  },
];

export const blogArticles: BlogArticle[] = [droneArticle, ...supportingArticles];

export function getAllBlogArticles() {
  return blogArticles;
}

export function getFeaturedBlogArticle() {
  return blogArticles.find((article) => article.featured) ?? blogArticles[0];
}

export function getBlogArticleBySlug(slug: string) {
  return blogArticles.find((article) => article.slug === slug);
}

export function getBlogArticleSlugs() {
  return blogArticles.map((article) => article.slug);
}
