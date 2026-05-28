import { About } from "@/components/About";
import { Blog } from "@/components/Blog";
import { CreativeShowcase } from "@/components/CreativeShowcase";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MouseGlow } from "@/components/MouseGlow";
import { Projects } from "@/components/Projects";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { Services } from "@/components/Services";
import { Stats } from "@/components/Stats";
import { StickyTimeline } from "@/components/StickyTimeline";
import { StructuredData } from "@/components/StructuredData";
import { TrustAndBrands } from "@/components/TrustAndBrands";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { getSiteData } from "@/lib/site-data";

export const dynamic = "force-dynamic";

export default async function Home() {
  const data = await getSiteData();

  return (
    <main>
      <MouseGlow />
      <StructuredData settings={data.settings} />
      <Header settings={data.settings} />
      <Hero content={data.hero} />
      <RevealOnScroll>
        <Stats items={data.stats} />
      </RevealOnScroll>
      <RevealOnScroll delayMs={80}>
        <TrustAndBrands />
      </RevealOnScroll>
      <RevealOnScroll delayMs={120}>
        <CreativeShowcase />
      </RevealOnScroll>
      <RevealOnScroll delayMs={100}>
        <StickyTimeline />
      </RevealOnScroll>
      <RevealOnScroll delayMs={120}>
        <About items={data.aboutItems} />
      </RevealOnScroll>
      <RevealOnScroll delayMs={100}>
        <Services items={data.services} />
      </RevealOnScroll>
      <RevealOnScroll delayMs={120}>
        <Projects items={data.projects} />
      </RevealOnScroll>
      <RevealOnScroll delayMs={100}>
        <Blog posts={data.blogPosts} />
      </RevealOnScroll>
      <RevealOnScroll delayMs={80}>
        <CTA />
      </RevealOnScroll>
      <Footer settings={data.settings} services={data.services} />
      <WhatsAppButton settings={data.settings} />
    </main>
  );
}
