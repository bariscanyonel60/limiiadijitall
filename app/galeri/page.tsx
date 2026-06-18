import type { Metadata } from "next";
import { Gallery } from "@/components/Gallery";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { getSiteData } from "@/lib/site-data";
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Galeri",
  description:
    "Limia Dijital prodüksiyon ve dijital çalışmalarından seçilmiş galeri görselleri.",
};

export default async function GalleryPage() {
  const data = await getSiteData();

  return (
    <>
      <Header settings={data.settings} />
      <main id="main-content" className="bg-limia-light pt-[7.75rem] sm:pt-[8.25rem]">
        <Gallery galleryItems={data.galleryItems} section={data.sections.gallery} />
      </main>
      <Footer settings={data.settings} services={data.services} />
      <WhatsAppButton settings={data.settings} />
    </>
  );
}
