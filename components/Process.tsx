"use client";

import { useTranslations } from "next-intl";
import { motion } from "motion/react";
import {
  MessagesSquare,
  PenTool,
  Code2,
  Rocket,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessagesSquare,
    title: "discovery",
  },
  {
    number: "02",
    icon: PenTool,
    title: "design",
  },
  {
    number: "03",
    icon: Code2,
    title: "development",
  },
  {
    number: "04",
    icon: Rocket,
    title: "launch",
  },
];

export default function Process() {
  const t = useTranslations();

  return (
    <section className="border-t border-white/5 bg-[#090B14] px-4 py-16 sm:px-6 md:py-24 xl:py-32">

      <div className="mx-auto max-w-7xl">

        <div className="mb-16 text-center">

          <span className="text-sm font-semibold tracking-[0.3em] text-violet-400">
            {t("Process.badge")}
          </span>

          <h2 className="mt-5 text-[clamp(1.75rem,8vw,2.25rem)] font-bold text-white md:text-6xl">
            {t("Process.heading")}{" "}
            <span className="text-violet-500">
              {t("Process.highlight")}
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400">
            {t("Process.description")}
          </p>

        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.article
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.15,
                }}
                className="relative rounded-3xl border border-white/10 bg-[#141724] p-5 sm:p-8 transition hover:border-violet-500/50"
              >

                <span className="absolute end-6 top-5 text-5xl font-bold text-white/5">
                  {step.number}
                </span>

                <div className="mb-7 inline-flex rounded-2xl bg-violet-500/10 p-4 text-violet-400">
                  <Icon size={32} />
                </div>

                <h3 className="text-2xl font-bold text-white">
                  {t("Process." + step.title)}
                </h3>

                <p className="mt-4 leading-relaxed text-gray-400">
                  {t("Process." + step.title + "Text")}
                </p>

              </motion.article>
            );
          })}

        </div>

      </div>

    </section>
  );
}