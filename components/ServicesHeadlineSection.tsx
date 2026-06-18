"use client";

import dynamic from "next/dynamic";
import type { ServiceHeadlineItem } from "@/lib/types";

function ServicesHeadlineCarouselFallback() {
  return (
    <div className="services-3d-wrap">
      <div className="services-3d-stage mx-auto w-full max-w-[30rem] animate-pulse px-11 md:max-w-none md:px-[3.75rem]">
        <div className="aspect-4/5 w-full max-h-[28rem] rounded-3xl bg-limia-light/80 md:max-h-[34rem]" />
      </div>
    </div>
  );
}

const ServicesHeadlineCarousel = dynamic(
  () =>
    import("./ServicesHeadlineCarousel").then((mod) => mod.ServicesHeadlineCarousel),
  {
    ssr: false,
    loading: ServicesHeadlineCarouselFallback,
  },
);

type ServicesHeadlineSectionProps = {
  items: ServiceHeadlineItem[];
};

export function ServicesHeadlineSection({ items }: ServicesHeadlineSectionProps) {
  return <ServicesHeadlineCarousel items={items} />;
}
