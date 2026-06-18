import {
  ArrowRight,
  BookOpen,
  Clapperboard,
  Globe2,
  Megaphone,
  Palette,
  UserRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { defaultSiteData } from "@/lib/content";
import type { ServiceHeadlineItem, ServiceItem, SiteSettings } from "@/lib/types";
import { toServiceAnchor } from "@/lib/anchors";
import { getServicePageHref } from "@/lib/service-pages";
import { ServicesHeadlineSection } from "./ServicesHeadlineSection";

const serviceIcons: Record<ServiceItem["iconKey"], LucideIcon> = {
  megaphone: Megaphone,
  clapperboard: Clapperboard,
  palette: Palette,
  user: UserRound,
  globe: Globe2,
  book: BookOpen,
};

type ServicesProps = {
  items?: ServiceItem[];
  headlineItems?: ServiceHeadlineItem[];
  settings?: SiteSettings;
};

export function Services({
  items = defaultSiteData.services,
  headlineItems = defaultSiteData.serviceHeadlineItems,
  settings = defaultSiteData.settings,
}: ServicesProps) {
  const featuredRows = [items.slice(0, 3), items.slice(3, 6)].filter((group) => group.length === 3);

  return (
    <section
      id="hizmetlerimiz"
      aria-labelledby="services-heading"
      className="section-padding bg-limia-light py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">
              Hizmetlerimiz
            </p>
            <h2
              id="services-heading"
              className="mt-4 text-balance text-3xl font-bold leading-tight text-limia-dark md:text-5xl"
            >
              Çanakkale Sosyal Medya Ajansı ve Dijital Hizmetler
            </h2>
          </div>
          <div>
            <p className="text-base leading-8 text-limia-dark/70">
              Çanakkale merkezli Limia Dijital olarak{" "}
              <Link
                href="/canakkale-sosyal-medya-yonetimi"
                className="font-semibold text-primary underline decoration-primary/30 underline-offset-4 transition hover:text-limia-dark"
              >
                Çanakkale sosyal medya ajansı
              </Link>{" "}
              hizmetimizle gayrimenkul tanıtımı, profesyonel çekim ve dijital marka oluşturma
              alanlarında markalara uçtan uca çözümler sunuyoruz. Her sektörün
              ihtiyacını analiz ediyor, markanıza özel içerik, tasarım ve dijital
              iletişim stratejileri geliştiriyoruz.
            </p>
            <a
              href="#iletisim"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-primary transition-all duration-300 hover:gap-4 hover:text-limia-dark"
            >
              İletişim
              <ArrowRight size={18} />
            </a>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:mt-14 md:gap-8 lg:grid-cols-2">
          {featuredRows.map((group, rowIndex) => (
            <div
              key={`services-stack-row-${rowIndex}`}
              className={`flex justify-center lg:justify-start ${rowIndex > 0 ? "hidden lg:flex" : ""}`}
            >
              <div className="services-image-stack bg-white">
                {group.map(({ id, title, shortDescription, imageUrl, iconKey }, index) => {
                  const Icon = serviceIcons[iconKey] ?? Megaphone;
                  const serviceAnchor = `#${toServiceAnchor(title)}`;
                  const serviceHref = getServicePageHref(title, serviceAnchor);
                  const isPageLink = serviceHref.startsWith("/");
                  const cardClass =
                    index === 0
                      ? "services-stack-card services-stack-card-main"
                      : index === 1
                        ? "services-stack-card services-stack-card-left"
                        : "services-stack-card services-stack-card-right services-stack-card-anchor-br";

                  return (
                    <article
                      key={id ?? title}
                      className={cardClass}
                      style={{ backgroundImage: `url(${imageUrl})` }}
                      role="img"
                      aria-label={`${title} hizmet görseli`}
                    >
                      <div className="services-stack-overlay">
                        <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white">
                          <Icon size={20} />
                        </span>
                        <p className="services-stack-title">{title}</p>
                        <p className="services-stack-description">{shortDescription}</p>
                        {isPageLink ? (
                          <Link
                            href={serviceHref}
                            className="mt-3 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-[0.16em] text-primary"
                            aria-label={`${title} hizmet detayına git`}
                          >
                            Detay
                            <ArrowRight size={14} />
                          </Link>
                        ) : (
                          <a
                            href={serviceHref}
                            className="mt-3 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-[0.16em] text-primary"
                            aria-label={`${title} hizmet detayına git`}
                          >
                            Detay
                            <ArrowRight size={14} />
                          </a>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="relative mt-14 overflow-hidden rounded-4xl border border-limia-dark/10 bg-linear-to-br from-white via-[#fff8f2] to-[#f7f7f7] p-5 md:p-8 lg:p-10">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(255,121,0,0.09),transparent_42%),radial-gradient(circle_at_85%_75%,rgba(63,64,63,0.06),transparent_38%)]" />
          <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-primary/12 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-limia-dark/8 blur-3xl" />

          <div className="relative z-10 flex items-center justify-between gap-4">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">
              Hizmet Başlıkları
            </p>
            <span className="hidden rounded-full border border-primary/30 bg-primary/10 px-4 py-1 text-xs font-bold uppercase tracking-[0.22em] text-primary sm:inline-flex">
              Premium Paketler
            </span>
          </div>

          <ServicesHeadlineSection items={headlineItems.filter((item) => item.isActive !== false)} />
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {items.map(({ id, title, details }, index) => {
            const serviceAnchor = `#${toServiceAnchor(title)}`;
            const serviceHref = getServicePageHref(title, serviceAnchor);
            const isPageLink = serviceHref.startsWith("/");

            return (
            <article
              key={`${id ?? title}-details`}
              id={toServiceAnchor(title)}
              className="rounded-[1.75rem] border border-limia-dark/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-soft-orange md:p-8"
            >
              <span className="text-sm font-bold text-primary">
                0{index + 1}
              </span>
              <h3 className="mt-3 text-2xl font-bold text-limia-dark">
                {isPageLink ? (
                  <Link href={serviceHref} className="transition hover:text-primary">
                    {title}
                  </Link>
                ) : (
                  title
                )}
              </h3>
              <div className="mt-4 grid gap-4">
                {details.map((detail) => (
                  <p
                    key={detail}
                    className="text-sm leading-7 text-limia-dark/70"
                  >
                    {detail}
                  </p>
                ))}
                {title === "Tanıtım Film Çekimleri ve Kurgusu" ? (
                  <p className="text-sm leading-7 text-limia-dark/70">
                    Sahada prodüksiyon kredisi:{" "}
                    <a
                      href={settings.mediaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-primary underline decoration-primary/40 underline-offset-4 transition hover:text-limia-dark"
                    >
                      {settings.mediaLabel}
                    </a>
                  </p>
                ) : null}
              </div>
            </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
