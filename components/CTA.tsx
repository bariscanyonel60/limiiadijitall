import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function CTA() {
  return (
    <section aria-labelledby="cta-heading" className="section-padding bg-white py-6">
      <div className="mx-auto grid max-w-7xl gap-8 overflow-hidden rounded-[2rem] bg-limia-dark p-8 text-white md:p-12 lg:grid-cols-[0.9fr_1fr_auto] lg:items-center">
        <h2
          id="cta-heading"
          className="text-balance text-3xl font-bold leading-tight md:text-4xl"
        >
          Çanakkale Sosyal Medya Ajansı ile Hemen Başlayalım
        </h2>
        <p className="max-w-2xl text-base leading-8 text-white/70">
          Çanakkale sosyal medya ajansı olarak gayrimenkul pazarlama, drone çekimi ve
          prodüksiyon ihtiyaçlarınız için markanıza özel ölçülebilir çözümler üretelim.
        </p>
        <Link
          href="/canakkale-sosyal-medya-yonetimi#iletisim"
          className="inline-flex items-center justify-center gap-3 rounded-full bg-primary px-8 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white shadow-soft-orange transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-primary"
        >
          Teklif Alın
          <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}
