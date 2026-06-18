import type { MetadataRoute } from "next";
import { getMergedBlogArticles } from "@/lib/blog";
import { blogArticles } from "@/lib/blog-articles";
import { socialMediaLandingPath } from "@/lib/social-media-landing";
import { siteUrl } from "@/lib/site-url";

export const revalidate = 3600;

function toLastModified(publishedAt: string) {
  const date = new Date(publishedAt);
  return Number.isNaN(date.getTime()) ? new Date() : date;
}

function getLatestArticleDate(articles: typeof blogArticles) {
  if (!articles.length) {
    return new Date();
  }

  return articles.reduce((latest, article) => {
    const articleDate = toLastModified(article.publishedAt);
    return articleDate > latest ? articleDate : latest;
  }, toLastModified(articles[0].publishedAt));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getMergedBlogArticles().catch(() => blogArticles);
  const blogLastModified = getLatestArticleDate(articles);

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}${socialMediaLandingPath}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${siteUrl}/galeri`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/blog`,
      lastModified: blogLastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${siteUrl}/kvkk`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${siteUrl}/gizlilik-politikasi`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];

  const blogDetailPages: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${siteUrl}/blog/${article.slug}`,
    lastModified: toLastModified(article.publishedAt),
    changeFrequency: "monthly",
    priority: article.featured ? 0.9 : 0.75,
  }));

  return [...staticPages, ...blogDetailPages];
}
