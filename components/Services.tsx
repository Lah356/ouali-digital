"use client";

import { motion } from "motion/react";
import { useTranslations } from "next-intl";

import {
  Palette,
  Code2,
  Smartphone,
  Database,
  ShoppingBag,
  Settings,
  ArrowUpRight,
} from "lucide-react";

const services = [
  { number: "01", key: "design", icon: Palette },
  { number: "02", key: "web", icon: Code2 },
  { number: "03", key: "app", icon: Smartphone },
  { number: "04", key: "software", icon: Database },
  { number: "05", key: "products", icon: ShoppingBag },
  { number: "06", key: "support", icon: Settings },
];

export default function Services() {
  const t = useTranslations("Services");

  return (
    <section
      id="services"
      className="scroll-mt-20 md:scroll-mt-28 border-t border-white/5 bg-[#0D101B] px-4 py-16 sm:px-6 md:py-24 xl:py-32"
    >
      <div className="mx-auto max-w-7xl">

        <div className="mb-16 text-center">

          <span className="text-sm font-semibold tracking-widest text-violet-400">
            {t("badge")}
          </span>

          <h2 className="mt-5 text-[clamp(1.75rem,8vw,2.25rem)] font-bold text-white md:text-6xl">
            {t("heading")}{" "}

            <span className="text-violet-500">
              {t("highlight")}
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-400">
            {t("description")}
          </p>

        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                key={service.key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#141724] p-5 sm:p-8 transition-all duration-300 hover:-translate-y-2 hover:border-violet-500/50 hover:shadow-xl hover:shadow-violet-500/10"
              >

                <div className="mb-8 flex items-center justify-between">

                  <div className="rounded-2xl bg-violet-500/10 p-4 text-violet-400 transition-colors group-hover:bg-violet-600 group-hover:text-white">
                    <Icon size={32} />
                  </div>

                  <span className="text-3xl font-bold text-white/10">
                    {service.number}
                  </span>

                </div>

                <h3 className="mb-4 text-2xl font-bold text-white">
                  {t(`items.${service.key}.title`)}
                </h3>

                <p className="mb-6 leading-relaxed text-gray-400">
                  {t(`items.${service.key}.description`)}
                </p>

                <div className="mb-8 flex flex-wrap gap-2">

                  {[0, 1, 2].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-300"
                    >
                      {t(`items.${service.key}.tag${tag}`)}
                    </span>
                  ))}

                </div>

                <a
                  href="#contact"
                  className="mt-auto flex items-center gap-2 border-t border-white/10 pt-6 text-sm font-semibold text-violet-400 transition hover:text-white"
                >
                  {t("button")}
                  <ArrowUpRight size={18} />
                </a>

              </motion.article>
            );
          })}

        </div>
      </div>
    </section>
  );
}