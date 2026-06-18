import type { Metadata } from "next";
import { siteUrl } from "@/lib/site-url";

const siteName = "Limia Dijital";
const defaultTitle = "Çanakkale Sosyal Medya Ajansı | Limia Dijital";
const defaultDescription =
  "Çanakkale sosyal medya ajansı: Instagram, Reels, Meta reklamları ve içerik üretimi. Limia Dijital ile yerel markanızı dijitalde büyütün.";

export const siteMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: siteName,
  title: {
    default: defaultTitle,
    template: `%s | ${siteName}`,
  },
  description: defaultDescription,
  keywords: [
    "Çanakkale sosyal medya",
    "Çanakkale Sosyal Medya Yönetimi",
    "Çanakkale Instagram yönetimi",
    "Çanakkale sosyal medya ajansı",
    "sosyal medya ajansı Çanakkale",
    "Limia Dijital",
    "Çanakkale Dijital Pazarlama Ajansı",
    "Çanakkale Profesyonel Fotoğrafçı",
    "Çanakkale Video Çekimi",
    "Çanakkale Gayrimenkul Pazarlama",
    "Çanakkale Drone Çekimi",
    "Çanakkale Emlak Sosyal Medya",
    "Gayrimenkul Tanıtım Filmi",
    "Tanıtım Film Çekimleri ve Kurgusu",
    "Kurumsal Marka Kimliği Oluşturma",
    "Bireysel Marka Oluşturma",
    "Web Sitesi Tasarımı",
    "Tanıtım Katalogları",
  ],
  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  publisher: siteName,
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: [
      { url: "/icons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/icons/favicon-32x32.png",
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: siteUrl,
    siteName,
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Limia Dijital logosu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "dvstxSF7eURa06Fwoq6I4kojNhf6hUKNJQExqbPU-7E",
  },
};

export const siteViewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FF7900",
} as const;
