"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useState } from "react";
import type { CSSProperties } from "react";
import type { ServiceHeadlineItem } from "@/lib/types";

const MAX_VISIBILITY = 3;

type ServicesHeadlineCarouselProps = {
  items: ServiceHeadlineItem[];
};

export function ServicesHeadlineCarousel({ items }: ServicesHeadlineCarouselProps) {
  const [active, setActive] = useState(0);
  const hasItems = items.length > 0;

  const goPrev = useCallback(() => {
    setActive((value) => Math.max(0, value - 1));
  }, []);

  const goNext = useCallback(() => {
    setActive((value) => Math.min(items.length - 1, value + 1));
  }, [items.length]);

  if (!hasItems) return null;

  const activeItem = items[active] ?? items[0];
  const canGoPrev = active > 0;
  const canGoNext = active < items.length - 1;

  return (
    <div className="services-3d-wrap">
      <div className="services-3d-stage">
        <div className="services-3d-carousel" aria-live="polite">
          {items.map((item, index) => {
            const offset = (active - index) / 3;
            const absOffset = Math.abs(active - index) / 3;
            const direction = Math.sign(active - index);
            const hidden = Math.abs(active - index) > MAX_VISIBILITY;
            const isActive = index === active;
            const hasImage = Boolean(item.imageUrl);

            return (
              <div
                key={item.id ?? `${item.title}-${index}`}
                className="services-3d-card-container"
                data-active={isActive ? "true" : "false"}
                style={
                  {
                    "--offset": offset,
                    "--direction": direction,
                    "--abs-offset": absOffset,
                    zIndex: items.length - Math.abs(active - index),
                    pointerEvents: isActive ? "auto" : "none",
                    opacity: hidden ? 0 : 1,
                    visibility: hidden ? "hidden" : "visible",
                  } as CSSProperties
                }
              >
                <article
                  className={`services-3d-card ${hasImage ? "has-image" : ""}`}
                  aria-hidden={!isActive}
                  aria-label={isActive ? item.title : undefined}
                >
                  {hasImage ? (
                    <>
                      <Image
                        src={item.imageUrl}
                        alt={item.title}
                        fill
                        sizes="320px"
                        className="services-3d-card-image"
                        draggable={false}
                      />
                      <div
                        className={`services-3d-card-overlay ${isActive ? "is-active" : ""}`}
                        aria-hidden={!isActive}
                      >
                        {isActive ? (
                          <>
                            <div className="services-3d-dot" />
                            <h3 className="services-3d-card-title">{item.title}</h3>
                          </>
                        ) : null}
                      </div>
                      {!isActive ? <div className="services-3d-card-dim" aria-hidden="true" /> : null}
                    </>
                  ) : (
                    <div className="services-3d-card-overlay">
                      {isActive ? (
                        <>
                          <div className="services-3d-dot" />
                          <h3 className="services-3d-card-title">{item.title}</h3>
                        </>
                      ) : (
                        <div className="services-3d-card-shell" aria-hidden="true" />
                      )}
                    </div>
                  )}
                </article>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          className="services-3d-nav services-3d-nav-left"
          onClick={goPrev}
          disabled={!canGoPrev}
          aria-label="Önceki hizmet başlığı"
        >
          <ChevronLeft size={28} />
        </button>
        <button
          type="button"
          className="services-3d-nav services-3d-nav-right"
          onClick={goNext}
          disabled={!canGoNext}
          aria-label="Sonraki hizmet başlığı"
        >
          <ChevronRight size={28} />
        </button>

        <div className="services-3d-dots" role="tablist" aria-label="Hizmet başlıkları">
          {items.map((item, index) => (
            <button
              key={`dot-${item.id ?? item.title}-${index}`}
              type="button"
              role="tab"
              aria-selected={index === active}
              aria-label={item.title}
              className={`services-3d-dot-btn ${index === active ? "is-active" : ""}`}
              onClick={() => setActive(index)}
            />
          ))}
        </div>
      </div>

      <div className="services-3d-info">
        <p className="services-3d-info-eyebrow">Premium Paket</p>
        <h3 className="services-3d-info-title">{activeItem.title}</h3>
        <p className="services-3d-info-text">{activeItem.description}</p>
      </div>
    </div>
  );
}
