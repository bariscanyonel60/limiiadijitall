import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SocialMediaLandingContent } from "@/components/seo/SocialMediaLandingContent";
import { SocialMediaServiceSchema } from "@/components/seo/SocialMediaServiceSchema";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { socialMediaLandingPath } from "@/lib/social-media-landing";
import { getSiteData } from "@/lib/site-data";
import { siteUrl } from "@/lib/site-url";

export const revalidate = 60;

const pageTitle = "Çanakkale Sosyal Medya Ajansı Hizmetleri";
const pageDescription =
  "Çanakkale sosyal medya ajansı: içerik planı, Reels üretimi, Meta reklamları ve topluluk yönetimi. Limia Dijital ile yerel markanızı Instagram'da büyütün.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  keywords: [
    "Çanakkale sosyal medya ajansı",
    "Çanakkale sosyal medya",
    "Çanakkale sosyal medya yönetimi",
    "Çanakkale Instagram yönetimi",
    "sosyal medya ajansı Çanakkale",
    "Çanakkale emlak sosyal medya",
    "Instagram Reels Çanakkale",
    "Meta reklam yönetimi Çanakkale",
    "yerel işletme sosyal medya",
  ],
  alternates: {
    canonical: `${siteUrl}${socialMediaLandingPath}`,
  },
  openGraph: {
    title: `${pageTitle} | Limia Dijital`,
    description: pageDescription,
    url: `${siteUrl}${socialMediaLandingPath}`,
    type: "website",
    locale: "tr_TR",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
};

export default async function CanakkaleSosyalMedyaYonetimiPage() {
  const data = await getSiteData();

  return (
    <>
      <SocialMediaServiceSchema settings={data.settings} />
      <Header settings={data.settings} />
      <main id="main-content" className="bg-limia-light pt-[7.75rem] sm:pt-[8.25rem]">
        <SocialMediaLandingContent settings={data.settings} />
      </main>
      <Footer settings={data.settings} services={data.services} />
      <WhatsAppButton settings={data.settings} />
    </>
  );
}
