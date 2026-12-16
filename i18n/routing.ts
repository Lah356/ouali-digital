import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: [
    "en",
    "ar",
    "fr",
    "es",
    "de",
    "it",
    "pt",
    "zh",
    "ja",
    "ko",
    "tr",
    "ru",
  ],

  defaultLocale: "en",

  localePrefix: "always",
});