"use client";

import { Scroll } from "@react-three/drei";
import Link from "next/link";

type InfoCard = {
  /** Scroll html içinde dikey konum — 5 sayfa × 100vh */
  top: string;
  eyebrow: string;
  title: string;
  description: string;
};

/**
 * Her kart, scroll'un bir “sayfasına” denk gelir (pages={5} → toplam 500vh).
 * Kullanıcı kaydırdıkça kartlar görünür alana girer.
 */
const INFO_CARDS: InfoCard[] = [
  {
    top: "12vh",
    eyebrow: "Aevum Troia",
    title: "Hoş Geldiniz",
    description:
      "Modern mimari ve doğayla uyumlu yaşam alanları. Kaydırarak villayı keşfedin.",
  },
  {
    top: "112vh",
    eyebrow: "Giriş & Hol",
    title: "Ferahlık ve Zarafet",
    description:
      "Yüksek tavanlı antre, doğal ışık ve premium zemin kaplamaları.",
  },
  {
    top: "212vh",
    eyebrow: "Koridor",
    title: "Akıcı Geçişler",
    description:
      "Özel tasarım aydınlatma ve geniş koridor hattı ile konforlu dolaşım.",
  },
  {
    top: "312vh",
    eyebrow: "Yaşam Alanı",
    title: "Geniş Salon",
    description:
      "Panoramik açıklıklar, açık plan mutfak entegrasyonu ve sıcak atmosfer.",
  },
  {
    top: "412vh",
    eyebrow: "Mutfak",
    title: "Modern Mutfak",
    description:
      "Ankastre ekipmanlar, ada tezgâhı ve fonksiyonel depolama çözümleri.",
  },
];

function InfoCardPanel({ card }: { card: InfoCard }) {
  return (
    <article
      className="aevum-scroll-card pointer-events-auto absolute left-6 max-w-md rounded-2xl border border-white/15 bg-slate-950/55 p-6 text-white shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] backdrop-blur-md sm:left-12 sm:p-8"
      style={{ top: card.top }}
    >
      <p className="mb-2 text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-emerald-300/90">
        {card.eyebrow}
      </p>
      <h2 className="font-gilroy text-2xl font-bold tracking-tight sm:text-3xl">
        {card.title}
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
        {card.description}
      </p>
    </article>
  );
}

/**
 * Drei <Scroll html> ile 3D scroll'a senkron HTML katmanı.
 * Tailwind stilleri portal içinde de geçerlidir.
 */
export function OverlayKatmani() {
  return (
    <Scroll html style={{ width: "100%" }}>
      <div className="pointer-events-none relative w-full">
        {INFO_CARDS.map((card) => (
          <InfoCardPanel key={card.title} card={card} />
        ))}

        {/* Son sayfa — CTA */}
        <div
          className="pointer-events-auto absolute left-6 flex max-w-lg flex-col gap-4 sm:left-12"
          style={{ top: "480vh" }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/50">
            Aevum Troia · Gayrimenkul
          </p>
          <p className="text-lg text-white/80">
            Daha fazla bilgi veya yerinde gezi için bizimle iletişime geçin.
          </p>
          <Link
            href="/#iletisim"
            className="inline-flex w-fit items-center rounded-full bg-white px-6 py-3 text-sm font-bold uppercase tracking-wider text-slate-900 transition hover:bg-emerald-300"
          >
            Teklif Al
          </Link>
        </div>
      </div>
    </Scroll>
  );
}
