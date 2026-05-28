import { defaultSiteData } from "@/lib/content";
import type { FaqItem, SectionContent } from "@/lib/types";

type FAQProps = {
  items?: FaqItem[];
  section?: SectionContent;
};

export function FAQ({
  items = defaultSiteData.faqItems,
  section = defaultSiteData.sections.faq,
}: FAQProps) {
  return (
    <section
      id="sss"
      aria-labelledby="faq-heading"
      className="section-padding bg-white py-24"
    >
      <div className="mx-auto max-w-4xl">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-primary">
            {section.eyebrow}
          </p>
          <h2
            id="faq-heading"
            className="mt-4 text-balance text-3xl font-bold leading-tight text-limia-dark md:text-5xl"
          >
            {section.heading}
          </h2>
          <p className="mt-5 text-base leading-8 text-limia-dark/70">{section.description}</p>
        </div>

        <div className="mt-12 space-y-4">
          {items.map((item, index) => (
            <details
              key={item.id ?? `${item.question}-${index}`}
              className="group rounded-2xl border border-limia-dark/10 bg-limia-light/50 open:border-primary/25 open:bg-white open:shadow-[0_12px_32px_rgba(14,17,28,0.08)]"
              open={index === 0}
            >
              <summary className="cursor-pointer list-none px-6 py-5 text-lg font-bold leading-snug text-limia-dark marker:content-none group-open:text-primary [&::-webkit-details-marker]:hidden">
                {item.question}
              </summary>
              <div className="border-t border-limia-dark/8 px-6 pb-6 pt-4">
                <p className="text-base leading-8 text-limia-dark/75">{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
