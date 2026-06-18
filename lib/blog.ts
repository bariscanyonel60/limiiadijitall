import { blogArticles, type BlogArticle } from "@/lib/blog-articles";
import { getSiteData } from "@/lib/site-data";
import type { BlogPost } from "@/lib/types";

const LEGACY_SLUG_BY_ID: Record<number, string> = {
  1: "canakkale-sosyal-medya-yonetimi-yerel-markalar",
  2: "canakkale-dijital-pazarlama-ajansi-secimi",
  3: "canakkale-profesyonel-fotograf-video-cekimi",
  4: "canakkale-gayrimenkul-pazarlama-drone",
  5: "canakkale-drone-cekimi-emlak-satis-hizi",
};

function resolveDbSlug(post: BlogPost) {
  return post.slug || (post.id ? LEGACY_SLUG_BY_ID[post.id] : undefined);
}

function mergeArticle(staticArticle: BlogArticle, dbPost: BlogPost): BlogArticle {
  const keywords = dbPost.keywords
    ? dbPost.keywords
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean)
    : staticArticle.keywords;

  return {
    ...staticArticle,
    title: dbPost.title || staticArticle.title,
    excerpt: dbPost.excerpt || staticArticle.excerpt,
    tag: dbPost.tag || staticArticle.tag,
    readTime: dbPost.readTime || staticArticle.readTime,
    date: dbPost.date || staticArticle.date,
    slug: resolveDbSlug(dbPost) || staticArticle.slug,
    keywords: keywords.length ? keywords : staticArticle.keywords,
    publishedAt: dbPost.publishedAt?.slice(0, 10) || staticArticle.publishedAt,
  };
}

export async function getMergedBlogArticles(): Promise<BlogArticle[]> {
  let dbPosts: BlogPost[] = [];

  try {
    const data = await getSiteData();
    dbPosts = data.blogPosts;
  } catch {
    return blogArticles;
  }

  const dbBySlug = new Map<string, BlogPost>();
  for (const post of dbPosts) {
    const slug = resolveDbSlug(post);
    if (slug) {
      dbBySlug.set(slug, post);
    }
  }

  const merged = blogArticles
    .map((article) => {
      const dbPost = dbBySlug.get(article.slug);
      if (dbPost?.isActive === false) {
        return null;
      }
      if (!dbPost) {
        return article;
      }
      return mergeArticle(article, dbPost);
    })
    .filter((article): article is BlogArticle => article !== null);

  return merged.sort((a, b) => {
    const orderA = dbBySlug.get(a.slug)?.sortOrder ?? 999;
    const orderB = dbBySlug.get(b.slug)?.sortOrder ?? 999;
    return orderA - orderB;
  });
}

export async function getMergedBlogArticleBySlug(slug: string) {
  const articles = await getMergedBlogArticles();
  return articles.find((article) => article.slug === slug);
}

export function getRelatedBlogArticles(
  article: BlogArticle,
  articles: BlogArticle[],
  limit = 2,
) {
  return articles
    .filter((item) => item.slug !== article.slug)
    .sort((a, b) => {
      const aMatch = a.tag === article.tag ? 1 : 0;
      const bMatch = b.tag === article.tag ? 1 : 0;
      return bMatch - aMatch;
    })
    .slice(0, limit);
}
