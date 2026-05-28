import { BrainCircuit, Sparkles } from "lucide-react";

const brands = [
  "Gayrimenkul Markaları",
  "İnşaat Projeleri",
  "Yerel İşletmeler",
  "Turizm ve Konaklama",
  "Kurumsal Markalar",
  "Kişisel Markalar",
];

export function TrustAndBrands() {
  return (
    <section
      aria-labelledby="ai-heading"
      className="section-padding bg-limia-light py-20"
    >
      <div className="mx-auto max-w-7xl rounded-4xl border border-limia-dark/10 bg-white p-8 md:p-12">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">
              Yapay Zeka Destekli Üretim
            </p>
            <h2
              id="ai-heading"
              className="mt-4 text-balance text-3xl font-bold leading-tight text-limia-dark md:text-5xl"
            >
              Yapay zekayı profesyonel kullanarak daha hızlı, daha tutarlı ve
              daha ölçülebilir içerikler üretiyoruz.
            </h2>
            <p className="mt-5 max-w-3xl text-base leading-8 text-limia-dark/70">
              Strateji, kreatif üretim ve performans analiz süreçlerimizde AI
              tabanlı araçları ekip uzmanlığıyla birleştiriyor; markalara
              yalnızca görünürlük değil, sürdürülebilir dijital büyüme
              kazandırıyoruz.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <article className="rounded-3xl border border-primary/20 bg-primary/5 p-5">
              <span className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white">
                <BrainCircuit size={20} />
              </span>
              <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-limia-dark">
                AI + Kreatif Ekip
              </h3>
              <p className="mt-2 text-sm leading-7 text-limia-dark/70">
                İçerik üretiminde hız, kalite ve marka dilinde tutarlılık.
              </p>
            </article>

            <article className="rounded-3xl border border-limia-dark/10 bg-limia-light/60 p-5">
              <span className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-limia-dark text-white">
                <Sparkles size={20} />
              </span>
              <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-limia-dark">
                Ölçülebilir Sonuç
              </h3>
              <p className="mt-2 text-sm leading-7 text-limia-dark/70">
                Veri odaklı optimizasyonla kampanya verimini düzenli artırma.
              </p>
            </article>
          </div>
        </div>

        <div className="mt-10 border-t border-limia-dark/10 pt-8">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-limia-dark/60">
            Çalıştığımız Markalar
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {brands.map((brand) => (
              <div
                key={brand}
                className="rounded-2xl border border-limia-dark/10 bg-limia-light/60 px-5 py-4 text-sm font-bold text-limia-dark/80"
              >
                {brand}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
