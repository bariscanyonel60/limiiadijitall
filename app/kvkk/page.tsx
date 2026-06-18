import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LegalPageContent } from "@/components/LegalPageContent";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { kvkkSections } from "@/lib/legal-content";
import { getSiteData } from "@/lib/site-data";
import { siteUrl } from "@/lib/site-url";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "KVKK Aydınlatma Metni",
  description:
    "Limia Dijital Kişisel Verilerin Korunması Kanunu (KVKK) aydınlatma metni.",
  alternates: {
    canonical: `${siteUrl}/kvkk`,
  },
};

export default async function KvkkPage() {
  const data = await getSiteData();

  return (
    <>
      <Header settings={data.settings} />
      <main id="main-content" className="bg-limia-light pt-[7.75rem] sm:pt-[8.25rem]">
        <LegalPageContent
          title="KVKK Aydınlatma Metni"
          description="Kişisel verilerinizin işlenmesine ilişkin aydınlatma metnimizi aşağıda bulabilirsiniz."
          sections={kvkkSections}
        />
      </main>
      <Footer settings={data.settings} services={data.services} />
      <WhatsAppButton settings={data.settings} />
    </>
  );
}
