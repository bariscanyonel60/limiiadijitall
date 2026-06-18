import { ArrowRight } from "lucide-react";
import { defaultSiteData } from "@/lib/content";
import type { HeroContent, HeroSlide } from "@/lib/types";
import { HeroCarousel } from "./HeroCarousel";

type HeroProps = {
  content?: HeroContent;
  slides?: HeroSlide[];
};

export function Hero({
  content = defaultSiteData.hero,
  slides: heroSlides = defaultSiteData.heroSlides,
}: HeroProps) {
  const slides = heroSlides
    .filter((slide) => slide.isActive !== false)
    .map((slide) => ({
      id: slide.id,
      image: slide.imageUrl,
      title: slide.title,
      subtitle: slide.subtitle,
      description: slide.description,
      alt: slide.imageAlt,
    }));

  return (
    <section
      id="ana-sayfa"
      aria-labelledby="hero-heading"
      className="relative isolate min-h-[100svh] overflow-hidden bg-[#050010] pt-[7.75rem] text-white sm:pt-[8.25rem]"
    >
      <HeroCarousel slides={slides} />

      <div className="pointer-events-none absolute inset-0 z-1 bg-[#050010]/88 lg:bg-linear-to-r lg:from-[#0a0a0a]/92 lg:via-[#141414]/30 lg:to-transparent lg:max-w-[55%]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-1 h-40 bg-linear-to-t from-limia-dark to-transparent" />

      <div className="section-padding relative z-10 mx-auto grid min-h-[calc(100svh-5.5rem)] max-w-7xl items-center gap-12 py-16 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(280px,42%)]">
        <div className="max-w-4xl animate-fade-in-up">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.35em] text-primary">
            {content.eyebrow}
          </p>
          <h1
            id="hero-heading"
            className="text-balance text-4xl font-bold uppercase leading-[1.05] text-white md:text-6xl lg:text-7xl"
          >
            {content.title}
            {content.highlight ? (
              <>
                {" "}
                <span className="text-primary">{content.highlight}</span>
              </>
            ) : null}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/78 md:text-lg">
            {content.description}
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href={content.primaryButtonHref}
              className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white shadow-soft-orange transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-primary"
            >
              {content.primaryButtonLabel}
            </a>
            <a
              href={content.secondaryButtonHref}
              className="inline-flex items-center justify-center gap-3 rounded-full border border-white/35 bg-white/5 px-8 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:bg-primary"
            >
              {content.secondaryButtonLabel}
              <ArrowRight size={18} />
            </a>
          </div>
        </div>

        <div className="hidden min-h-[320px] lg:block" aria-hidden />

        <div className="hidden justify-self-end lg:absolute lg:right-8 lg:top-1/2 lg:z-20 lg:-translate-y-1/2 lg:flex">
          <div className="flex flex-col items-center gap-4 text-xs font-bold text-white/60">
            <span className="text-primary">01</span>
            <span className="h-20 w-px bg-white/25" />
            <span>02</span>
            <span className="h-20 w-px bg-white/25" />
            <span>03</span>
          </div>
        </div>
      </div>
    </section>
  );
}
