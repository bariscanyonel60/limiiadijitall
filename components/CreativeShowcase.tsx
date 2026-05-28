import { ArrowUpRight, Sparkles } from "lucide-react";

const showcaseItems = [
  {
    title: "Social-first Creative",
    tag: "Reels + Shorts",
    text: "Trend analizi, hızlı üretim ve marka dili uyumuyla sosyal medya içeriklerini daha yüksek etkileşime taşıyoruz.",
  },
  {
    title: "Performance Engine",
    tag: "Data + CRO",
    text: "Kampanyaları anlık veriyle optimize ediyor, dönüşüm maliyetlerini düşürüp büyüme hızını artırıyoruz.",
  },
  {
    title: "Premium Visual Production",
    tag: "Photo + Video",
    text: "Gayrimenkul ve marka prodüksiyonlarında ışık, kadraj ve kurgu kalitesini premium seviyede sunuyoruz.",
  },
  {
    title: "Brand Systems",
    tag: "Identity + Web",
    text: "Logo, tipografi, renk dili ve web deneyimini tek bir tasarım sistemi içinde bütüncül şekilde kurguluyoruz.",
  },
];

export function CreativeShowcase() {
  return (
    <section
      aria-labelledby="creative-heading"
      className="section-padding bg-white py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">
              Creative Showcase
            </p>
            <h2
              id="creative-heading"
              className="mt-4 text-balance text-3xl font-bold text-limia-dark md:text-5xl"
            >
              Strateji, tasarım ve performansı tek akışta birleştiriyoruz.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-limia-dark/70">
              Sosyal medya, performans pazarlaması, prodüksiyon ve marka sistemlerini
              tek bir yaratıcı akışta birleştiriyoruz.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">
            <Sparkles size={14} />
            Modern Workflow
          </span>
        </div>

        <div className="creative-showcase-scroll">
          {showcaseItems.map((item) => (
            <article key={item.title} className="creative-showcase-card">
              <p className="creative-showcase-tag">{item.tag}</p>
              <h3 className="creative-showcase-title">{item.title}</h3>
              <p className="creative-showcase-text">{item.text}</p>
              <span className="creative-showcase-link">
                Detaylı Akış
                <ArrowUpRight size={16} />
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
