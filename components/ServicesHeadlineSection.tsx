"use client";

import dynamic from "next/dynamic";
import type { ServiceHeadlineItem } from "@/lib/types";

const ServicesHeadlineCarousel = dynamic(
  () =>
    import("./ServicesHeadlineCarousel").then((mod) => mod.ServicesHeadlineCarousel),
  {
    ssr: false,
    loading: () => (
      <div className="services-3d-wrap min-h-[38rem] animate-pulse rounded-3xl bg-limia-light/80" />
    ),
  },
);

type ServicesHeadlineSectionProps = {
  items: ServiceHeadlineItem[];
};

export function ServicesHeadlineSection({ items }: ServicesHeadlineSectionProps) {
  return <ServicesHeadlineCarousel items={items} />;
}
