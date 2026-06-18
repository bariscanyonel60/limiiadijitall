import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Home } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Logo } from "@/components/Logo";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { defaultSiteData } from "@/lib/content";

export const metadata: Metadata = {
  title: "Sayfa Bulunamadı",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  const { settings, services } = defaultSiteData;

  return (
    <>
      <header className="fixed left-0 top-0 z-50 w-full">
        <div className="section-padding pt-3">
          <div className="mx-auto w-full max-w-[1440px]">
            <div className="flex min-h-[4.5rem] items-center justify-between rounded-full border border-white/40 bg-slate-900/70 px-5 py-2.5 text-white shadow-[0_10px_24px_-12px_rgba(0,0,0,0.9)] ring-1 ring-white/35 backdrop-blur-md">
              <div className="rounded-full border border-white/25 bg-white/10 px-4 py-2">
                <Logo size="lg" href="/" />
              </div>
              <Link
                href="/"
                className="rounded-full bg-white px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#1e2f5f] shadow-[0_4px_14px_rgba(15,23,42,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-200"
              >
                Ana Sayfa
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main
        id="main-content"
        className="relative isolate flex min-h-screen flex-col justify-center overflow-hidden bg-[#050010] pt-[7.75rem] text-white sm:pt-[8.25rem]"
      >
        <div
          className="pointer-events-none absolute -right-24 top-1/4 h-72 w-72 rounded-full bg-primary/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-16 bottom-1/4 h-64 w-64 rounded-full bg-primary/10 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-limia-dark to-transparent"
          aria-hidden="true"
        />

        <div className="section-padding relative z-10 mx-auto w-full max-w-3xl py-20 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.35em] text-primary">404</p>
          <h1 className="mt-4 text-balance text-4xl font-bold uppercase leading-tight md:text-6xl">
            Sayfa <span className="text-primary">Bulunamadı</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-white/75 md:text-lg">
            Aradığınız sayfa taşınmış, silinmiş veya hiç var olmamış olabilir. Limia
            Dijital ana sayfasından hizmetlerimize ve iletişim bilgilerimize
            ulaşabilirsiniz.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/"
              className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-primary px-8 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white shadow-soft-orange transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-primary sm:w-auto"
            >
              <Home size={18} aria-hidden="true" />
              Ana Sayfaya Dön
            </Link>
            <Link
              href="/#iletisim"
              className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-white/30 bg-white/10 px-8 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:bg-white hover:text-primary sm:w-auto"
            >
              İletişime Geçin
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>

          <nav
            className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-white/55"
            aria-label="Popüler sayfalar"
          >
            <Link href="/#hizmetlerimiz" className="transition-colors hover:text-primary">
              Hizmetlerimiz
            </Link>
            <Link href="/#projeler" className="transition-colors hover:text-primary">
              Projeler
            </Link>
            <Link href="/blog" className="transition-colors hover:text-primary">
              Blog
            </Link>
            <Link href="/#sss" className="transition-colors hover:text-primary">
              SSS
            </Link>
          </nav>
        </div>
      </main>

      <Footer settings={settings} services={services} />
      <WhatsAppButton settings={settings} />
    </>
  );
}
