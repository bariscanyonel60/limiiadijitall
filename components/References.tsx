import { Quote, Star } from "lucide-react";
import { defaultSiteData } from "@/lib/content";
import type { PartnerSector, ReferenceItem, SectionContent } from "@/lib/types";

type ReferencesProps = {
  items?: ReferenceItem[];
  sectors?: PartnerSector[];
  section?: SectionContent;
};

export function References({
  items = defaultSiteData.references,
  sectors = defaultSiteData.partnerSectors,
  section = defaultSiteData.sections.references,
}: ReferencesProps) {
  return (
    <section
      id="referanslar"
      aria-labelledby="references-heading"
      className="section-padding bg-white py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-primary">
            {section.eyebrow}
          </p>
          <h2
            id="references-heading"
            className="mt-4 text-balance text-3xl font-bold leading-tight text-limia-dark md:text-5xl"
          >
            {section.heading}
          </h2>
          <p className="mt-5 text-base leading-8 text-limia-dark/70">{section.description}</p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {items.map((item) => (
            <article
              key={item.id ?? item.client}
              className="rounded-[1.75rem] border border-limia-dark/10 bg-limia-light/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-soft-orange md:p-8"
            >
              <Quote className="text-primary" size={28} aria-hidden />
              <p className="mt-4 text-base leading-8 text-limia-dark/80">
                &ldquo;{item.quote}&rdquo;
              </p>
              <div className="mt-6 flex items-center justify-between gap-4 border-t border-limia-dark/10 pt-5">
                <div>
                  <p className="text-lg font-bold text-limia-dark">{item.client}</p>
                  <p className="mt-1 text-sm text-limia-dark/60">{item.sector}</p>
                </div>
                <div
                  className="flex shrink-0 gap-0.5 text-primary"
                  aria-label={`${item.rating} yıldız`}
                >
                  {Array.from({ length: item.rating }).map((_, index) => (
                    <Star key={index} size={16} fill="currentColor" />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-4xl border border-limia-dark/10 bg-limia-light p-6 md:p-8">
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-limia-dark/60">
            Referans Sektörlerimiz
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {sectors.map((sector) => (
              <div
                key={sector.id ?? sector.label}
                className="rounded-2xl border border-limia-dark/10 bg-white px-5 py-4 text-sm font-bold text-limia-dark/80"
              >
                {sector.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
