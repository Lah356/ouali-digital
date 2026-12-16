"use client";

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
    name: "Starter",
    icon: Zap,
    description: "For individuals and small businesses.",
    prices: {
      MAD: 800,
      USD: 85,
      EUR: 80,
    },
    popular: false,
    features: [
      "Landing Page",
      "Responsive Design",
      "Basic SEO",
      "Contact Section",
      "2 Revisions",
    ],
  },
  {
    name: "Professional",
    icon: Layers,
    description: "For growing businesses.",
    prices: {
      MAD: 2500,
      USD: 265,
      EUR: 245,
    },
    popular: true,
    features: [
      "Up to 5 Pages",
      "Custom UI Design",
      "Advanced SEO Setup",
      "Multilingual Support",
      "Contact Form",
      "30 Days Support",
    ],
  },
  {
    name: "Business",
    icon: Rocket,
    description: "For advanced digital projects.",
    prices: {
      MAD: 5000,
      USD: 530,
      EUR: 490,
    },
    popular: false,
    features: [
      "Custom Web Application",
      "Database Integration",
      "Admin Dashboard",
      "Authentication System",
      "Custom Features",
      "60 Days Support",
    ],
  },
];

export default function Pricing() {
  const [currency, setCurrency] =
    useState<Currency>("MAD");

  return (
    <section
      id="pricing"
      className="scroll-mt-28 border-t border-white/5 bg-[#0D101B] px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}

        <div className="mb-12 text-center">

          <span className="text-sm font-semibold tracking-[0.3em] text-violet-400">
            FLEXIBLE PRICING
          </span>

          <h2 className="mt-5 text-4xl font-bold text-white md:text-6xl">
            Invest in your{" "}
            <span className="text-violet-500">
              digital future.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400">
            Flexible digital solutions designed
            for different business needs.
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
                className={`rounded-full px-6 py-3 text-sm font-semibold transition ${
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
                className={`relative flex flex-col rounded-3xl border bg-[#141724] p-8 transition-all hover:-translate-y-2 ${
                  plan.popular
                    ? "border-violet-500 shadow-xl shadow-violet-500/10"
                    : "border-white/10 hover:border-violet-500/50"
                }`}
              >

                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-violet-600 px-5 py-2 text-xs font-bold text-white">
                    RECOMMENDED
                  </div>
                )}

                <div className="mb-7 inline-flex w-fit rounded-2xl bg-violet-500/10 p-4 text-violet-400">
                  <Icon size={32} />
                </div>

                <h3 className="text-2xl font-bold text-white">
                  {plan.name}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-gray-400">
                  {plan.description}
                </p>

                <div className="my-8">

                  <p className="mb-2 text-sm text-gray-500">
                    Starting from
                  </p>

                  <span className="text-5xl font-extrabold text-white">
                    {plan.prices[currency].toLocaleString()}
                  </span>

                  <span className="ms-2 text-lg text-violet-400">
                    {currency}
                  </span>

                  <p className="mt-3 text-xs text-gray-500">
                    One-time project price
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
                        {feature}
                      </span>

                    </div>
                  ))}

                </div>

                <a
                  href="#contact"
                  className={`mt-auto flex items-center justify-center gap-3 rounded-full px-6 py-4 font-semibold transition ${
                    plan.popular
                      ? "bg-violet-600 text-white hover:bg-violet-500"
                      : "border border-white/20 text-white hover:border-violet-500 hover:bg-violet-500/10"
                  }`}
                >
                  Request a Quote
                  <ArrowUpRight size={19} />
                </a>

              </motion.article>
            );
          })}

        </div>

        {/* Custom projects */}

        <div className="mt-14 rounded-3xl border border-violet-500/20 bg-violet-500/5 p-8 text-center md:p-12">

          <h3 className="text-2xl font-bold text-white md:text-3xl">
            Need something different?
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-gray-400">
            Graphic design, mobile applications,
            custom software and other digital services
            are available with personalized quotes.
          </p>

          <a
            href="#contact"
            className="mt-7 inline-flex items-center gap-3 font-semibold text-violet-400 transition hover:text-white"
          >
            Let's Discuss Your Project
            <ArrowUpRight size={20} />
          </a>

        </div>

      </div>
    </section>
  );
}