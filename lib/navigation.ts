export const kurumsalLinks = [
  { label: "Hakkımızda", href: "/#hakkimizda" },
  {
    label: "Çanakkale Sosyal Medya Yönetimi",
    href: "/canakkale-sosyal-medya-yonetimi",
  },
  { label: "Blog", href: "/blog" },
  { label: "SSS", href: "/#sss" },
  { label: "KVKK Aydınlatma Metni", href: "/kvkk" },
  { label: "Gizlilik Politikası", href: "/gizlilik-politikasi" },
] as const;

export const navLinks = [
  { label: "Ana Sayfa", href: "/#ana-sayfa" },
  { label: "Hizmetlerimiz", href: "/#hizmetlerimiz" },
  { label: "Projeler", href: "/#projeler" },
  { label: "Galeri", href: "/galeri" },
  { label: "Referanslar", href: "/#referanslar" },
  { label: "İletişim", href: "/#iletisim" },
] as const;

export const KURUMSAL_NAV_LABEL = "Kurumsal";

export function getSectionHash(href: string): string | null {
  const hashIndex = href.indexOf("#");
  if (hashIndex === -1) return null;
  return href.slice(hashIndex);
}

export function isHomeSectionLink(href: string): boolean {
  return getSectionHash(href) !== null;
}

export function getObservedSectionHashes(): string[] {
  const hashes = [...navLinks, ...kurumsalLinks]
    .map((item) => getSectionHash(item.href))
    .filter((hash): hash is string => hash !== null);

  return [...new Set(hashes)];
}

export const footerQuickLinks = [
  { label: "Ana Sayfa", href: "/#ana-sayfa" },
  { label: "Hakkımızda", href: "/#hakkimizda" },
  {
    label: "Çanakkale Sosyal Medya",
    href: "/canakkale-sosyal-medya-yonetimi",
  },
  { label: "Hizmetlerimiz", href: "/#hizmetlerimiz" },
  { label: "Blog", href: "/blog" },
  { label: "Galeri", href: "/galeri" },
  { label: "SSS", href: "/#sss" },
  { label: "KVKK Aydınlatma Metni", href: "/kvkk" },
  { label: "Gizlilik Politikası", href: "/gizlilik-politikasi" },
  { label: "İletişim", href: "/#iletisim" },
] as const;

export const footerQuickLinkLabels = footerQuickLinks.map((link) => link.label);
