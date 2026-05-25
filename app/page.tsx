import { About } from "@/components/About";
import { Blog } from "@/components/Blog";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Services } from "@/components/Services";
import { Stats } from "@/components/Stats";
import { StructuredData } from "@/components/StructuredData";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <main>
      <StructuredData />
      <Header />
      <Hero />
      <Stats />
      <About />
      <Services />
      <Projects />
      <Blog />
      <CTA />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
