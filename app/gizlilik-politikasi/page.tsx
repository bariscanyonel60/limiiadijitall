import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LegalPageContent } from "@/components/LegalPageContent";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { privacySections } from "@/lib/legal-content";
import { getSiteData } from "@/lib/site-data";
import { siteUrl } from "@/lib/site-url";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Gizlilik Politikası",
  description: "Limia Dijital web sitesi gizlilik politikası.",
  alternates: {
    canonical: `${siteUrl}/gizlilik-politikasi`,
  },
};

export default async function PrivacyPolicyPage() {
  const data = await getSiteData();

  return (
    <>
      <Header settings={data.settings} />
      <main id="main-content" className="bg-limia-light pt-[7.75rem] sm:pt-[8.25rem]">
        <LegalPageContent
          title="Gizlilik Politikası"
          description="Web sitemizi kullanırken kişisel verilerinizin nasıl toplandığı ve korunduğu hakkında bilgi edinin."
          sections={privacySections}
        />
      </main>
      <Footer settings={data.settings} services={data.services} />
      <WhatsAppButton settings={data.settings} />
    </>
  );
}
