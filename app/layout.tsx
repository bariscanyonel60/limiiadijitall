import { LogoLoaderProvider } from "@/components/LogoLoaderProvider";
import { SpeedInsightsClient } from "@/components/SpeedInsightsClient";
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
    <html lang="tr" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <link rel="preload" href="/renkliseffaf.png" as="image" type="image/png" />
      </head>
      <body suppressHydrationWarning>
        <LogoLoaderProvider>{children}</LogoLoaderProvider>
        <SpeedInsightsClient />
      </body>
    </html>
  );
}
