export const navLinks = [
  { label: "Ana Sayfa", href: "#ana-sayfa" },
  { label: "Hakkımızda", href: "#hakkimizda" },
  { label: "Hizmetlerimiz", href: "#hizmetlerimiz" },
  { label: "Projeler", href: "#projeler" },
  { label: "Galeri", href: "#galeri" },
  { label: "Referanslar", href: "#referanslar" },
  { label: "SSS", href: "#sss" },
  { label: "Blog", href: "#blog" },
  { label: "İletişim", href: "#iletisim" },
] as const;

export const footerQuickLinkLabels = navLinks.map((link) => link.label);
