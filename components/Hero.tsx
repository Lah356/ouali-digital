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
      className="relative flex min-h-[88vh] items-center justify-center overflow-hidden px-6 py-24"
    >

      {/* Background Effects */}

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:70px_70px]" />

      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[450px] w-[450px] -translate-x-1/2 rounded-full bg-violet-700/20 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-6xl text-center">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-5 py-3 text-xs tracking-widest text-violet-300"
        >
          <Sparkles size={16} />

          {t("badge")}

        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl font-extrabold leading-[1.2] tracking-tight text-white sm:text-6xl lg:text-8xl"
        >

          {t("heading")}

          <span className="mt-3 block bg-gradient-to-r from-violet-500 via-purple-400 to-indigo-400 bg-clip-text text-transparent">

            {t("highlight")}

          </span>

        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-gray-400 md:text-xl"
        >

          {t("description")}

        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >

          <a
            href="#contact"
            className="flex items-center gap-3 rounded-full bg-violet-600 px-8 py-4 font-semibold text-white transition hover:bg-violet-500 hover:shadow-lg hover:shadow-violet-600/30"
          >

            {t("start")}

            <ArrowUpRight size={20} />

          </a>

          <a
            href="#projects"
            className="rounded-full border border-white/20 px-8 py-4 font-semibold text-white transition hover:border-violet-500 hover:bg-violet-500/10"
          >

            {t("work")}

          </a>

        </motion.div>

        <div className="mt-16 flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm tracking-wide text-gray-500">

          <span>{t("design")}</span>

          <span>{t("web")}</span>

          <span>{t("software")}</span>

        </div>

        <a
          href="#services"
          aria-label={t("explore")}
          className="mt-12 inline-flex rounded-full border border-white/10 p-4 text-violet-400 transition hover:bg-white/5"
        >

          <ArrowDown size={20} />

        </a>

      </div>

    </section>
  );
}