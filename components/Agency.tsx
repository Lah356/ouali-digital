import { useTranslations } from "next-intl";
import { whatsapp } from "@/lib/site";
import {
  ArrowUpRight, CodeXml, Headphones, Languages, Layers, MessageCircle,
  Palette, Plus, Smartphone,
} from "lucide-react";

const strengths = [
  { key: "team", icon: Layers },
  { key: "languages", icon: Languages },
  { key: "support", icon: Headphones },
];

const tools = [
  { key: "web", icon: CodeXml, names: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
  { key: "app", icon: Smartphone, names: ["React Native", "Expo"] },
  { key: "design", icon: Palette, names: ["Photoshop", "Illustrator"] },
];

export function Expertise() {
  const t = useTranslations();
  return (
    <div className="border-t border-white/5 bg-gradient-to-br from-violet-950/30 to-[#090B14] px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <section aria-labelledby="why">
          <h2 id="why" className="scroll-mt-28 text-3xl font-bold md:text-5xl">
            {t("Agency.why")}
          </h2>
          <ul className="mt-9 space-y-7">
            {strengths.map(({ key, icon: Icon }) => (
              <li key={key} className="flex gap-4">
                <Icon aria-hidden className="size-12 shrink-0 rounded-2xl bg-violet-500/10 p-3 text-violet-300" />
                <div>
                  <h3 className="text-lg font-semibold">{t("Agency." + key)}</h3>
                  <p className="mt-1 leading-relaxed text-gray-400">{t("Agency." + key + "Text")}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="technologies" className="rounded-3xl border border-white/10 bg-[#141724] p-5 sm:p-9">
          <h2 id="technologies" className="scroll-mt-28 text-2xl font-bold md:text-3xl">
            {t("Agency.tools")}
          </h2>
          {tools.map(({ key, icon: Icon, names }) => (
            <div key={key} className="mt-6 border-t border-white/10 pt-5">
              <h3 className="flex items-center gap-3 font-semibold text-violet-300">
                <Icon size={20} aria-hidden />{t("Services.items." + key + ".title")}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {names.map(name => (
                  <li key={name} dir="ltr" className="rounded-lg bg-white/5 px-3 py-2 text-sm text-gray-200">
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}

export function FAQ() {
  const t = useTranslations();
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-20 border-t border-white/5 bg-[#0D101B] px-4 py-16 sm:px-6 md:scroll-mt-28 md:py-24">
      <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[2fr_3fr]">
        <div>
          <h2 id="faq-title" className="text-3xl font-bold md:text-5xl">{t("Agency.faq")}</h2>
          <a href="#contact" className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-violet-300 hover:underline">
            {t("Services.button")} <ArrowUpRight aria-hidden size={19} />
          </a>
        </div>
        <div className="divide-y divide-white/10 border-y border-white/10">
          {["quote", "cost", "time", "remote", "after"].map(key => (
            <details key={key} name="questions" className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-semibold hover:text-violet-300 [&::-webkit-details-marker]:hidden">
                {t("Agency." + key)}
                <Plus aria-hidden className="shrink-0 text-violet-400 motion-safe:transition-transform group-open:rotate-45" />
              </summary>
              <p className="max-w-prose pb-6 leading-7 text-gray-300">
                {t("Agency." + key + "Answer", {
                  pro: t("Pricing.professional"), business: t("Pricing.business"),
                })}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhatsApp({ compact = false }: { compact?: boolean }) {
  const t = useTranslations("Agency");

  return (
    <a
      href={`${whatsapp}?text=${encodeURIComponent(t("message"))}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("chat")}
      title={t("chat")}
      className={`items-center justify-center gap-2 rounded-full bg-[#25D366] text-[#06291a] shadow-lg ring-1 ring-white/20 hover:bg-emerald-300 ${
        compact
          ? "flex size-11 lg:hidden"
          : "whatsapp-link fixed right-6 bottom-6 z-40 hidden min-h-12 px-5 lg:flex"
      }`}
    >
      <MessageCircle aria-hidden size={25} />
      {!compact && <span className="font-bold">WhatsApp</span>}
    </a>
  );
}
