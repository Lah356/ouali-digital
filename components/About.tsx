"use client";

import { useTranslations } from "next-intl";
import { motion } from "motion/react";
import {
  Target,
  Lightbulb,
  ShieldCheck,
  Globe2,
  ArrowUpRight,
} from "lucide-react";

const values = [
  {
    icon: Lightbulb,
    title: "creativity",
  },
  {
    icon: Target,
    title: "quality",
  },
  {
    icon: ShieldCheck,
    title: "trust",
  },
  {
    icon: Globe2,
    title: "vision",
  },
];

export default function About() {
  const t = useTranslations();

  return (
    <section
      id="about"
      className="scroll-mt-20 md:scroll-mt-28 border-t border-white/5 bg-[#0D101B] px-4 py-16 sm:px-6 md:py-24 xl:py-32"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">

        {/* Company presentation */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-sm font-semibold tracking-[0.3em] text-violet-400">
            {t("About.badge")}
          </span>

          <h2 className="mt-6 text-[clamp(1.75rem,8vw,2.25rem)] font-bold leading-tight text-white md:text-6xl">
            {t("About.heading")}
            <span className="block text-violet-500">
              {t("About.highlight")}
            </span>
          </h2>

          <p className="mt-7 text-lg leading-relaxed text-gray-400">
            {t("About.intro")}
          </p>

          <p className="mt-5 leading-relaxed text-gray-400">
            {t("About.mission")}
          </p>

          {/* Founder */}

          <div className="mt-10 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 sm:gap-5 sm:p-6">

            <div className="flex size-12 sm:size-16 shrink-0 items-center justify-center rounded-2xl bg-violet-600 text-2xl font-bold text-white">
              LO
            </div>

            <div>
              <h3 className="text-xl font-bold text-white">
                Lahcen Ouali
              </h3>

              <p className="mt-1 text-sm text-violet-400">
                {t("About.founder")}
              </p>

              <p className="mt-2 text-sm text-gray-400">
                {t("About.role")}
              </p>
            </div>

          </div>

          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-violet-600 px-7 py-4 font-semibold text-white transition hover:bg-violet-500"
          >
            {t("About.work")}
            <ArrowUpRight size={20} />
          </a>

        </motion.div>

        {/* Company values */}

        <div className="grid gap-5 sm:grid-cols-2">

          {values.map((value, index) => {
            const Icon = value.icon;

            return (
              <motion.article
                key={value.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="group rounded-3xl border border-white/10 bg-[#141724] p-7 transition hover:border-violet-500/50"
              >

                <div className="mb-6 inline-flex rounded-xl bg-violet-500/10 p-4 text-violet-400">
                  <Icon size={30} />
                </div>

                <h3 className="text-xl font-bold text-white">
                  {t("About." + value.title)}
                </h3>

                <p className="mt-3 leading-relaxed text-gray-400">
                  {t("About." + value.title + "Text")}
                </p>

              </motion.article>
            );
          })}

        </div>

      </div>
    </section>
  );
}