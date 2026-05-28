import type { Metadata, Viewport } from "next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { GlobalLogoLoader } from "@/components/GlobalLogoLoader";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://limiadijital.com"),
  title: {
    default:
      "Limia Dijital | Çanakkale Dijital Pazarlama Ajansı ve Prodüksiyon",
    template: "%s | Limia Dijital",
  },
  description:
    "Limia Dijital; Çanakkale sosyal medya yönetimi, gayrimenkul pazarlama, drone çekimi ve video prodüksiyon hizmetleriyle markanızı görünür kılar.",
  keywords: [
    "Limia Dijital",
    "Çanakkale Sosyal Medya Yönetimi",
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
  authors: [{ name: "Limia Dijital" }],
  alternates: {
    canonical: "https://limiadijital.com",
  },
  openGraph: {
    title: "Limia Dijital | Çanakkale Dijital Pazarlama Ajansı",
    description:
      "Çanakkale'de sosyal medya yönetimi, profesyonel çekim, gayrimenkul pazarlama ve drone çekimi çözümleri.",
    url: "https://limiadijital.com",
    siteName: "Limia Dijital",
    locale: "tr_TR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FF7900",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body>
        <GlobalLogoLoader />
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
