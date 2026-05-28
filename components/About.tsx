import { ArrowRight, Sparkles } from "lucide-react";
import { defaultSiteData } from "@/lib/content";
import type { AboutItem } from "@/lib/types";

type AboutProps = {
  items?: AboutItem[];
};

export function About({ items = defaultSiteData.aboutItems }: AboutProps) {
  return (
    <section
      id="hakkimizda"
      aria-labelledby="about-heading"
      className="section-padding bg-white py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div className="sticky top-28 rounded-4xl bg-limia-dark p-8 text-white shadow-[0_24px_80px_rgba(0,0,0,0.16)] lg:p-10">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-white shadow-soft-orange">
            <Sparkles size={28} />
          </span>
          <p className="mt-8 text-sm font-bold uppercase tracking-[0.3em] text-primary">
            Hakkımızda
          </p>
          <h2
            id="about-heading"
            className="mt-4 text-balance text-3xl font-bold leading-tight md:text-5xl"
          >
            Çanakkale&apos;de markalara yaratıcı ve sonuç odaklı dijital güç
            katıyoruz.
          </h2>
          <p className="mt-5 text-base leading-8 text-white/75">
            Sosyal medya, prodüksiyon ve dijital pazarlama süreçlerinde markanızın
            görünürlüğünü ve güven algısını birlikte güçlendiriyoruz.
          </p>
          <a
            href="#iletisim"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white shadow-soft-orange transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-primary"
          >
            Bizi Tanıyın
            <ArrowRight size={18} />
          </a>
        </div>

        <div className="grid gap-5">
          {items.map((item, index) => (
            <article
              key={item.id ?? item.body}
              className="rounded-[1.75rem] border border-limia-dark/10 bg-limia-light/70 px-7 py-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-soft-orange md:px-9 md:py-8"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                0{index + 1}
              </span>
              <p className="mt-5 text-base leading-8 text-limia-dark/75">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
