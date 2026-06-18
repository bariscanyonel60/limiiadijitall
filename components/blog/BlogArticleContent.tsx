import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BlogArticleSection } from "@/lib/blog-articles";
import { getHeadingId } from "@/components/blog/BlogTableOfContents";

type BlogArticleContentProps = {
  sections: BlogArticleSection[];
};

export function BlogArticleContent({ sections }: BlogArticleContentProps) {
  return (
    <div className="prose-limia mx-auto max-w-3xl space-y-6">
      {sections.map((section, index) => {
        switch (section.type) {
          case "heading":
            return (
              <h2
                key={`${section.type}-${index}`}
                id={getHeadingId(section.text)}
                className="scroll-mt-32 pt-4 text-2xl font-bold leading-tight text-limia-dark md:text-3xl"
              >
                {section.text}
              </h2>
            );
          case "subheading":
            return (
              <h3
                key={`${section.type}-${index}`}
                id={getHeadingId(section.text)}
                className="scroll-mt-32 pt-2 text-xl font-bold leading-tight text-limia-dark md:text-2xl"
              >
                {section.text}
              </h3>
            );
          case "paragraph":
            return (
              <p
                key={`${section.type}-${index}`}
                className="text-base leading-8 text-limia-dark/75"
              >
                {section.text}
                {section.link ? (
                  <a
                    href={section.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-primary underline decoration-primary/40 underline-offset-4 transition hover:text-limia-dark"
                  >
                    {section.link.label}
                  </a>
                ) : null}
                {section.suffix ?? ""}
              </p>
            );
          case "list":
            return (
              <ul
                key={`${section.type}-${index}`}
                className="space-y-3 rounded-3xl border border-limia-dark/10 bg-white p-6"
              >
                {section.items.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-7 text-limia-dark/75 md:text-base"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            );
          case "callout":
            return (
              <aside
                key={`${section.type}-${index}`}
                className="rounded-3xl border border-primary/20 bg-primary/5 p-6 md:p-8"
              >
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary">
                  {section.title}
                </p>
                <p className="mt-3 text-base leading-8 text-limia-dark/80">
                  {section.text}
                </p>
              </aside>
            );
          case "internalLink":
            return (
              <Link
                key={`${section.type}-${index}`}
                href={`/blog/${section.slug}`}
                className="group flex items-start justify-between gap-4 rounded-3xl border border-limia-dark/10 bg-white p-6 transition hover:border-primary/30 hover:shadow-soft-orange"
              >
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.16em] text-primary">
                    İlgili rehber
                  </p>
                  <p className="mt-2 text-lg font-bold text-limia-dark group-hover:text-primary">
                    {section.label}
                  </p>
                  <p className="mt-2 text-sm leading-7 text-limia-dark/65">
                    {section.description}
                  </p>
                </div>
                <ArrowRight
                  size={20}
                  className="mt-1 shrink-0 text-primary transition group-hover:translate-x-1"
                />
              </Link>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
