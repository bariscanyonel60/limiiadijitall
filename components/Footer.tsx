import { defaultSiteData } from "@/lib/content";
import { footerQuickLinkLabels } from "@/lib/navigation";
import type { ServiceItem, SiteSettings } from "@/lib/types";
import { Logo } from "./Logo";

type SocialIconProps = {
  size?: number;
};

type FooterProps = {
  settings?: SiteSettings;
  services?: ServiceItem[];
};

function InstagramIcon({ size = 18 }: SocialIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
    </svg>
  );
}

function WhatsAppIcon({ size = 18 }: SocialIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5.1 18.9 6 15.6A7.7 7.7 0 1 1 9.1 18l-4 .9Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.4 9.1c.2 3 2.5 5.3 5.5 5.5.5 0 1-.8 1.1-1.2.1-.3-.1-.5-.4-.6l-1.4-.6c-.3-.1-.5 0-.7.2l-.4.5a5 5 0 0 1-2-2l.5-.4c.2-.2.3-.5.2-.7l-.6-1.4c-.1-.3-.3-.5-.6-.4-.4.1-1.2.6-1.2 1.1Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const socialLinks = [
  {
    label: "Instagram",
    Icon: InstagramIcon,
    key: "instagram",
  },
  {
    label: "WhatsApp",
    Icon: WhatsAppIcon,
    key: "whatsapp",
  },
];

function toAnchor(label: string) {
  return `#${label
    .toLocaleLowerCase("tr-TR")
    .replaceAll("ı", "i")
    .replaceAll("ğ", "g")
    .replaceAll("ü", "u")
    .replaceAll("ş", "s")
    .replaceAll("ö", "o")
    .replaceAll("ç", "c")
    .replaceAll(" ", "-")}`;
}

export function Footer({
  settings = defaultSiteData.settings,
  services = defaultSiteData.services,
}: FooterProps) {
  return (
    <footer
      id="iletisim"
      aria-labelledby="footer-heading"
      className="section-padding bg-limia-dark text-white"
    >
      <div className="mx-auto max-w-7xl py-16">
        <h2 id="footer-heading" className="sr-only">
          Site alt bilgisi ve iletişim
        </h2>
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo inverted size="lg" />
            <p className="mt-6 max-w-xs text-sm leading-7 text-white/60">
              Çanakkale&apos;de dijital medya, yaratıcı prodüksiyon ve stratejik
              içerik üretimiyle markanızın değerini görünür kılıyoruz.
            </p>
            <p className="mt-8 text-sm text-white/45">
              © 2026 Limia Dijital. Tüm hakları saklıdır.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold">Hızlı Linkler</h3>
            <ul className="mt-6 grid gap-3">
              {footerQuickLinkLabels.map((link) => (
                <li key={link}>
                  <a
                    href={toAnchor(link)}
                    className="text-sm text-white/60 transition-all duration-300 hover:text-primary"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold">Hizmetler</h3>
            <ul className="mt-6 grid gap-3">
              {services.map((service) => (
                <li key={service.id ?? service.title}>
                  <a
                    href="#hizmetlerimiz"
                    className="text-sm text-white/60 transition-all duration-300 hover:text-primary"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold">İletişim Bilgileri</h3>
            <div className="mt-6 grid gap-3 text-sm text-white/60">
              <a
                href={settings.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="transition-all duration-300 hover:text-primary"
              >
                WhatsApp: {settings.phone}
              </a>
              <a
                href={`mailto:${settings.email}`}
                className="transition-all duration-300 hover:text-primary"
              >
                {settings.email}
              </a>
              <p>{settings.location}</p>
            </div>
            <div className="mt-8 flex gap-3">
              {socialLinks.map(({ label, Icon, key }) => {
                const href = key === "instagram" ? settings.instagramUrl : settings.whatsappUrl;

                return (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-all duration-300 hover:border-primary hover:bg-primary"
                >
                  <Icon size={18} />
                </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-white/45 md:flex-row md:items-center md:justify-between">
          <p>
            Limia Dijital; Çanakkale Dijital Pazarlama Ajansı ve prodüksiyon
            çözümleri.
          </p>
          <div className="flex gap-6">
            <a
              href="mailto:destek@limiadijital.com?subject=Gizlilik%20Politikası"
              className="transition-all duration-300 hover:text-primary"
            >
              Gizlilik Politikası
            </a>
            <a
              href="mailto:destek@limiadijital.com?subject=Kullanım%20Şartları"
              className="transition-all duration-300 hover:text-primary"
            >
              Kullanım Şartları
            </a>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-primary/40 bg-primary px-5 py-4 text-center text-xs font-bold uppercase tracking-[0.2em] text-white shadow-soft-orange">
          Media:{" "}
          <a
            href={settings.mediaUrl}
            target="_blank"
            rel="noreferrer"
            className="underline decoration-white/60 underline-offset-4 transition-all duration-300 hover:text-limia-dark hover:decoration-limia-dark"
          >
            {settings.mediaLabel}
          </a>
        </div>
      </div>
    </footer>
  );
}
