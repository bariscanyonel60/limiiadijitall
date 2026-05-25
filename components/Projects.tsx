import { ArrowRight } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    title: "Villa Tanıtım Filmi",
    category: "Gayrimenkul Tanıtım Filmi",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Sosyal Medya Yönetimi",
    category: "Çanakkale Emlak Sosyal Medya",
    image:
      "https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Drone Çekimi",
    category: "Çanakkale Drone Çekimi",
    image:
      "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "İşletme Tanıtım Filmi",
    category: "Çanakkale Video Çekimi",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Arsa Tanıtım Çekimi",
    category: "Çanakkale Gayrimenkul Pazarlama",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80",
  },
];

export function Projects() {
  return (
    <section id="projeler" className="section-padding bg-white py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-primary">
              Projelerimizden Öne Çıkanlar
            </p>
            <h2 className="mt-4 max-w-3xl text-balance text-3xl font-bold leading-tight text-limia-dark md:text-5xl">
              Çanakkale&apos;de Gerçekleştirdiğimiz Projelerle Fark Yaratıyoruz.
            </h2>
          </div>
          <a
            href="#iletisim"
            className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-primary transition-all duration-300 hover:gap-4 hover:text-limia-dark"
          >
            Tüm Projeler
            <ArrowRight size={18} />
          </a>
        </div>

        <div className="mt-14 flex gap-6 overflow-x-auto pb-5 [scrollbar-width:thin] lg:grid lg:grid-cols-5 lg:overflow-visible lg:pb-0">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group min-w-[280px] transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative h-80 overflow-hidden rounded-[1.75rem] bg-limia-light">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(min-width: 1024px) 20vw, 280px"
                  className="object-cover transition-all duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent opacity-70 transition-all duration-300 group-hover:opacity-90" />
                <span className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                  <ArrowRight size={18} />
                </span>
              </div>
              <h3 className="mt-5 text-xl font-bold text-limia-dark">
                {project.title}
              </h3>
              <p className="mt-2 text-sm font-bold text-limia-dark/45">
                {project.category}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
