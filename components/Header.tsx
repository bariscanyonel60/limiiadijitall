"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { defaultSiteData } from "@/lib/content";
import type { SiteSettings } from "@/lib/types";
import {
  getObservedSectionHashes,
  getSectionHash,
  kurumsalLinks,
  KURUMSAL_NAV_LABEL,
  navLinks,
} from "@/lib/navigation";
import { ContactFormModal } from "./ContactFormModal";
import { useNavLogoLoader } from "./logo-loader-context";
import { Logo } from "./Logo";

type HeaderProps = {
  settings?: SiteSettings;
};

export function Header({ settings = defaultSiteData.settings }: HeaderProps) {
  const { showNavTransition } = useNavLogoLoader();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isKurumsalOpen, setIsKurumsalOpen] = useState(false);
  const [isKurumsalMobileOpen, setIsKurumsalMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#ana-sayfa");
  const pathnameRef = useRef(pathname);
  const kurumsalMenuRef = useRef<HTMLDivElement>(null);

  pathnameRef.current = pathname;

  const isNavLinkActive = (href: string) => {
    const hash = getSectionHash(href);
    if (hash) {
      return pathname === "/" && activeHref === hash;
    }
    if (href === "/blog") {
      return pathname === "/blog" || pathname.startsWith("/blog/");
    }
    if (href === "/canakkale-sosyal-medya-yonetimi") {
      return pathname === "/canakkale-sosyal-medya-yonetimi";
    }
    return pathname === href;
  };

  const isKurumsalActive = kurumsalLinks.some((link) => isNavLinkActive(link.href));

  const handleNavClick = (href: string) => {
    showNavTransition();
    const hash = getSectionHash(href);
    if (hash) setActiveHref(hash);
    setIsKurumsalOpen(false);
    setIsKurumsalMobileOpen(false);
    setIsOpen(false);
  };

  const openContactForm = () => {
    setIsContactOpen(true);
    setIsOpen(false);
  };

  useEffect(() => {
    if (pathnameRef.current !== "/") return;

    const sections = getObservedSectionHashes()
      .map((hash) => document.querySelector(hash))
      .filter((element): element is Element => Boolean(element));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (pathnameRef.current !== "/") return;

        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries.length > 0) {
          const id = visibleEntries[0].target.getAttribute("id");
          if (!id) return;
          const nextHref = `#${id}`;
          setActiveHref((current) => (current === nextHref ? current : nextHref));
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.2, 0.45, 0.7],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!isKurumsalOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (!kurumsalMenuRef.current?.contains(event.target as Node)) {
        setIsKurumsalOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [isKurumsalOpen]);

  useEffect(() => {
    setIsKurumsalOpen(false);
    setIsKurumsalMobileOpen(false);
  }, [pathname]);

  const navLinkClassName = (href: string) =>
    `shrink-0 rounded-full px-3.5 py-2 text-xs font-bold transition-all duration-300 xl:px-4 xl:py-2 xl:text-sm ${
      isNavLinkActive(href)
        ? "bg-white text-[#1e2f5f]! shadow-[0_4px_14px_rgba(15,23,42,0.22)] ring-1 ring-slate-900/10"
        : "text-white/90 hover:bg-emerald-300 hover:text-slate-900"
    }`;

  const mobileNavLinkClassName = (href: string) =>
    `rounded-2xl px-4 py-3 text-base font-bold transition-all duration-300 ${
      isNavLinkActive(href)
        ? "bg-white text-[#1e2f5f]!"
        : "text-white/90 hover:bg-emerald-300 hover:text-slate-900"
    }`;

  return (
    <header className="fixed left-0 top-0 z-50 w-full">
      <div className="section-padding pt-3">
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="relative flex h-[5.25rem] min-h-[5.25rem] max-h-[5.25rem] items-center overflow-visible rounded-full border border-white/40 bg-slate-900/70 pl-0 pr-3 text-white shadow-[0_10px_24px_-12px_rgba(0,0,0,0.9)] ring-1 ring-white/35 backdrop-blur-md sm:h-[5.75rem] sm:min-h-[5.75rem] sm:max-h-[5.75rem] sm:pr-4 lg:pr-4">
            {/* Sol kavis — parent overflow ile dış eğriye tam oturur */}
            <div
              className="pointer-events-none absolute bottom-0 left-0 top-0 z-0 hidden bg-white lg:block lg:w-[13.5rem] xl:w-[15.5rem]"
              aria-hidden
            />
            <div className="relative z-10 flex h-full min-h-0 max-h-full shrink-0 items-center gap-1.5 pl-2 sm:gap-2 sm:pl-3 lg:w-[13.5rem] lg:gap-0 lg:pl-0 xl:w-[15.5rem]">
              <button
                type="button"
                onClick={() => setIsOpen((value) => !value)}
                className="relative z-20 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/35 bg-white/10 text-white transition-all duration-300 hover:bg-white/20 sm:h-10 sm:w-10 lg:hidden"
                aria-label={isOpen ? "Menüyü kapat" : "Menüyü aç"}
                aria-expanded={isOpen}
              >
                {isOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
              <div className="relative flex h-[calc(100%-6px)] w-[7.25rem] max-h-full shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/40 bg-white px-1.5 shadow-sm sm:h-full sm:w-[8.25rem] sm:rounded-3xl sm:px-2 lg:h-full lg:w-[13.5rem] lg:rounded-none lg:border-0 lg:bg-transparent lg:px-0 lg:shadow-none xl:w-[15.5rem]">
                <Logo navbar priority href="/" />
              </div>
            </div>

            <nav
              className="relative z-20 hidden min-w-0 flex-1 items-center justify-center gap-2 overflow-visible rounded-full border border-white/25 bg-white/5 px-3 py-1.5 sm:gap-2.5 sm:px-4 lg:flex xl:gap-3 xl:px-5"
              aria-label="Ana menü"
            >
              {navLinks.map((link, index) => (
                <span key={link.href} className="contents">
                  <a
                    href={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className={navLinkClassName(link.href)}
                  >
                    {link.label}
                  </a>
                  {index === 0 ? (
                    <div ref={kurumsalMenuRef} className="relative shrink-0">
                      <button
                        type="button"
                        onClick={() => setIsKurumsalOpen((value) => !value)}
                        className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-xs font-bold transition-all duration-300 xl:px-4 xl:py-2 xl:text-sm ${
                          isKurumsalActive
                            ? "bg-white text-[#1e2f5f]! shadow-[0_4px_14px_rgba(15,23,42,0.22)] ring-1 ring-slate-900/10"
                            : "text-white/90 hover:bg-emerald-300 hover:text-slate-900"
                        }`}
                        aria-expanded={isKurumsalOpen}
                        aria-haspopup="menu"
                      >
                        {KURUMSAL_NAV_LABEL}
                        <ChevronDown
                          size={14}
                          className={`transition-transform duration-200 ${isKurumsalOpen ? "rotate-180" : ""}`}
                          aria-hidden
                        />
                      </button>
                      {isKurumsalOpen ? (
                        <div
                          role="menu"
                          className="absolute left-1/2 top-[calc(100%+0.625rem)] z-[60] min-w-[16.5rem] -translate-x-1/2 overflow-visible rounded-2xl border border-white/30 bg-slate-900 p-2 shadow-[0_20px_48px_-12px_rgba(0,0,0,0.75)] ring-1 ring-white/25"
                        >
                          {kurumsalLinks.map((item) => (
                            <a
                              key={item.href}
                              role="menuitem"
                              href={item.href}
                              onClick={() => handleNavClick(item.href)}
                              className={`block whitespace-nowrap rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors duration-200 ${
                                isNavLinkActive(item.href)
                                  ? "bg-white text-[#1e2f5f]"
                                  : "text-white hover:bg-emerald-300 hover:text-slate-900"
                              }`}
                            >
                              {item.label}
                            </a>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  ) : null}
                </span>
              ))}
            </nav>

            <div className="relative z-30 ml-auto flex shrink-0 items-center justify-end gap-2 lg:ml-0 lg:w-[13.5rem] xl:w-[15.5rem]">
                <a
                  href={settings.developerUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hidden rounded-full border border-white/40 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white transition-all duration-300 hover:bg-white hover:text-slate-900 lg:inline-flex"
                >
                  {settings.developerLabel}
                </a>
                <button
                  type="button"
                  onClick={openContactForm}
                  className="rounded-full bg-primary px-3.5 py-2 text-xs font-extrabold uppercase tracking-[0.14em] text-white shadow-[0_4px_18px_rgba(255,121,0,0.5)] ring-2 ring-primary/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#e86d00] hover:shadow-[0_6px_22px_rgba(255,121,0,0.55)] sm:px-5 sm:py-2.5"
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
              {navLinks.map((link, index) => (
                <div key={link.href} className="contents">
                  <a
                    href={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className={mobileNavLinkClassName(link.href)}
                  >
                    {link.label}
                  </a>
                  {index === 0 ? (
                    <div className="overflow-hidden rounded-2xl border border-white/20 bg-white/5">
                      <button
                        type="button"
                        onClick={() => setIsKurumsalMobileOpen((value) => !value)}
                        className={`flex w-full items-center justify-between px-4 py-3 text-base font-bold transition-all duration-300 ${
                          isKurumsalActive
                            ? "bg-white text-[#1e2f5f]!"
                            : "text-white/90"
                        }`}
                        aria-expanded={isKurumsalMobileOpen}
                      >
                        {KURUMSAL_NAV_LABEL}
                        <ChevronDown
                          size={18}
                          className={`transition-transform duration-200 ${isKurumsalMobileOpen ? "rotate-180" : ""}`}
                          aria-hidden
                        />
                      </button>
                      {isKurumsalMobileOpen ? (
                        <div className="grid gap-1 border-t border-white/15 p-2">
                          {kurumsalLinks.map((item) => (
                            <a
                              key={item.href}
                              href={item.href}
                              onClick={() => handleNavClick(item.href)}
                              className={`rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-300 ${
                                isNavLinkActive(item.href)
                                  ? "bg-white text-[#1e2f5f]!"
                                  : "text-white/85 hover:bg-emerald-300 hover:text-slate-900"
                              }`}
                            >
                              {item.label}
                            </a>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              ))}
              <button
                type="button"
                onClick={openContactForm}
                className="mt-2 rounded-2xl bg-primary px-4 py-3 text-center text-sm font-extrabold uppercase tracking-[0.16em] text-white shadow-[0_4px_18px_rgba(255,121,0,0.45)] transition-all duration-300 hover:bg-[#e86d00]"
              >
                Ücretsiz Teklif
              </button>
              <a
                href={settings.developerUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => setIsOpen(false)}
                className="rounded-2xl border border-white/35 bg-white/10 px-4 py-3 text-center text-xs font-bold uppercase tracking-[0.18em] text-white transition-all duration-300 hover:bg-white hover:text-slate-900"
              >
                {settings.developerLabel}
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
