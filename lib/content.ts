import type { SiteData } from "./types";

export const defaultSiteData: SiteData = {
  settings: {
    phone: "+90 542 640 06 03",
    whatsappUrl: "https://wa.me/905426400603",
    email: "destek@limiadijital.com",
    instagramUrl: "https://www.instagram.com/limiadijital?igsh=eXhqcWJ5cnJhaTFy",
    location: "Türkiye / Çanakkale",
    mediaLabel: "BARIŞ CAN YÖNEL",
    mediaUrl: "https://bariscanyonel.com",
  },
  hero: {
    eyebrow: "Çanakkale Dijital Pazarlama Ajansı",
    title: "Dijitalde Görünür Olun,",
    highlight: "Değerinizi Yansıtın.",
    description:
      "Limia Dijital; Çanakkale Sosyal Medya Yönetimi, Çanakkale Gayrimenkul Pazarlama, video prodüksiyon ve yaratıcı içeriklerle markanızın her temas noktasında güçlü bir algı inşa eder.",
    primaryButtonLabel: "Hizmetlerimiz",
    primaryButtonHref: "#hizmetlerimiz",
    secondaryButtonLabel: "Projeleri İncele",
    secondaryButtonHref: "#projeler",
    imageUrl:
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=2400&q=85",
    imagePublicId: null,
    imageAlt: "Profesyonel prodüksiyon kamerası ve set ışıkları",
  },
  aboutItems: [
    {
      id: 1,
      sortOrder: 1,
      body: "Limia Dijital, Çanakkale'de yeni nesil tanıtım, reklam ve dijital pazarlama anlayışıyla markaların dijital dünyada daha güçlü görünmesini sağlayan yaratıcı bir dijital ajanstır.",
      isActive: true,
    },
    {
      id: 2,
      sortOrder: 2,
      body: "Dönemsel akımları, popüler içerik formatlarını, sosyal medya trendlerini ve dijital pazarlama dinamiklerini yakından takip ederek; her marka için özgün, modern ve sonuç odaklı çözümler üretiriz. Sosyal medya yönetimi, profesyonel çekim, video prodüksiyon, web tasarımı, marka kimliği ve dijital reklam çalışmalarında markanızın ihtiyacına en uygun hizmet anlayışıyla hareket ederiz.",
      isActive: true,
    },
    {
      id: 3,
      sortOrder: 3,
      body: "Limia Dijital olarak önce müşterimizi dinler, ihtiyacını doğru analiz eder ve hedef kitlesine en uygun dijital iletişim dilini oluştururuz. Her işletmenin farklı bir hikayesi ve farklı bir hedefi olduğuna inanır; bu nedenle her projeye özel, esnek ve etkili çözümler geliştiririz.",
      isActive: true,
    },
    {
      id: 4,
      sortOrder: 4,
      body: "Çanakkale merkezli çalışma anlayışımızla, yerel işletmelerden büyümeyi hedefleyen markalara kadar her ihtiyaca uygun dijital çözümler sunarız. Hızlı, yaratıcı ve çözüm odaklı yaklaşımımızla markanızın dijitalde görünür, güvenilir ve akılda kalıcı olmasına destek oluruz.",
      isActive: true,
    },
  ],
  stats: [
    { id: 1, sortOrder: 1, value: "200+", label: "Mutlu Marka", iconKey: "users", isActive: true },
    { id: 2, sortOrder: 2, value: "500+", label: "Video Projesi", iconKey: "play", isActive: true },
    { id: 3, sortOrder: 3, value: "1000+", label: "Çekim Projesi", iconKey: "camera", isActive: true },
    { id: 4, sortOrder: 4, value: "5+", label: "Yıllık Tecrübe", iconKey: "smile", isActive: true },
  ],
  services: [
    {
      id: 1,
      sortOrder: 1,
      title: "Sosyal Medya Yönetimi",
      shortDescription:
        "Markanıza özel içerik planı, Reels fikirleri ve profesyonel sosyal medya yönetimiyle dijital görünürlüğünüzü güçlendiriyoruz.",
      details: [
        "Markanızın dijital dünyada daha görünür, güvenilir ve profesyonel bir duruşa sahip olması için sosyal medya hesaplarınızı stratejik bir bakış açısıyla yönetiyoruz.",
        "İçerik planlama, kreatif tasarım, Reels fikirleri, paylaşım takvimi ve marka diline uygun içerik üretimiyle hedef kitlenizle güçlü bir iletişim kurmanızı sağlıyoruz.",
      ],
      imageUrl:
        "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1200&q=80",
      imagePublicId: null,
      iconKey: "megaphone",
      isActive: true,
    },
    {
      id: 2,
      sortOrder: 2,
      title: "Tanıtım Film Çekimleri ve Kurgusu",
      shortDescription:
        "Drone çekimi, gayrimenkul tanıtımı, ürün ve mekan çekimleriyle markanızı profesyonel videolarla öne çıkarıyoruz.",
      details: [
        "Markanızı, işletmenizi, ürünlerinizi veya projelerinizi profesyonel çekim ve etkileyici kurgu diliyle dijital platformlara hazır hale getiriyoruz.",
        "Özellikle gayrimenkul sektöründe öncü üretim anlayışımızla villa, arsa, konut, ticari alan ve proje tanıtımlarınızı güçlü görsel hikayelerle sunuyoruz.",
        "Drone çekimi, gayrimenkul çekimi, ürün çekimi, mekan çekimi, işletme tanıtım filmi, sosyal medya videosu, Reels içerikleri ve kurgu-montaj süreçlerinde markanızın değerini en doğru şekilde yansıtıyoruz.",
      ],
      imageUrl:
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80",
      imagePublicId: null,
      iconKey: "clapperboard",
      isActive: true,
    },
    {
      id: 3,
      sortOrder: 3,
      title: "Kurumsal Marka Kimliği Oluşturma",
      shortDescription:
        "Firmanızın sosyal medya, çekim, tasarım, baskı, web sitesi ve dijital tüm ihtiyaçlarını kurumsal bir bütünlükle oluşturuyoruz.",
      details: [
        "Firmanızın A'dan Z'ye kurumsal marka kimliğini oluşturuyoruz. Sektörünüze, hedef kitlenize ve marka duruşunuza uygun şekilde sosyal medya yönetimi, tanıtım film çekimleri, portföy çekimleri, ürün çekimleri, afiş, branda, kartvizit tasarımı, baskı süreci desteği, web sitesi tasarımı ve tüm dijital çözümleri tek çatı altında sunuyoruz.",
        "Amacımız yalnızca güzel görünen tasarımlar üretmek değil; markanızın güven veren, profesyonel ve akılda kalıcı bir kimliğe sahip olmasını sağlamaktır.",
      ],
      imageUrl:
        "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=80",
      imagePublicId: null,
      iconKey: "palette",
      isActive: true,
    },
    {
      id: 4,
      sortOrder: 4,
      title: "Bireysel Marka Oluşturma",
      shortDescription:
        "Kişisel markanızı sosyal medya, profesyonel çekim, tasarım ve web çözümleriyle dijitalde güçlü şekilde konumlandırıyoruz.",
      details: [
        "Kişisel markanızı dijital dünyada profesyonel, güvenilir ve etkileyici bir şekilde konumlandırıyoruz. Gayrimenkul danışmanları, girişimciler, uzmanlar, yöneticiler ve kendi alanında görünür olmak isteyen kişiler için A'dan Z'ye bireysel marka kimliği oluşturuyoruz.",
        "Sosyal medya yönetimi, kişisel tanıtım filmi, portföy çekimi, profesyonel fotoğraf ve video içerikleri, kartvizit, afiş, katalog, web sitesi tasarımı ve dijital iletişim çözümleriyle bireysel markanızı güçlü bir yapıya kavuşturuyoruz.",
      ],
      imageUrl:
        "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80",
      imagePublicId: null,
      iconKey: "user",
      isActive: true,
    },
    {
      id: 5,
      sortOrder: 5,
      title: "Web Sitesi Tasarımı",
      shortDescription:
        "Modern, mobil uyumlu ve SEO odaklı web sitesi tasarımlarıyla markanızın dijital vitrinini profesyonel hale getiriyoruz.",
      details: [
        "Markanızın dijital vitrini olan web sitenizi modern, hızlı, mobil uyumlu ve kullanıcı odaklı bir yapıyla tasarlıyoruz.",
        "Kurumsal web sitesi, gayrimenkul web sitesi, portföy sitesi, hizmet tanıtım sitesi ve kişisel marka web siteleriyle dijitalde profesyonel bir ilk izlenim oluşturmanızı sağlıyoruz.",
        "Web tasarımlarımızda estetik görünümün yanında kullanıcı deneyimi, marka dili, SEO uyumlu içerik ve dönüşüm odaklı sayfa yapısına önem veriyoruz.",
      ],
      imageUrl:
        "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1200&q=80",
      imagePublicId: null,
      iconKey: "globe",
      isActive: true,
    },
    {
      id: 6,
      sortOrder: 6,
      title: "Tanıtım Katalogları",
      shortDescription:
        "Portföyünüze, ürünlerinize veya hizmetlerinize özel dijital ve baskıya uygun profesyonel tanıtım katalogları hazırlıyoruz.",
      details: [
        "Portföyünüze, ürünlerinize veya hizmetlerinize özel profesyonel tanıtım katalogları hazırlıyoruz.",
        "Gayrimenkul portföy katalogları, ürün katalogları, hizmet tanıtım dosyaları ve kurumsal sunum kataloglarıyla markanızın değerini daha düzenli, şık ve etkili bir şekilde sunmanıza destek oluyoruz.",
        "Dijital ve baskıya uygun katalog tasarımlarımızla satış süreçlerinizi destekleyen, güven veren ve profesyonel bir tanıtım materyali oluşturuyoruz.",
      ],
      imageUrl:
        "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=1200&q=80",
      imagePublicId: null,
      iconKey: "book",
      isActive: true,
    },
  ],
  projects: [
    {
      id: 1,
      sortOrder: 1,
      title: "Villa Tanıtım Filmi",
      category: "Gayrimenkul Tanıtım Filmi",
      imageUrl:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      imagePublicId: null,
      isActive: true,
    },
    {
      id: 2,
      sortOrder: 2,
      title: "Sosyal Medya Yönetimi",
      category: "Çanakkale Emlak Sosyal Medya",
      imageUrl:
        "https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&w=1200&q=80",
      imagePublicId: null,
      isActive: true,
    },
    {
      id: 3,
      sortOrder: 3,
      title: "Drone Çekimi",
      category: "Çanakkale Drone Çekimi",
      imageUrl:
        "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1200&q=80",
      imagePublicId: null,
      isActive: true,
    },
    {
      id: 4,
      sortOrder: 4,
      title: "İşletme Tanıtım Filmi",
      category: "Çanakkale Video Çekimi",
      imageUrl:
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
      imagePublicId: null,
      isActive: true,
    },
    {
      id: 5,
      sortOrder: 5,
      title: "Arsa Tanıtım Çekimi",
      category: "Çanakkale Gayrimenkul Pazarlama",
      imageUrl:
        "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80",
      imagePublicId: null,
      isActive: true,
    },
  ],
  blogPosts: [
    {
      id: 1,
      sortOrder: 1,
      tag: "Sosyal Medya",
      title: "Çanakkale Sosyal Medya Yönetimi ile Yerel Markalar Nasıl Büyür?",
      excerpt:
        "Çanakkale Emlak Sosyal Medya stratejileriyle emlak ofisleri, inşaat firmaları ve yerel işletmeler için güven veren içerik planları oluşturuyoruz.",
      readTime: "4 dk okuma",
      date: "2026",
      isActive: true,
    },
    {
      id: 2,
      sortOrder: 2,
      tag: "Dijital Strateji",
      title: "Çanakkale Dijital Pazarlama Ajansı Seçerken Nelere Bakılmalı?",
      excerpt:
        "Google reklamları, kreatif içerik ve dönüşüm odaklı kampanya yapısını tek merkezden yöneten bir ajansla dijital yatırımınız daha ölçülebilir hale gelir.",
      readTime: "5 dk okuma",
      date: "2026",
      isActive: true,
    },
    {
      id: 3,
      sortOrder: 3,
      tag: "Prodüksiyon",
      title: "Çanakkale Profesyonel Fotoğrafçı ve Çanakkale Video Çekimi Rehberi",
      excerpt:
        "Kurumsal tanıtım, villa çekimi, ürün fotoğrafı ve Gayrimenkul Tanıtım Filmi projelerinde doğru çekim planı marka algısını doğrudan güçlendirir.",
      readTime: "6 dk okuma",
      date: "2026",
      isActive: true,
    },
    {
      id: 4,
      sortOrder: 4,
      tag: "Gayrimenkul",
      title: "Çanakkale Gayrimenkul Pazarlama ve Çanakkale Drone Çekimi",
      excerpt:
        "Arsa, tarla, villa ve konut projelerinde havadan görüntüleme; lokasyon, çevre ve yatırım değerini alıcıya daha hızlı anlatır.",
      readTime: "4 dk okuma",
      date: "2026",
      isActive: true,
    },
  ],
};
