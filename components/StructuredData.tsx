import { defaultSiteData } from "@/lib/content";
import { socialMediaLandingPath } from "@/lib/social-media-landing";
import { siteUrl } from "@/lib/site-url";
import type { FaqItem, SiteSettings } from "@/lib/types";

type StructuredDataProps = {
  settings?: SiteSettings;
  faqItems?: FaqItem[];
};

export function StructuredData({
  settings = defaultSiteData.settings,
  faqItems = defaultSiteData.faqItems,
}: StructuredDataProps) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Limia Dijital",
    url: siteUrl,
    logo: `${siteUrl}/icons/icon-512.png`,
    email: settings.email,
    telephone: settings.phone,
    sameAs: [settings.instagramUrl],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Limia Dijital",
    url: siteUrl,
    inLanguage: "tr-TR",
    publisher: {
      "@type": "Organization",
      name: "Limia Dijital",
    },
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteUrl}/#localbusiness`,
    name: "Limia Dijital",
    url: siteUrl,
    image: `${siteUrl}/og-image.jpg`,
    logo: `${siteUrl}/icons/icon-512.png`,
    email: settings.email,
    telephone: settings.phone,
    priceRange: "$$",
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
      "Limia Dijital; Çanakkale sosyal medya, Çanakkale sosyal medya yönetimi, dijital pazarlama, drone çekimi, video prodüksiyon ve gayrimenkul tanıtım hizmetleri sunar.",
    knowsAbout: [
      "Çanakkale sosyal medya",
      "Çanakkale Sosyal Medya Yönetimi",
      "Çanakkale Dijital Pazarlama Ajansı",
      "Çanakkale Profesyonel Fotoğrafçı",
      "Çanakkale Video Çekimi",
      "Çanakkale Gayrimenkul Pazarlama",
      "Çanakkale Drone Çekimi",
      "Sosyal Medya Yönetimi",
      "Video Prodüksiyon",
      "Web Sitesi Tasarımı",
    ],
    sameAs: [settings.instagramUrl],
  };

  const socialMediaServiceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${siteUrl}${socialMediaLandingPath}#service`,
    name: "Çanakkale Sosyal Medya Yönetimi",
    serviceType: "Sosyal Medya Yönetimi",
    url: `${siteUrl}${socialMediaLandingPath}`,
    provider: {
      "@id": `${siteUrl}/#localbusiness`,
    },
    areaServed: {
      "@type": "City",
      name: "Çanakkale",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const schemas = [
    organizationSchema,
    websiteSchema,
    localBusinessSchema,
    socialMediaServiceSchema,
    faqSchema,
  ];

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={`${String(schema["@type"])}-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
