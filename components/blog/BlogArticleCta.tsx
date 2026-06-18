import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BlogArticle } from "@/lib/blog-articles";

type CtaContent = {
  title: string;
  description: string;
  button: string;
};

const CTA_BY_TAG: Record<string, CtaContent> = {
  "Drone Çekimi": {
    title: "Çanakkale drone çekimi için teklif alın",
    description:
      "Villa, arsa ve gayrimenkul projeleriniz için profesyonel havadan tanıtım filmi ve fotoğraf paketi.",
    button: "Ücretsiz görüşme",
  },
  Gayrimenkul: {
    title: "Gayrimenkul tanıtım prodüksiyonu için teklif alın",
    description:
      "Arsa, villa ve konut projeleriniz için drone, video ve sosyal medya odaklı tanıtım paketi.",
    button: "Portföy görüşmesi",
  },
  "Sosyal Medya": {
    title: "Çanakkale sosyal medya ajansı için teklif alın",
    description:
      "Çanakkale sosyal medya ajansı hizmetimizle içerik planı, Reels üretimi ve topluluk yönetimi ile markanızı düzenli büyütün.",
    button: "Ücretsiz analiz",
  },
  "Dijital Strateji": {
    title: "Dijital pazarlama stratejinizi birlikte planlayalım",
    description:
      "Google reklamları, kreatif üretim ve dönüşüm odaklı kampanyalar için ölçülebilir bir yol haritası çıkaralım.",
    button: "Strateji görüşmesi",
  },
  Prodüksiyon: {
    title: "Profesyonel fotoğraf ve video çekimi teklifi",
    description:
      "Kurumsal tanıtım, villa çekimi ve gayrimenkul prodüksiyonu için sahada çekim planı oluşturalım.",
    button: "Çekim teklifi al",
  },
};

const DEFAULT_CTA = CTA_BY_TAG["Drone Çekimi"];

type BlogArticleCtaProps = {
  article: BlogArticle;
};

export function BlogArticleCta({ article }: BlogArticleCtaProps) {
  const cta = CTA_BY_TAG[article.tag] ?? DEFAULT_CTA;

  return (
    <div className="mx-auto mt-14 max-w-3xl rounded-4xl border border-primary/20 bg-white p-8 text-center md:p-10">
      <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary">
        Limia Dijital
      </p>
      <h2 className="mt-4 text-2xl font-bold text-limia-dark">{cta.title}</h2>
      <p className="mt-4 text-base leading-8 text-limia-dark/70">{cta.description}</p>
      <Link
        href="/#iletisim"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-white transition hover:bg-limia-dark"
      >
        {cta.button}
        <ArrowRight size={18} />
      </Link>
    </div>
  );
}
