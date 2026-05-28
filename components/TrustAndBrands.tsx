import { BrainCircuit, Sparkles } from "lucide-react";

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
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-limia-dark">
                AI + Kreatif Ekip
              </p>
              <p className="mt-2 text-sm leading-7 text-limia-dark/70">
                İçerik üretiminde hız, kalite ve marka dilinde tutarlılık.
              </p>
            </article>

            <article className="rounded-3xl border border-limia-dark/10 bg-limia-light/60 p-5">
              <span className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-limia-dark text-white">
                <Sparkles size={20} />
              </span>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-limia-dark">
                Ölçülebilir Sonuç
              </p>
              <p className="mt-2 text-sm leading-7 text-limia-dark/70">
                Veri odaklı optimizasyonla kampanya verimini düzenli artırma.
              </p>
            </article>
          </div>
        </div>

      </div>
    </section>
  );
}
