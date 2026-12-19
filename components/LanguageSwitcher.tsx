"use client";

import { useLocale, useTranslations } from "next-intl";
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
  const t = useTranslations("Footer");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  return (
    <div className="flex items-center gap-3">
      <Globe className="hidden sm:block" size={20} color="#A78BFA" />

      <select
        aria-label={t("language")}
        value={locale}
        onChange={(e) =>
          router.replace(pathname, {
            locale: e.target.value,
          })
        }
        className="min-h-11 w-28 rounded-xl border border-white/20 bg-[#111827] px-2 text-base text-white sm:w-auto sm:px-4 sm:py-3"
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