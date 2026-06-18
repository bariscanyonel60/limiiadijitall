import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlogCard } from "@/components/blog/BlogCard";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { getMergedBlogArticles } from "@/lib/blog";
import { getFeaturedBlogArticle } from "@/lib/blog-articles";
import { getSiteData } from "@/lib/site-data";
import { siteUrl } from "@/lib/site-url";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Blog | Çanakkale Drone Çekimi ve Dijital Pazarlama Rehberleri",
  description:
    "Çanakkale drone çekimi, emlak tanıtım filmi, gayrimenkul pazarlama ve sosyal medya yönetimi hakkında SEO odaklı rehberler. Limia Dijital blog.",
  keywords: [
    "Çanakkale drone çekimi",
    "emlak drone çekimi",
    "gayrimenkul tanıtım filmi",
    "Çanakkale dijital pazarlama",
    "villa drone çekimi",
  ],
  alternates: {
    canonical: `${siteUrl}/blog`,
  },
  openGraph: {
    title: "Limia Dijital Blog",
    description:
      "Çanakkale'de drone çekimi, emlak tanıtımı ve dijital pazarlama rehberleri.",
    url: `${siteUrl}/blog`,
    type: "website",
  },
};

export default async function BlogPage() {
  const data = await getSiteData();
  const articles = await getMergedBlogArticles();
  const featuredSlug = getFeaturedBlogArticle().slug;
  const featured =
    articles.find((article) => article.slug === featuredSlug) ?? articles[0];
  const otherArticles = articles.filter((article) => article.slug !== featured?.slug);

  return (
    <>
      <Header settings={data.settings} />
      <main id="main-content" className="bg-limia-light pt-[7.75rem] sm:pt-[8.25rem]">
        <section className="section-padding py-20 md:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.28em] text-primary">
                Blog
              </p>
              <h1 className="mt-4 text-balance text-4xl font-bold leading-tight text-limia-dark md:text-6xl">
                Çanakkale Drone Çekimi ve Dijital Pazarlama Rehberleri
              </h1>
              <p className="mt-6 text-base leading-8 text-limia-dark/70 md:text-lg">
                Emlak ve gayrimenkul portföylerinizin daha hızlı ilgi görmesi için
                havadan tanıtım, sosyal medya ve prodüksiyon stratejilerini burada
                paylaşıyoruz.
              </p>
            </div>

            {featured ? (
              <div className="mt-14">
                <BlogCard article={featured} featured />
              </div>
            ) : null}

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {otherArticles.map((article) => (
                <BlogCard key={article.slug} article={article} />
              ))}
            </div>

            <div className="mt-16 rounded-4xl border border-primary/20 bg-white p-8 md:p-10">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary">
                Drone çekimi teklifi
              </p>
              <h2 className="mt-4 text-2xl font-bold text-limia-dark md:text-3xl">
                Portföyünüz için ücretsiz çekim planı alın
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-limia-dark/70">
                Çanakkale ve çevre ilçelerde villa, arsa ve proje tanıtımları için
                4K drone prodüksiyonu.
              </p>
              <Link
                href="/#iletisim"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-white transition hover:bg-limia-dark"
              >
                İletişime geç
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer settings={data.settings} services={data.services} />
      <WhatsAppButton settings={data.settings} />
    </>
  );
}
