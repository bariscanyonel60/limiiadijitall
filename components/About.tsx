"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { defaultSiteData } from "@/lib/content";
import type { AboutItem, SectionContent, SiteSettings } from "@/lib/types";

type AboutProps = {
  items?: AboutItem[];
  section?: SectionContent;
  settings?: SiteSettings;
};

function useInView(threshold = 0.12, rootMargin = "0px 0px -6% 0px") {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return [ref, isVisible] as const;
}

export function About({
  items = defaultSiteData.aboutItems,
  section = defaultSiteData.sections.about,
  settings = defaultSiteData.settings,
}: AboutProps) {
  const visibleItems = items.filter((item) => item.isActive !== false);
  const [introRef, introVisible] = useInView(0.18);
  const [listRef, listVisible] = useInView(0.08, "0px 0px -4% 0px");

  return (
    <section
      id="hakkimizda"
      aria-labelledby="about-heading"
      className="section-padding bg-white py-14 md:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-8 md:gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-12">
        <div
          ref={introRef}
          className={`about-intro rounded-4xl bg-limia-dark p-6 text-white shadow-[0_24px_80px_rgba(0,0,0,0.16)] md:p-8 lg:sticky lg:top-28 lg:p-10 ${introVisible ? "is-visible" : ""}`}
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-soft-orange md:h-16 md:w-16">
            <Sparkles size={26} />
          </span>
          <p className="mt-6 text-sm font-bold uppercase tracking-[0.28em] text-primary md:mt-8 md:tracking-[0.3em]">
            {section.eyebrow}
          </p>
          <h2
            id="about-heading"
            className="mt-3 text-balance text-2xl font-bold leading-tight md:mt-4 md:text-4xl lg:text-5xl"
          >
            {section.heading}
          </h2>
          <p className="mt-4 text-sm leading-7 text-white/75 md:mt-5 md:text-base md:leading-8">
            {section.description}
          </p>
          <p className="mt-4 text-xs leading-6 text-white/55 md:text-sm md:leading-7">
            Prodüksiyon kredisi:{" "}
            <a
              href={settings.mediaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary underline decoration-primary/50 underline-offset-4 transition hover:text-white"
            >
              {settings.mediaLabel}
            </a>
          </p>
          <a
            href="#iletisim"
            className="mt-6 inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-soft-orange transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-primary md:mt-8 md:px-7 md:py-4 md:text-sm"
          >
            Bizi Tanıyın
            <ArrowRight size={18} />
          </a>
        </div>

        <div
          ref={listRef}
          className={`about-items grid gap-4 md:gap-5 ${listVisible ? "is-visible" : ""}`}
        >
          {visibleItems.map((item, index) => (
            <article
              key={item.id ?? item.body}
              style={{ "--about-delay": `${index * 90}ms` } as CSSProperties}
              className="about-card rounded-[1.5rem] border border-limia-dark/10 bg-limia-light/70 px-5 py-5 md:rounded-[1.75rem] md:px-7 md:py-6 lg:px-9 lg:py-8"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary md:h-9 md:w-9 md:text-sm">
                0{index + 1}
              </span>
              <p className="mt-4 text-sm leading-7 text-limia-dark/75 md:mt-5 md:text-base md:leading-8">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
