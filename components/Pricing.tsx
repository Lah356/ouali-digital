"use client";

import { useTranslations, useFormatter } from "next-intl";
import { useState } from "react";
import { motion } from "motion/react";
import {
  Check,
  ArrowUpRight,
  Zap,
  Layers,
  Rocket,
} from "lucide-react";

type Currency = "MAD" | "USD" | "EUR";

const currencies: Currency[] = [
  "MAD",
  "USD",
  "EUR",
];

const plans = [
  {
    name: "starter",
    icon: Zap,
    prices: {
      MAD: 800,
      USD: 85,
      EUR: 80,
    },
    popular: false,
    features: [
      "landing",
      "responsive",
      "seo",
      "contact",
      "revisions",
    ],
  },
  {
    name: "professional",
    icon: Layers,
    prices: {
      MAD: 2500,
      USD: 265,
      EUR: 245,
    },
    popular: true,
    features: [
      "pages",
      "ui",
      "advanced",
      "languages",
      "form",
      "month",
    ],
  },
  {
    name: "business",
    icon: Rocket,
    prices: {
      MAD: 5000,
      USD: 530,
      EUR: 490,
    },
    popular: false,
    features: [
      "application",
      "database",
      "dashboard",
      "auth",
      "features",
      "months",
    ],
  },
];

export default function Pricing() {
  const t = useTranslations();
  const format = useFormatter();

  const [currency, setCurrency] =
    useState<Currency>("MAD");

  return (
    <section
      id="pricing"
      className="scroll-mt-20 md:scroll-mt-28 border-t border-white/5 bg-[#0D101B] px-4 py-16 sm:px-6 md:py-24 xl:py-32"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}

        <div className="mb-12 text-center">

          <span className="text-sm font-semibold tracking-[0.3em] text-violet-400">
            {t("Pricing.badge")}
          </span>

          <h2 className="mt-5 text-[clamp(1.75rem,8vw,2.25rem)] font-bold text-white md:text-6xl">
            {t("Pricing.heading")}{" "}
            <span className="text-violet-500">
              {t("Pricing.highlight")}
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400">
            {t("Pricing.description")}
          </p>

        </div>

        {/* Currency switcher */}

        <div className="mb-14 flex justify-center">

          <div className="inline-flex gap-2 rounded-full border border-white/10 bg-white/5 p-2">

            {currencies.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={currency === item}
                onClick={() => setCurrency(item)}
                className={`min-h-11 rounded-full px-4 py-3 sm:px-6 text-sm font-semibold transition ${
                  currency === item
                    ? "bg-violet-600 text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}

          </div>

        </div>

        {/* Pricing cards */}

        <div className="grid items-stretch gap-7 lg:grid-cols-3">

          {plans.map((plan, index) => {
            const Icon = plan.icon;

            return (
              <motion.article
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className={`relative flex flex-col rounded-3xl border bg-[#141724] p-5 sm:p-8 transition-all hover:-translate-y-2 ${
                  plan.popular
                    ? "border-violet-500 shadow-xl shadow-violet-500/10"
                    : "border-white/10 hover:border-violet-500/50"
                }`}
              >

                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-violet-600 px-5 py-2 text-xs font-bold text-white">
                    {t("Pricing.recommended")}
                  </div>
                )}

                <div className="mb-7 inline-flex w-fit rounded-2xl bg-violet-500/10 p-4 text-violet-400">
                  <Icon size={32} />
                </div>

                <h3 className="text-2xl font-bold text-white">
                  {t("Pricing." + plan.name)}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-gray-400">
                  {t("Pricing." + plan.name + "Text")}
                </p>

                <div className="my-8">

                  <p className="mb-2 text-sm text-gray-500">
                    {t("Pricing.from")}
                  </p>

                  <span className="text-4xl font-extrabold sm:text-5xl text-white">
                    {format.number(plan.prices[currency])}
                  </span>

                  <span className="ms-2 text-lg text-violet-400">
                    {currency}
                  </span>

                  <p className="mt-3 text-xs text-gray-500">
                    {t("Pricing.once")}
                  </p>

                </div>

                <div className="mb-8 space-y-5 border-t border-white/10 pt-7">

                  {plan.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-3"
                    >
                      <Check
                        size={18}
                        className="shrink-0 text-violet-400"
                      />

                      <span className="text-sm text-gray-300">
                        {t("Pricing." + feature)}
                      </span>

                    </div>
                  ))}

                </div>

                <a
                  href="#contact"
                  className={`mt-auto flex items-center justify-center gap-2 rounded-full px-3 py-4 text-center sm:px-6 font-semibold transition ${
                    plan.popular
                      ? "bg-violet-600 text-white hover:bg-violet-500"
                      : "border border-white/20 text-white hover:border-violet-500 hover:bg-violet-500/10"
                  }`}
                >
                  {t("Contact.quote")}
                  <ArrowUpRight size={19} />
                </a>

              </motion.article>
            );
          })}

        </div>

        {/* Custom projects */}

        <div className="mt-14 rounded-3xl border border-violet-500/20 bg-violet-500/5 p-5 sm:p-8 text-center md:p-12">

          <h3 className="text-2xl font-bold text-white md:text-3xl">
            {t("Pricing.custom")}
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-gray-400">
            {t("Pricing.extra")}
          </p>

          <a
            href="#contact"
            className="mt-7 inline-flex items-center gap-3 font-semibold text-violet-400 transition hover:text-white"
          >
            {t("Services.button")}
            <ArrowUpRight size={20} />
          </a>

        </div>

      </div>
    </section>
  );
}