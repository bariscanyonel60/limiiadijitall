"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { defaultSiteData } from "@/lib/content";
import type { SiteSettings } from "@/lib/types";
import { navLinks } from "@/lib/navigation";
import { ContactFormModal } from "./ContactFormModal";
import { useNavLogoLoader } from "./logo-loader-context";
import { Logo } from "./Logo";

type HeaderProps = {
  settings?: SiteSettings;
};

export function Header({ settings = defaultSiteData.settings }: HeaderProps) {
  const { showNavTransition } = useNavLogoLoader();
  const [isOpen, setIsOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#ana-sayfa");

  const openContactForm = () => {
    setIsContactOpen(true);
    setIsOpen(false);
  };

  useEffect(() => {
    const sections = navLinks
      .map((item) => document.querySelector(item.href))
      .filter((element): element is Element => Boolean(element));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries.length > 0) {
          const id = visibleEntries[0].target.getAttribute("id");
          if (id) setActiveHref(`#${id}`);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.2, 0.45, 0.7],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header className="fixed left-0 top-0 z-50 w-full">
      <div className="section-padding pt-3">
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="relative grid min-h-[3.25rem] grid-cols-[auto_1fr_auto] items-center gap-2 rounded-full border border-white/40 bg-slate-900/70 px-3 py-1.5 text-white shadow-[0_10px_24px_-12px_rgba(0,0,0,0.9)] ring-1 ring-white/35 backdrop-blur-md sm:gap-3 sm:px-4 sm:py-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsOpen((value) => !value)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/35 bg-white/10 text-white transition-all duration-300 hover:bg-white/20 lg:hidden"
                aria-label={isOpen ? "Menüyü kapat" : "Menüyü aç"}
                aria-expanded={isOpen}
              >
                {isOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
              <div className="rounded-full border border-white/40 bg-white px-2 py-0.5 shadow-sm sm:px-2.5 sm:py-1">
                <Logo navbar priority />
              </div>
            </div>

            <nav className="hidden max-w-[52vw] items-center justify-center gap-1 overflow-x-auto rounded-full border border-white/25 bg-white/5 px-1.5 py-1 [scrollbar-width:none] xl:max-w-none xl:gap-2 lg:flex [&::-webkit-scrollbar]:hidden" aria-label="Ana menü">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    showNavTransition();
                    setActiveHref(link.href);
                  }}
                  className={`shrink-0 rounded-full px-2.5 py-1.5 text-xs font-bold transition-all duration-300 xl:px-3 xl:py-1.5 xl:text-sm ${
                    activeHref === link.href
                      ? "bg-white text-[#1e2f5f]! shadow-[0_4px_14px_rgba(15,23,42,0.22)]"
                      : "text-white/90 hover:bg-emerald-300 hover:text-slate-900"
                  } ${
                    activeHref === link.href
                      ? "ring-1 ring-slate-900/10"
                      : ""
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={settings.mediaUrl}
                target="_blank"
                rel="noreferrer"
                className="hidden rounded-full border border-white/40 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white transition-all duration-300 hover:bg-white hover:text-slate-900"
              >
                {settings.mediaLabel}
              </a>
              <button
                type="button"
                onClick={openContactForm}
                className="rounded-full bg-white px-3 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#1e2f5f]! shadow-[0_4px_14px_rgba(15,23,42,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-200 hover:text-[#1e2f5f]! sm:px-4 sm:py-2"
              >
                Teklif Al
              </button>
            </div>
          </div>

          <div
            className={`mt-2 overflow-hidden rounded-3xl border border-white/40 bg-slate-900/85 text-white shadow-[0_16px_40px_-20px_rgba(0,0,0,0.8)] ring-1 ring-white/25 backdrop-blur-md transition-all duration-300 lg:hidden ${
              isOpen ? "max-h-120 p-3 opacity-100" : "max-h-0 p-0 opacity-0"
            }`}
          >
            <nav className="grid gap-2" aria-label="Mobil menü">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    showNavTransition();
                    setActiveHref(link.href);
                    setIsOpen(false);
                  }}
                  className={`rounded-2xl px-4 py-3 text-base font-bold transition-all duration-300 ${
                    activeHref === link.href
                      ? "bg-white text-[#1e2f5f]!"
                      : "text-white/90 hover:bg-emerald-300 hover:text-slate-900"
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={openContactForm}
                className="mt-2 rounded-2xl bg-white px-4 py-3 text-center text-sm font-extrabold uppercase tracking-[0.16em] text-[#1e2f5f]! transition-all duration-300 hover:bg-emerald-200"
              >
                Ücretsiz Teklif
              </button>
              <a
                href={settings.mediaUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => setIsOpen(false)}
                className="rounded-2xl border border-white/35 bg-white/10 px-4 py-3 text-center text-xs font-bold uppercase tracking-[0.18em] text-white transition-all duration-300 hover:bg-white hover:text-slate-900"
              >
                {settings.mediaLabel}
              </a>
            </nav>
          </div>
        </div>
      </div>

      <ContactFormModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        whatsappUrl={settings.whatsappUrl}
        email={settings.email}
      />
    </header>
  );
}
