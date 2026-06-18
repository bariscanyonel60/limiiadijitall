import { siteUrl } from "@/lib/site-url";
import type { BlogArticle } from "@/lib/blog-articles";

type BlogArticleSchemaProps = {
  article: BlogArticle;
};

export function BlogArticleSchema({ article }: BlogArticleSchemaProps) {
  const articleUrl = `${siteUrl}/blog/${article.slug}`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    inLanguage: "tr-TR",
    keywords: article.keywords.join(", "),
    author: {
      "@type": "Organization",
      name: "Limia Dijital",
      url: siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: "Limia Dijital",
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/icons/icon-512.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    image: `${siteUrl}/og-image.jpg`,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
