import Link from "next/link";
import { siteUrl } from "@/lib/site-url";
import type { BlogArticle } from "@/lib/blog-articles";

type BlogBreadcrumbProps = {
  article: BlogArticle;
};

export function BlogBreadcrumb({ article }: BlogBreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="mx-auto mt-6 max-w-3xl">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-limia-dark/60">
        <li>
          <Link href="/" className="transition hover:text-primary">
            Ana Sayfa
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <Link href="/blog" className="transition hover:text-primary">
            Blog
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li className="font-semibold text-limia-dark/80" aria-current="page">
          {article.tag}
        </li>
      </ol>
    </nav>
  );
}

export function BlogBreadcrumbSchema({ article }: BlogBreadcrumbProps) {
  const articleUrl = `${siteUrl}/blog/${article.slug}`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Ana Sayfa",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${siteUrl}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: articleUrl,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
