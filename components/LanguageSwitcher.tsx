"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "../i18n/navigation";
import { routing } from "../i18n/routing";
import { Globe } from "lucide-react";

const languages = {
  en: "English",
  ar: "العربية",
  fr: "Français",
  es: "Español",
  de: "Deutsch",
  it: "Italiano",
  pt: "Português",
  zh: "中文",
  ja: "日本語",
  ko: "한국어",
  tr: "Türkçe",
  ru: "Русский",
};

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  return (
    <div className="flex items-center gap-3">
      <Globe size={20} color="#A78BFA" />

      <select
        value={locale}
        onChange={(e) =>
          router.replace(pathname, {
            locale: e.target.value,
          })
        }
        className="rounded-lg border border-white/20 bg-[#111827] px-4 py-3 text-white"
      >
        {routing.locales.map((lang) => (
          <option key={lang} value={lang}>
            {languages[lang]}
          </option>
        ))}
      </select>
    </div>
  );
}