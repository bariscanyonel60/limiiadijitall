import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { defaultSiteData } from "@/lib/content";
import type { ProjectItem } from "@/lib/types";

type ProjectsProps = {
  items?: ProjectItem[];
};

export function Projects({ items = defaultSiteData.projects }: ProjectsProps) {
  return (
    <section
      id="projeler"
      aria-labelledby="projects-heading"
      className="section-padding bg-white py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-primary">
              Projelerimizden Öne Çıkanlar
            </p>
            <h2
              id="projects-heading"
              className="mt-4 max-w-3xl text-balance text-3xl font-bold leading-tight text-limia-dark md:text-5xl"
            >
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

        <div className="mt-14 flex gap-6 overflow-x-auto pb-5 scrollbar-thin lg:grid lg:grid-cols-5 lg:overflow-visible lg:pb-0">
          {items.map((project) => (
            <article
              key={project.id ?? project.title}
              className="group min-w-[280px] transition-all duration-500 hover:-translate-y-2"
            >
              <div className="relative h-80 overflow-hidden rounded-[1.75rem] border border-white/30 bg-limia-light shadow-[0_14px_35px_rgba(14,17,28,0.12)]">
                <Image
                  src={project.imageUrl}
                  alt={project.title}
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 20vw, 280px"
                  className="object-cover transition-all duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent opacity-80 transition-all duration-500 group-hover:opacity-95" />
                <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/20 bg-white/10 p-3 backdrop-blur-md transition-all duration-500 group-hover:bg-white/16">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary/90">
                    {project.category}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-white">{project.title}</h3>
                </div>
                <span className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-primary transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-primary group-hover:text-white">
                  <ArrowRight size={18} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
