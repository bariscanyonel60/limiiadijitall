import Image from "next/image";
import { defaultSiteData } from "@/lib/content";
import type { ProjectItem } from "@/lib/types";

const galleryExtras = [
  {
    title: "Villa Çekimi",
    category: "Gayrimenkul Prodüksiyon",
    imageUrl:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Kurumsal Tanıtım",
    category: "Video Prodüksiyon",
    imageUrl:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Sosyal Medya Kreatif",
    category: "İçerik Üretimi",
    imageUrl:
      "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Ürün Fotoğrafçılığı",
    category: "Stüdyo Çekimi",
    imageUrl:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
  },
];

type GalleryProps = {
  projects?: ProjectItem[];
};

export function Gallery({ projects = defaultSiteData.projects }: GalleryProps) {
  const galleryItems = [
    ...projects.map((project) => ({
      title: project.title,
      category: project.category,
      imageUrl: project.imageUrl,
    })),
    ...galleryExtras,
  ];

  return (
    <section
      id="galeri"
      aria-labelledby="gallery-heading"
      className="section-padding bg-limia-light py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-primary">
            Galeri
          </p>
          <h2
            id="gallery-heading"
            className="mt-4 text-balance text-3xl font-bold leading-tight text-limia-dark md:text-5xl"
          >
            Prodüksiyon ve Dijital Çalışmalarımızdan Seçilmiş Kareler
          </h2>
          <p className="mt-5 text-base leading-8 text-limia-dark/70">
            Gayrimenkul, marka tanıtımı, sosyal medya ve kurumsal prodüksiyon
            projelerimizden öne çıkan görselleri inceleyin.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((item, index) => (
            <article
              key={`${item.title}-${index}`}
              className={`group relative overflow-hidden rounded-[1.5rem] border border-limia-dark/10 bg-white shadow-[0_14px_35px_rgba(14,17,28,0.08)] ${
                index % 5 === 0 ? "sm:col-span-2 sm:row-span-2" : ""
              }`}
            >
              <div
                className={`relative w-full overflow-hidden ${
                  index % 5 === 0 ? "aspect-16/10 sm:min-h-full sm:h-full" : "aspect-4/3"
                }`}
              >
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  loading="lazy"
                  sizes={
                    index % 5 === 0
                      ? "(min-width: 1024px) 66vw, 100vw"
                      : "(min-width: 1024px) 33vw, 50vw"
                  }
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/15 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute inset-x-4 bottom-4">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
                    {item.category}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-white">{item.title}</h3>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
