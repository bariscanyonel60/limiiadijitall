const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Limia Dijital",
  url: "https://limiadijital.com",
  email: "info@limiadijital.com",
  telephone: "+90 542 640 06 03",
  areaServed: {
    "@type": "City",
    name: "Çanakkale",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Çanakkale",
    addressCountry: "TR",
  },
  description:
    "Limia Dijital; Çanakkale Sosyal Medya Yönetimi, Çanakkale Dijital Pazarlama Ajansı, Çanakkale Drone Çekimi ve gayrimenkul prodüksiyon hizmetleri sunar.",
  knowsAbout: [
    "Çanakkale Sosyal Medya Yönetimi",
    "Çanakkale Dijital Pazarlama Ajansı",
    "Çanakkale Profesyonel Fotoğrafçı",
    "Çanakkale Video Çekimi",
    "Çanakkale Gayrimenkul Pazarlama",
    "Çanakkale Drone Çekimi",
    "Çanakkale Emlak Sosyal Medya",
    "Gayrimenkul Tanıtım Filmi",
    "Sosyal Medya Yönetimi",
    "Tanıtım Film Çekimleri ve Kurgusu",
    "Kurumsal Marka Kimliği Oluşturma",
    "Bireysel Marka Oluşturma",
    "Web Sitesi Tasarımı",
    "Tanıtım Katalogları",
  ],
  sameAs: [
    "https://www.instagram.com/limiadijital?igsh=eXhqcWJ5cnJhaTFy",
  ],
};

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(localBusinessSchema),
      }}
    />
  );
}
