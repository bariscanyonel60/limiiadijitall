import type { LegalSection } from "@/lib/legal-content";

type LegalPageContentProps = {
  title: string;
  description: string;
  sections: LegalSection[];
};

export function LegalPageContent({
  title,
  description,
  sections,
}: LegalPageContentProps) {
  return (
    <article className="section-padding py-16 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary">
          Kurumsal
        </p>
        <h1 className="mt-4 text-3xl font-bold leading-tight text-limia-dark sm:text-4xl">
          {title}
        </h1>
        <p className="mt-4 text-base leading-7 text-limia-dark/75">{description}</p>

        <div className="mt-12 space-y-10">
          {sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-32">
              <h2 className="text-xl font-bold text-limia-dark">{section.heading}</h2>
              <div className="mt-4 space-y-4 text-base leading-7 text-limia-dark/80">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.list ? (
                  <ul className="list-disc space-y-2 pl-5">
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
