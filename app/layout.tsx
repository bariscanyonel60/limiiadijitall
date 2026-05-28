import { SpeedInsights } from "@vercel/speed-insights/next";
import { LogoLoaderProvider } from "@/components/LogoLoaderProvider";
import { siteMetadata, siteViewport } from "@/lib/site-metadata";
import "./globals.css";

export const metadata = siteMetadata;
export const viewport = siteViewport;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body>
        <LogoLoaderProvider>{children}</LogoLoaderProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}
