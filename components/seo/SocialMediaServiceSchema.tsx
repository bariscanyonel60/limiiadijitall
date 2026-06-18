import { siteUrl } from "@/lib/site-url";
import type { SiteSettings } from "@/lib/types";
import {
  socialMediaLandingFaq,
  socialMediaLandingPath,
} from "@/lib/social-media-landing";

type SocialMediaServiceSchemaProps = {
  settings: SiteSettings;
};

export function SocialMediaServiceSchema({ settings }: SocialMediaServiceSchemaProps) {
  const pageUrl = `${siteUrl}${socialMediaLandingPath}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: "Çanakkale Sosyal Medya Yönetimi",
    serviceType: "Sosyal Medya Yönetimi",
    description:
      "Çanakkale ve çevre ilçelerde Instagram, Facebook ve Meta reklam yönetimi; içerik üretimi, Reels prodüksiyonu ve topluluk yönetimi hizmeti.",
    url: pageUrl,
    provider: {
      "@type": "ProfessionalService",
      name: "Limia Dijital",
      url: siteUrl,
      telephone: settings.phone,
      email: settings.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Çanakkale",
        addressCountry: "TR",
      },
      areaServed: {
        "@type": "City",
        name: "Çanakkale",
      },
    },
    areaServed: {
      "@type": "City",
      name: "Çanakkale",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Çanakkale Sosyal Medya Paketleri",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Instagram ve Facebook Yönetimi",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Reels ve Kısa Video İçerik Üretimi",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Meta Ads Reklam Yönetimi",
          },
        },
      ],
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Ana Sayfa",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Çanakkale Sosyal Medya Yönetimi",
        item: pageUrl,
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: socialMediaLandingFaq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const schemas = [serviceSchema, breadcrumbSchema, faqSchema];

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={`social-media-schema-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
