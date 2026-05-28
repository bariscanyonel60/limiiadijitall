import Image from "next/image";
import { defaultSiteData } from "@/lib/content";
import type { GalleryItem, SectionContent } from "@/lib/types";

type GalleryProps = {
  galleryItems?: GalleryItem[];
  section?: SectionContent;
};

export function Gallery({
  galleryItems = defaultSiteData.galleryItems,
  section = defaultSiteData.sections.gallery,
}: GalleryProps) {
  return (
    <section
      id="galeri"
      aria-labelledby="gallery-heading"
      className="section-padding bg-limia-light py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-primary">
            {section.eyebrow}
          </p>
          <h2
            id="gallery-heading"
            className="mt-4 text-balance text-3xl font-bold leading-tight text-limia-dark md:text-5xl"
          >
            {section.heading}
          </h2>
          <p className="mt-5 text-base leading-8 text-limia-dark/70">{section.description}</p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((item, index) => (
            <article
              key={item.id ?? `${item.title}-${index}`}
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
                  <p className="mt-1 text-lg font-bold text-white">{item.title}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
