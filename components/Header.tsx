"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Logo } from "./Logo";

const navLinks = [
  { label: "Ana Sayfa", href: "#ana-sayfa" },
  { label: "Hakkımızda", href: "#hakkimizda" },
  { label: "Hizmetlerimiz", href: "#hizmetlerimiz" },
  { label: "Projeler", href: "#projeler" },
  { label: "Blog", href: "#blog" },
  { label: "İletişim", href: "#iletisim" },
];

const mediaCreditUrl = "https://bariscanyonel.com";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-limia-dark/10 bg-white/90 shadow-[0_12px_40px_rgba(63,64,63,0.08)] backdrop-blur-xl">
      <div className="section-padding mx-auto flex max-w-7xl items-center justify-between py-4">
        <Logo />

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Ana menü">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-bold text-limia-dark transition-all duration-300 hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#iletisim"
            className="rounded-full bg-primary px-5 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white shadow-soft-orange transition-all duration-300 hover:-translate-y-0.5 hover:bg-limia-dark"
          >
            Teklif Alın
          </a>
          <button
            type="button"
            onClick={() => setIsOpen((value) => !value)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-limia-dark/10 bg-white text-limia-dark transition-all duration-300 hover:border-primary hover:text-primary"
            aria-label={isOpen ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div
        className={`section-padding overflow-hidden border-t border-limia-dark/10 bg-white transition-all duration-300 lg:hidden ${
          isOpen ? "max-h-136 py-4 opacity-100" : "max-h-0 py-0 opacity-0"
        }`}
      >
        <nav className="mx-auto grid max-w-7xl gap-3" aria-label="Mobil menü">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="rounded-2xl px-4 py-3 text-sm font-bold text-limia-dark transition-all duration-300 hover:bg-limia-light hover:text-primary"
            >
              {link.label}
            </a>
          ))}
          <a
            href={mediaCreditUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-2 rounded-2xl bg-primary px-4 py-3 text-center text-xs font-bold uppercase tracking-[0.2em] text-white shadow-soft-orange transition-all duration-300 hover:bg-limia-dark"
          >
            Media: BARIŞ CAN YÖNEL
          </a>
        </nav>
      </div>
    </header>
  );
}
