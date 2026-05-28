import { defaultSiteData } from "@/lib/content";
import type { SiteSettings } from "@/lib/types";

type StructuredDataProps = {
  settings?: SiteSettings;
};

export function StructuredData({
  settings = defaultSiteData.settings,
}: StructuredDataProps) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Limia Dijital",
    url: "https://limiadijital.com",
    email: settings.email,
    telephone: settings.phone,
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
    sameAs: [settings.instagramUrl],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(localBusinessSchema),
      }}
    />
  );
}
