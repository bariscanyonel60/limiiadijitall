import { About } from "@/components/About";
import { Blog } from "@/components/Blog";
import { CreativeShowcase } from "@/components/CreativeShowcase";
import { CTA } from "@/components/CTA";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { References } from "@/components/References";
import { Projects } from "@/components/Projects";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { Services } from "@/components/Services";
import { Stats } from "@/components/Stats";
import { StickyTimeline } from "@/components/StickyTimeline";
import { StructuredData } from "@/components/StructuredData";
import { TrustAndBrands } from "@/components/TrustAndBrands";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { getSiteData } from "@/lib/site-data";

export const revalidate = 300;

export default async function Home() {
  const data = await getSiteData();

  return (
    <>
      <StructuredData settings={data.settings} />
      <Header settings={data.settings} />
      <main id="main-content">
        <Hero content={data.hero} />
        <Stats items={data.stats} />
        <RevealOnScroll>
          <TrustAndBrands />
        </RevealOnScroll>
        <RevealOnScroll delayMs={60}>
          <CreativeShowcase />
        </RevealOnScroll>
        <RevealOnScroll delayMs={60}>
          <StickyTimeline />
        </RevealOnScroll>
        <RevealOnScroll delayMs={60}>
          <About items={data.aboutItems} />
        </RevealOnScroll>
        <RevealOnScroll delayMs={60}>
          <Services items={data.services} />
        </RevealOnScroll>
        <RevealOnScroll delayMs={60}>
          <Projects items={data.projects} />
        </RevealOnScroll>
        <RevealOnScroll delayMs={60}>
          <Gallery projects={data.projects} />
        </RevealOnScroll>
        <RevealOnScroll delayMs={60}>
          <References />
        </RevealOnScroll>
        <FAQ />
        <RevealOnScroll delayMs={60}>
          <Blog posts={data.blogPosts} />
        </RevealOnScroll>
        <CTA />
      </main>
      <Footer settings={data.settings} services={data.services} />
      <WhatsAppButton settings={data.settings} />
    </>
  );
}
