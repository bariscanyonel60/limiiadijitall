export type LegalSection = {
  id: string;
  heading: string;
  paragraphs: string[];
  list?: string[];
};

const company = "Limia Dijital";
const email = "destek@limiadijital.com";
const phone = "+90 542 640 06 03";

export const kvkkSections: LegalSection[] = [
  {
    id: "veri-sorumlusu",
    heading: "Veri Sorumlusu",
    paragraphs: [
      `${company} olarak kişisel verilerinizin güvenliğine önem veriyoruz. 6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) kapsamında veri sorumlusu sıfatıyla hareket etmekteyiz.`,
      `İletişim: ${email} | ${phone}`,
    ],
  },
  {
    id: "islenen-veriler",
    heading: "İşlenen Kişisel Veriler",
    paragraphs: ["Hizmetlerimiz kapsamında aşağıdaki veri kategorileri işlenebilir:"],
    list: [
      "Kimlik ve iletişim bilgileri (ad, soyad, telefon, e-posta)",
      "Talep ve mesaj içerikleri (iletişim formları, teklif talepleri)",
      "Pazarlama ve iletişim tercihleri",
      "Dijital ortamda toplanan teknik veriler (çerezler, IP, cihaz bilgisi)",
    ],
  },
  {
    id: "isleme-amaclari",
    heading: "İşleme Amaçları",
    paragraphs: ["Kişisel verileriniz aşağıdaki amaçlarla işlenmektedir:"],
    list: [
      "Hizmet teklifi, danışmanlık ve müşteri ilişkileri yönetimi",
      "İletişim taleplerinin yanıtlanması",
      "Sözleşme süreçlerinin yürütülmesi",
      "Yasal yükümlülüklerin yerine getirilmesi",
      "Web sitesi güvenliği ve performansının sağlanması",
    ],
  },
  {
    id: "haklariniz",
    heading: "KVKK Kapsamındaki Haklarınız",
    paragraphs: [
      "KVKK’nın 11. maddesi uyarınca; verilerinizin işlenip işlenmediğini öğrenme, düzeltilmesini veya silinmesini talep etme, işleme faaliyetlerine itiraz etme ve zarar halinde tazmin talep etme haklarına sahipsiniz.",
      `Taleplerinizi ${email} adresine iletebilirsiniz.`,
    ],
  },
];

export const privacySections: LegalSection[] = [
  {
    id: "genel",
    heading: "Genel Bilgi",
    paragraphs: [
      `Bu Gizlilik Politikası, ${company} web sitesini ziyaret eden kullanıcıların kişisel verilerinin nasıl toplandığını, kullanıldığını ve korunduğunu açıklar.`,
    ],
  },
  {
    id: "toplanan-bilgiler",
    heading: "Toplanan Bilgiler",
    paragraphs: ["Aşağıdaki bilgiler doğrudan sizden veya otomatik yollarla toplanabilir:"],
    list: [
      "Form aracılığıyla paylaştığınız ad, e-posta, telefon ve mesaj",
      "Site kullanımına ilişkin log ve analitik veriler",
      "Çerezler aracılığıyla tercih ve oturum bilgileri",
    ],
  },
  {
    id: "paylasim",
    heading: "Verilerin Paylaşımı",
    paragraphs: [
      "Kişisel verileriniz; yasal zorunluluklar, hizmet sağlayıcılarımız (barındırma, e-posta, analitik) ve açık rızanız dışında üçüncü kişilerle paylaşılmaz.",
      "Hizmet sağlayıcılar yalnızca belirlenen amaçlar doğrultusunda ve gerekli güvenlik önlemleriyle veriye erişir.",
    ],
  },
  {
    id: "guvenlik",
    heading: "Veri Güvenliği",
    paragraphs: [
      "Verilerinizi yetkisiz erişim, kayıp veya kötüye kullanıma karşı teknik ve idari tedbirlerle koruyoruz.",
      "Politika güncellemeleri bu sayfada yayımlanır.",
    ],
  },
  {
    id: "iletisim",
    heading: "İletişim",
    paragraphs: [
      `Gizlilik ile ilgili sorularınız için ${email} adresinden bize ulaşabilirsiniz.`,
    ],
  },
];
