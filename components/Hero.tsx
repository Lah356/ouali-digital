"use client";

import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import {
  ArrowUpRight,
  ArrowDown,
  Sparkles,
} from "lucide-react";

export default function Hero() {
  const t = useTranslations("Hero");

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-5rem)] scroll-mt-20 md:min-h-[88svh] md:scroll-mt-28 items-center justify-center overflow-hidden px-4 py-12 sm:px-6 md:py-20"
    >

      {/* Background Effects */}

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:70px_70px]" />

      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[450px] w-[450px] -translate-x-1/2 rounded-full bg-violet-700/20 blur-[140px]" />

      <div className="relative z-10 mx-auto w-full min-w-0 max-w-6xl text-center">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-flex md:mb-8 items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-5 py-3 text-xs tracking-widest text-violet-300"
        >
          <Sparkles size={16} />

          {t("badge")}

        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-balance text-[clamp(1.875rem,8.8vw,5rem)] font-extrabold leading-[1.18] tracking-tight text-white rtl:leading-[1.5] rtl:tracking-normal"
        >

          {t("heading")}

          <span className="mt-2 block bg-gradient-to-r from-violet-500 via-purple-400 to-indigo-400 bg-clip-text text-transparent">

            {t("highlight")}

          </span>

        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mx-auto mt-5 max-w-2xl text-base sm:mt-8 sm:text-lg leading-relaxed text-gray-400 md:text-xl"
        >

          {t("description")}

        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mx-auto mt-7 flex max-w-sm flex-col justify-center gap-3 sm:mt-10 sm:max-w-none sm:flex-row sm:flex-wrap sm:gap-4"
        >

          <a
            href="#contact"
            className="flex items-center justify-center gap-3 rounded-full bg-violet-600 px-5 py-3.5 sm:px-8 sm:py-4 font-semibold text-white transition hover:bg-violet-500 hover:shadow-lg hover:shadow-violet-600/30"
          >

            {t("start")}

            <ArrowUpRight size={20} />

          </a>

          <a
            href="#projects"
            className="rounded-full border border-white/20 px-5 py-3.5 sm:px-8 sm:py-4 font-semibold text-white transition hover:border-violet-500 hover:bg-violet-500/10"
          >

            {t("work")}

          </a>

        </motion.div>

        <div className="mt-9 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs tracking-wide text-gray-400 md:mt-16 md:gap-x-8 md:text-sm">

          <span>{t("design")}</span>

          <span>{t("web")}</span>

          <span>{t("software")}</span>

        </div>

        <a
          href="#services"
          aria-label={t("explore")}
          className="mt-7 inline-flex md:mt-12 rounded-full border border-white/10 p-4 text-violet-400 transition hover:bg-white/5"
        >

          <ArrowDown size={20} />

        </a>

      </div>

    </section>
  );
}