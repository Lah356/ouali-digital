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
  { name: "contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const t = useTranslations("Navbar");

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#090B14]/90 backdrop-blur-xl">

      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-5">

        <a href="#home" className="flex shrink-0 items-center">

          <Image
            src="/images/logo.png"
            alt="Ouali Digital Solutions"
            width={160}
            height={60}
            className="h-auto w-28 rounded-lg bg-white p-2 md:w-40"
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

        <div className="flex items-center gap-3">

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
            className="text-white xl:hidden"
            aria-label={t("toggle")}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>

        </div>

      </nav>

      {isOpen && (
        <div className="flex flex-col gap-5 border-t border-white/10 px-6 py-6 xl:hidden">

          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-lg text-gray-300 hover:text-violet-400"
            >
              {t(link.name)}
            </a>
          ))}

        </div>
      )}

    </header>
  );
}