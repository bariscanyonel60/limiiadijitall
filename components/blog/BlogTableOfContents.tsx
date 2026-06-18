import type { BlogArticleSection } from "@/lib/blog-articles";

type BlogTableOfContentsProps = {
  sections: BlogArticleSection[];
};

function slugifyHeading(text: string) {
  return text
    .toLocaleLowerCase("tr-TR")
    .replaceAll("ı", "i")
    .replaceAll("ğ", "g")
    .replaceAll("ü", "u")
    .replaceAll("ş", "s")
    .replaceAll("ö", "o")
    .replaceAll("ç", "c")
    .replaceAll(/[^\w\s-]/g, "")
    .trim()
    .replaceAll(/\s+/g, "-");
}

export function BlogTableOfContents({ sections }: BlogTableOfContentsProps) {
  const headings = sections.filter(
    (section) => section.type === "heading" || section.type === "subheading",
  );

  if (headings.length < 3) {
    return null;
  }

  return (
    <nav
      aria-label="İçindekiler"
      className="mx-auto mt-10 max-w-3xl rounded-3xl border border-limia-dark/10 bg-white p-6 md:p-8"
    >
      <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary">
        İçindekiler
      </p>
      <ol className="mt-4 space-y-2">
        {headings.map((heading) => {
          const id = slugifyHeading(heading.text);
          const isSub = heading.type === "subheading";

          return (
            <li key={id} className={isSub ? "ml-4" : undefined}>
              <a
                href={`#${id}`}
                className={`block leading-7 text-limia-dark/75 transition hover:text-primary ${
                  isSub ? "text-sm" : "text-base font-semibold"
                }`}
              >
                {heading.text}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function getHeadingId(text: string) {
  return slugifyHeading(text);
}
