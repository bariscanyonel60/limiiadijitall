import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BlogArticle } from "@/lib/blog-articles";

type BlogCardProps = {
  article: BlogArticle;
  featured?: boolean;
};

export function BlogCard({ article, featured = false }: BlogCardProps) {
  return (
    <article
      className={`group relative overflow-hidden rounded-4xl border border-limia-dark/10 bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:border-primary/30 hover:shadow-soft-orange ${
        featured ? "md:col-span-2 md:flex md:gap-8 md:p-9" : ""
      }`}
    >
      <div className="pointer-events-none absolute -right-12 -top-12 h-28 w-28 rounded-full bg-primary/10 blur-2xl transition-all duration-500 group-hover:bg-primary/20" />
      <div className={featured ? "md:flex-1" : undefined}>
        <div className="grid gap-3 text-xs font-bold uppercase tracking-[0.16em] sm:flex sm:flex-wrap sm:items-center">
          <span className="rounded-full bg-primary/10 px-4 py-2 text-primary">
            {article.tag}
          </span>
          {featured ? (
            <span className="rounded-full bg-limia-dark px-4 py-2 text-white">
              Öne çıkan
            </span>
          ) : null}
          <span className="hidden h-1 w-1 rounded-full bg-primary/60 sm:inline-flex" />
          <span className="text-limia-dark/65">Limia Dijital</span>
          <span className="hidden h-1 w-1 rounded-full bg-primary/60 sm:inline-flex" />
          <time className="text-limia-dark/65" dateTime={article.publishedAt}>
            {article.date}
          </time>
          <span className="hidden h-1 w-1 rounded-full bg-primary/60 sm:inline-flex" />
          <span className="text-limia-dark/65">{article.readTime}</span>
        </div>
        <h2
          className={`mt-6 font-bold leading-tight text-limia-dark transition-colors duration-300 group-hover:text-primary ${
            featured ? "text-3xl md:text-4xl" : "text-2xl"
          }`}
        >
          <Link href={`/blog/${article.slug}`} className="after:absolute after:inset-0">
            {article.title}
          </Link>
        </h2>
        <p className="mt-4 text-sm leading-7 text-limia-dark/65">{article.excerpt}</p>
        <span className="relative z-10 mt-7 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-primary transition-all duration-300 group-hover:gap-4 group-hover:text-limia-dark">
          Devamını oku
          <ArrowRight size={18} />
        </span>
      </div>
    </article>
  );
}
