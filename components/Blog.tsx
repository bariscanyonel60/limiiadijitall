import { ArrowRight } from "lucide-react";

const posts = [
  {
    tag: "Sosyal Medya",
    title: "Çanakkale Sosyal Medya Yönetimi ile Yerel Markalar Nasıl Büyür?",
    excerpt:
      "Çanakkale Emlak Sosyal Medya stratejileriyle emlak ofisleri, inşaat firmaları ve yerel işletmeler için güven veren içerik planları oluşturuyoruz.",
    readTime: "4 dk okuma",
    date: "2026",
  },
  {
    tag: "Dijital Strateji",
    title: "Çanakkale Dijital Pazarlama Ajansı Seçerken Nelere Bakılmalı?",
    excerpt:
      "Google reklamları, kreatif içerik ve dönüşüm odaklı kampanya yapısını tek merkezden yöneten bir ajansla dijital yatırımınız daha ölçülebilir hale gelir.",
    readTime: "5 dk okuma",
    date: "2026",
  },
  {
    tag: "Prodüksiyon",
    title: "Çanakkale Profesyonel Fotoğrafçı ve Çanakkale Video Çekimi Rehberi",
    excerpt:
      "Kurumsal tanıtım, villa çekimi, ürün fotoğrafı ve Gayrimenkul Tanıtım Filmi projelerinde doğru çekim planı marka algısını doğrudan güçlendirir.",
    readTime: "6 dk okuma",
    date: "2026",
  },
  {
    tag: "Gayrimenkul",
    title: "Çanakkale Gayrimenkul Pazarlama ve Çanakkale Drone Çekimi",
    excerpt:
      "Arsa, tarla, villa ve konut projelerinde havadan görüntüleme; lokasyon, çevre ve yatırım değerini alıcıya daha hızlı anlatır.",
    readTime: "4 dk okuma",
    date: "2026",
  },
];

export function Blog() {
  return (
    <section id="blog" className="section-padding bg-limia-light py-24">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-primary">
            Blog ve SEO Rehberleri
          </p>
          <h2 className="mt-4 text-balance text-3xl font-bold leading-tight text-limia-dark md:text-5xl">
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
              key={post.title}
              className="group rounded-4xl border border-limia-dark/10 bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-primary/30 hover:shadow-soft-orange"
            >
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
              <h3 className="mt-6 text-2xl font-bold leading-tight text-limia-dark">
                {post.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-limia-dark/65">
                {post.excerpt}
              </p>
              <a
                href="#iletisim"
                className="mt-7 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-primary transition-all duration-300 hover:gap-4 hover:text-limia-dark"
              >
                Detaylı Bilgi Al
                <ArrowRight size={18} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
