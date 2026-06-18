"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, TouchEvent as ReactTouchEvent } from "react";

type HeroSlide = {
  id?: number;
  image: string;
  title: string;
  subtitle: string;
  description: string;
  alt?: string;
};

type HeroCarouselProps = {
  slides: HeroSlide[];
};

function useTilt(animationDuration = "150ms") {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;

    const unify = (event: MouseEvent | globalThis.TouchEvent) =>
      "changedTouches" in event ? event.changedTouches[0] : event;

    const state: {
      rect?: DOMRect;
      mouseX?: number;
      mouseY?: number;
    } = {};

    const element = ref.current;

    const handleEnterEvent = () => {
      element.style.transition = `transform ${animationDuration} ease-out`;
    };

    const handleMoveEvent = (event: MouseEvent | globalThis.TouchEvent) => {
      event.preventDefault();
      if (!state.rect) {
        state.rect = element.getBoundingClientRect();
      }
      state.mouseX = unify(event).clientX;
      state.mouseY = unify(event).clientY;

      const px = (state.mouseX - state.rect.left) / state.rect.width;
      const py = (state.mouseY - state.rect.top) / state.rect.height;

      element.style.setProperty("--px", px.toFixed(2));
      element.style.setProperty("--py", py.toFixed(2));
    };

    const handleEndEvent = () => {
      element.style.setProperty("--px", "0.5");
      element.style.setProperty("--py", "0.5");
      element.style.transition = `transform ${animationDuration} ease-in`;
    };

    element.addEventListener("mouseenter", handleEnterEvent);
    element.addEventListener("mousemove", handleMoveEvent);
    element.addEventListener("mouseleave", handleEndEvent);
    element.addEventListener("touchstart", handleEnterEvent);
    element.addEventListener("touchmove", handleMoveEvent, { passive: false });
    element.addEventListener("touchend", handleEndEvent);

    return () => {
      element.removeEventListener("mouseenter", handleEnterEvent);
      element.removeEventListener("mousemove", handleMoveEvent);
      element.removeEventListener("mouseleave", handleEndEvent);
      element.removeEventListener("touchstart", handleEnterEvent);
      element.removeEventListener("touchmove", handleMoveEvent);
      element.removeEventListener("touchend", handleEndEvent);
    };
  }, [animationDuration]);

  return ref;
}

function Slide({
  slide,
  offset,
  isPageBackground,
}: {
  slide: HeroSlide;
  offset: number;
  isPageBackground: boolean;
}) {
  const isActive = offset === 0;
  const ref = useTilt(isActive ? "180ms" : "120ms");

  return (
    <div
      ref={ref}
      className="hero-slide"
      data-active={isActive}
      style={
        {
          "--offset": offset,
          "--dir": offset === 0 ? 0 : offset > 0 ? 1 : -1,
          "--abs-offset": Math.abs(offset),
        } as CSSProperties
      }
    >
      {isPageBackground && isActive && (
        <div className="hero-slide-bg">
          <Image
            key={`${slide.id ?? slide.title}-bg`}
            src={slide.image}
            alt=""
            fill
            priority
            loading="eager"
            sizes="100vw"
            className="object-cover"
            aria-hidden
          />
        </div>
      )}

      <div className="hero-slide-content">
        <Image
          key={`${slide.id ?? slide.title}-content`}
          src={slide.image}
          alt={slide.alt || slide.title}
          fill
          priority={isActive}
          loading={isActive ? "eager" : "lazy"}
          sizes="(min-width: 1024px) 40vw, 88vw"
          className="object-cover"
        />
        <div className="hero-slide-overlay" />
        {isActive && (
          <div className="hero-slide-inner" aria-hidden>
            <p className="hero-slide-title">{slide.title}</p>
            <p className="hero-slide-subtitle">{slide.subtitle}</p>
            <p className="hero-slide-description">{slide.description}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export function HeroCarousel({ slides }: HeroCarouselProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const touchStartXRef = useRef<number | null>(null);
  const touchEndXRef = useRef<number | null>(null);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slides.length);
    }, 5500);

    return () => window.clearInterval(timer);
  }, [slides.length]);

  const handlePrevSlide = () => {
    setSlideIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    setSlideIndex((prev) => (prev + 1) % slides.length);
  };

  const handleTouchStart = (event: ReactTouchEvent<HTMLElement>) => {
    touchStartXRef.current = event.changedTouches[0]?.clientX ?? null;
    touchEndXRef.current = null;
  };

  const handleTouchMove = (event: ReactTouchEvent<HTMLElement>) => {
    touchEndXRef.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = () => {
    if (touchStartXRef.current === null || touchEndXRef.current === null) return;
    const deltaX = touchStartXRef.current - touchEndXRef.current;
    if (Math.abs(deltaX) < 45) return;
    if (deltaX > 0) {
      handleNextSlide();
    } else {
      handlePrevSlide();
    }
  };

  return (
    <section
      className="hero-slides-wrapper"
      aria-label="Hero görsel carousel"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div className="hero-slides">
        <button type="button" className="hero-nav hero-nav-left" onClick={handlePrevSlide}>
          <ChevronLeft size={24} />
        </button>

        {[...slides, ...slides, ...slides].map((slide, index) => {
          const offset = slides.length + (slideIndex - index);
          if (Math.abs(offset) > 2) return null;

          return (
            <Slide
              key={`${slide.id ?? slide.title}-${slide.image}-${index}`}
              slide={slide}
              offset={offset}
              isPageBackground
            />
          );
        })}

        <button type="button" className="hero-nav hero-nav-right" onClick={handleNextSlide}>
          <ChevronRight size={24} />
        </button>
      </div>

      <div className="hero-dots">
        {slides.map((slide, index) => (
          <button
            key={`${slide.title}-dot`}
            type="button"
            className={`hero-dot ${index === slideIndex ? "is-active" : ""}`}
            onClick={() => setSlideIndex(index)}
            aria-label={`${index + 1}. görsele git`}
          />
        ))}
      </div>
    </section>
  );
}
