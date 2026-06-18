const timeline = [
  {
    step: "01",
    title: "Keşif ve Strateji",
    text: "Marka hedefi, hedef kitle ve rekabet analizini netleştirip yol haritasını çıkarıyoruz.",
  },
  {
    step: "02",
    title: "Kreatif Üretim",
    text: "Fotoğraf, video, sosyal medya kreatifleri ve metinleri aynı kalite standardıyla üretiyoruz.",
  },
  {
    step: "03",
    title: "Yayın ve Optimizasyon",
    text: "İçerikleri ve kampanyaları performans odaklı yayınlayıp anlık verilerle optimize ediyoruz.",
  },
  {
    step: "04",
    title: "Raporlama ve Ölçekleme",
    text: "Dönüşüm, erişim ve etkileşim metriklerini düzenli raporlayıp büyüme planını ölçekliyoruz.",
  },
];

export function StickyTimeline() {
  return (
    <section
      id="calisma-akisimiz"
      aria-labelledby="workflow-heading"
      className="section-padding bg-limia-light py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-primary">
            Çalışma Akışımız
          </p>
          <h2
            id="workflow-heading"
            className="mt-4 text-balance text-3xl font-bold leading-tight text-limia-dark md:text-5xl"
          >
            Çanakkale Sosyal Medya Ajansı Projelerini Fikirden Performansa Taşıyoruz
          </h2>
          <p className="mt-5 text-base leading-8 text-limia-dark/70">
            Keşiften yayına, optimizasyondan raporlamaya kadar her adımı markanızın
            hedefleriyle uyumlu şekilde planlıyoruz.
          </p>
        </div>

        <div className="sticky-timeline-grid">
          <div className="sticky-timeline-pin">
            <p className="sticky-timeline-kicker">Workflow</p>
            <p className="sticky-timeline-pin-title">
              Markanız için hızlı, yaratıcı ve ölçülebilir dijital sistem.
            </p>
          </div>

          <div className="space-y-5">
            {timeline.map((item) => (
              <article key={item.step} className="sticky-timeline-card">
                <span className="sticky-timeline-step">{item.step}</span>
                <p className="sticky-timeline-title">{item.title}</p>
                <p className="sticky-timeline-text">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
