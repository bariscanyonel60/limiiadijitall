import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { BlogArticleContent } from "@/components/blog/BlogArticleContent";
import { BlogArticleCta } from "@/components/blog/BlogArticleCta";
import { BlogArticleSchema } from "@/components/blog/BlogArticleSchema";
import { BlogBreadcrumb, BlogBreadcrumbSchema } from "@/components/blog/BlogBreadcrumb";
import { BlogCard } from "@/components/blog/BlogCard";
import { BlogTableOfContents } from "@/components/blog/BlogTableOfContents";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import {
  getMergedBlogArticleBySlug,
  getMergedBlogArticles,
  getRelatedBlogArticles,
} from "@/lib/blog";
import { getBlogArticleBySlug, getBlogArticleSlugs } from "@/lib/blog-articles";
import { getSiteData } from "@/lib/site-data";
import { siteUrl } from "@/lib/site-url";

export const revalidate = 60;

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getBlogArticleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article =
    (await getMergedBlogArticleBySlug(slug)) ?? getBlogArticleBySlug(slug);

  if (!article) {
    return { title: "Yazı bulunamadı" };
  }

  const articleUrl = `${siteUrl}/blog/${slug}`;

  return {
    title: article.title,
    description: article.excerpt,
    keywords: article.keywords,
    alternates: {
      canonical: articleUrl,
    },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      url: articleUrl,
      type: "article",
      publishedTime: article.publishedAt,
      locale: "tr_TR",
      images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const article = await getMergedBlogArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const [data, allArticles] = await Promise.all([
    getSiteData(),
    getMergedBlogArticles(),
  ]);
  const related = getRelatedBlogArticles(article, allArticles);

  return (
    <>
      <BlogArticleSchema article={article} />
      <BlogBreadcrumbSchema article={article} />
      <Header settings={data.settings} />
      <main id="main-content" className="bg-limia-light pt-[7.75rem] sm:pt-[8.25rem]">
        <article className="section-padding py-16 md:py-24">
          <div className="mx-auto max-w-7xl">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-primary transition hover:text-limia-dark"
            >
              <ArrowLeft size={16} />
              Tüm yazılar
            </Link>

            <header className="mx-auto mt-10 max-w-3xl">
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.16em]">
                <span className="rounded-full bg-primary/10 px-4 py-2 text-primary">
                  {article.tag}
                </span>
                <time dateTime={article.publishedAt} className="text-limia-dark/60">
                  {article.date}
                </time>
                <span className="text-limia-dark/60">{article.readTime}</span>
              </div>
              <h1 className="mt-6 text-balance text-4xl font-bold leading-tight text-limia-dark md:text-5xl">
                {article.title}
              </h1>
              <p className="mt-6 text-lg leading-8 text-limia-dark/70">
                {article.excerpt}
              </p>
            </header>

            <BlogBreadcrumb article={article} />
            <BlogTableOfContents sections={article.sections} />

            <div className="mt-12">
              <BlogArticleContent sections={article.sections} />
            </div>

            <BlogArticleCta article={article} />

            {related.length > 0 ? (
              <div className="mt-20">
                <h2 className="text-2xl font-bold text-limia-dark">İlgili yazılar</h2>
                <div className="mt-8 grid gap-6 md:grid-cols-2">
                  {related.map((item) => (
                    <BlogCard key={item.slug} article={item} />
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </article>
      </main>
      <Footer settings={data.settings} services={data.services} />
      <WhatsAppButton settings={data.settings} />
    </>
  );
}
