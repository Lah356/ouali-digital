"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import LanguageSwitcher from "./LanguageSwitcher";

const links = [
  { name: "home", href: "#home" },
  { name: "services", href: "#services" },
  { name: "projects", href: "#projects" },
  { name: "about", href: "#about" },
  { name: "pricing", href: "#pricing" },
  { name: "faq", href: "#faq" },
  { name: "contact", href: "#contact" },
];

export default function Navbar({ whatsapp }: { whatsapp: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const t = useTranslations("Navbar");

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#090B14]/90 backdrop-blur-xl">

      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-1 px-2 py-3 sm:gap-4 sm:px-6 md:py-5">

        <a href="#home" onClick={() => setIsOpen(false)} className="flex shrink-0 items-center">

          <Image
            src="/images/logo.png"
            alt="Ouali Digital Solutions"
            width={160}
            height={60}
            className="h-auto w-[clamp(4.5rem,23vw,6rem)] rounded-lg bg-white p-1.5 sm:w-28 md:w-40 md:p-2"
            priority
          />

        </a>

        <div className="hidden items-center gap-6 xl:flex">

          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-300 transition-colors hover:text-violet-400"
            >
              {t(link.name)}
            </a>
          ))}

        </div>

        <div className="flex items-center gap-1 sm:gap-3">

          {whatsapp}
          <LanguageSwitcher />

          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-500 2xl:flex"
          >
            {t("talk")}
            <ArrowUpRight size={17} />
          </a>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="grid size-11 place-items-center rounded-xl border border-white/15 bg-white/5 text-white xl:hidden"
            aria-label={t("toggle")}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>

        </div>

      </nav>

      {isOpen && (
        <div className="absolute inset-x-0 top-full flex max-h-[calc(100dvh-7rem)] flex-col divide-y divide-white/5 overflow-y-auto overscroll-contain border-y border-white/10 bg-[#0D101B] px-5 py-2 shadow-xl xl:hidden">

          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="flex min-h-12 items-center py-2 text-base text-gray-200 hover:text-violet-400"
            >
              {t(link.name)}
            </a>
          ))}

        </div>
      )}

    </header>
  );
}
