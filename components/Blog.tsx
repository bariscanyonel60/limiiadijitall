import { ArrowRight } from "lucide-react";
import { defaultSiteData } from "@/lib/content";
import type { BlogPost } from "@/lib/types";

type BlogProps = {
  posts?: BlogPost[];
};

export function Blog({ posts = defaultSiteData.blogPosts }: BlogProps) {
  return (
    <section
      id="blog"
      aria-labelledby="blog-heading"
      className="section-padding bg-limia-light py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-primary">
            Blog ve SEO Rehberleri
          </p>
          <h2
            id="blog-heading"
            className="mt-4 text-balance text-3xl font-bold leading-tight text-limia-dark md:text-5xl"
          >
            Çanakkale Odaklı Dijital Pazarlama ve Prodüksiyon İçerikleri.
          </h2>
          <p className="mt-6 text-base leading-8 text-limia-dark/70">
            Tek sayfa SEO yapısını destekleyen bu içerikler; sosyal medya,
            gayrimenkul pazarlama, profesyonel çekim ve drone prodüksiyon
            aramalarında markanızın doğru niyetle bulunmasına yardımcı olur.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <article
              key={post.id ?? post.title}
              className="group relative overflow-hidden rounded-4xl border border-limia-dark/10 bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:border-primary/30 hover:shadow-soft-orange"
            >
              <div className="pointer-events-none absolute -right-12 -top-12 h-28 w-28 rounded-full bg-primary/10 blur-2xl transition-all duration-500 group-hover:bg-primary/20" />
              <div className="grid gap-3 text-xs font-bold uppercase tracking-[0.16em] sm:flex sm:flex-wrap sm:items-center">
                <span className="rounded-full bg-primary/10 px-4 py-2 text-primary">
                  {post.tag}
                </span>
                <span className="hidden h-1 w-1 rounded-full bg-primary/60 sm:inline-flex" />
                <span className="text-limia-dark/65">Limia Dijital</span>
                <span className="hidden h-1 w-1 rounded-full bg-primary/60 sm:inline-flex" />
                <time className="text-limia-dark/65" dateTime={post.date}>
                  {post.date}
                </time>
                <span className="hidden h-1 w-1 rounded-full bg-primary/60 sm:inline-flex" />
                <span className="text-limia-dark/65">
                  {post.readTime}
                </span>
              </div>
              <p className="mt-6 text-2xl font-bold leading-tight text-limia-dark transition-colors duration-300 group-hover:text-primary">
                {post.title}
              </p>
              <p className="mt-4 text-sm leading-7 text-limia-dark/65">
                {post.excerpt}
              </p>
              <a
                href="#iletisim"
                className="mt-7 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-primary transition-all duration-300 hover:gap-4 hover:text-limia-dark"
                aria-label={`${post.title} için iletişime geç`}
              >
                {post.tag} — İletişim
                <ArrowRight size={18} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
