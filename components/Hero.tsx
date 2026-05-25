import { ArrowRight } from "lucide-react";
import Image from "next/image";

export function Hero() {
  return (
    <section
      id="ana-sayfa"
      className="relative isolate min-h-screen overflow-hidden bg-limia-dark pt-28 text-white"
    >
      <Image
        src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=2400&q=85"
        alt="Profesyonel prodüksiyon kamerası ve set ışıkları"
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover opacity-45 animate-slow-pan"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#141414] via-[#242424]/85 to-[#3F403F]/60" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-limia-dark to-transparent" />

      <div className="section-padding mx-auto grid min-h-[calc(100vh-7rem)] max-w-7xl items-center gap-12 py-20 lg:grid-cols-[1fr_120px]">
        <div className="max-w-4xl animate-fade-in-up">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.35em] text-primary">
            Çanakkale Dijital Pazarlama Ajansı
          </p>
          <h1 className="text-balance text-4xl font-bold uppercase leading-[1.05] text-white md:text-6xl lg:text-7xl">
            Dijitalde Görünür Olun,{" "}
            <span className="text-primary">Değerinizi Yansıtın.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/78 md:text-lg">
            Limia Dijital; Çanakkale Sosyal Medya Yönetimi, Çanakkale
            Gayrimenkul Pazarlama, video prodüksiyon ve yaratıcı içeriklerle
            markanızın her temas noktasında güçlü bir algı inşa eder.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#hizmetlerimiz"
              className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white shadow-soft-orange transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-primary"
            >
              Hizmetlerimiz
            </a>
            <a
              href="#projeler"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-white/35 bg-white/5 px-8 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:bg-primary"
            >
              Projeleri İncele
              <ArrowRight size={18} />
            </a>
          </div>
        </div>

        <div className="hidden justify-self-end lg:flex">
          <div className="flex flex-col items-center gap-4 text-xs font-bold text-white/60">
            <span className="text-primary">01</span>
            <span className="h-20 w-px bg-white/25" />
            <span>02</span>
            <span className="h-20 w-px bg-white/25" />
            <span>03</span>
          </div>
        </div>
      </div>
    </section>
  );
}
