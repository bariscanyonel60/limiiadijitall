"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import type { CSSProperties } from "react";

const MAX_VISIBILITY = 3;

type ServicesHeadlineCarouselProps = {
  items: string[];
};

export function ServicesHeadlineCarousel({ items }: ServicesHeadlineCarouselProps) {
  const [active, setActive] = useState(Math.min(2, Math.max(items.length - 1, 0)));
  const hasItems = items.length > 0;

  if (!hasItems) return null;

  const activeTitle = items[active] ?? items[0];

  return (
    <div className="services-3d-wrap">
      <div className="services-3d-carousel">
        {active > 0 && (
          <button
            type="button"
            className="services-3d-nav services-3d-nav-left"
            onClick={() => setActive((value) => value - 1)}
            aria-label="Önceki hizmet başlığı"
          >
            <ChevronLeft size={32} />
          </button>
        )}

        {items.map((title, index) => {
          const offset = (active - index) / 3;
          const absOffset = Math.abs(active - index) / 3;
          const direction = Math.sign(active - index);
          const hidden = Math.abs(active - index) > MAX_VISIBILITY;

          return (
            <div
              key={`${title}-${index}`}
              className="services-3d-card-container"
              style={
                {
                  "--active": index === active ? 1 : 0,
                  "--offset": offset,
                  "--direction": direction,
                  "--abs-offset": absOffset,
                  pointerEvents: index === active ? "auto" : "none",
                  opacity: Math.abs(active - index) >= MAX_VISIBILITY ? "0" : "1",
                  display: hidden ? "none" : "block",
                } as CSSProperties
              }
            >
              <article className="services-3d-card" aria-hidden={index !== active}>
                <div className="services-3d-dot" />
                <p className="services-3d-card-title">{title}</p>
              </article>
            </div>
          );
        })}

        {active < items.length - 1 && (
          <button
            type="button"
            className="services-3d-nav services-3d-nav-right"
            onClick={() => setActive((value) => value + 1)}
            aria-label="Sonraki hizmet başlığı"
          >
            <ChevronRight size={32} />
          </button>
        )}
      </div>

      <p className="mt-6 text-center text-sm leading-7 text-limia-dark/70">
        <strong className="text-limia-dark">{activeTitle}</strong> için strateji, kreatif üretim ve
        performans odaklı dijital uygulamaları uçtan uca yönetiyoruz.
      </p>
    </div>
  );
}
