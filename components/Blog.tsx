import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlogCard } from "@/components/blog/BlogCard";
import { getMergedBlogArticles } from "@/lib/blog";

export async function Blog() {
  const articles = (await getMergedBlogArticles()).slice(0, 3);

  return (
    <section
      id="blog"
      aria-labelledby="blog-heading"
      className="section-padding bg-limia-light py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-primary">
              Blog ve SEO Rehberleri
            </p>
            <h2
              id="blog-heading"
              className="mt-4 text-balance text-3xl font-bold leading-tight text-limia-dark md:text-5xl"
            >
              Çanakkale Sosyal Medya Ajansı Rehberleri
            </h2>
            <p className="mt-6 text-base leading-8 text-limia-dark/70">
              <strong>Çanakkale sosyal medya ajansı</strong> içerikleri, emlak sosyal
              medya stratejileri ve dijital pazarlama ipuçları. Google&apos;da aranan
              sosyal medya ve yerel marka büyüme kelimelerine odaklı rehberler.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-primary transition hover:gap-4 hover:text-limia-dark"
          >
            Tüm yazılar
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {articles.map((article, index) => (
            <BlogCard
              key={article.slug}
              article={article}
              featured={index === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
