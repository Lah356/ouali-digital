"use client";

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
    title: "Creativity",
    description: "Original ideas and meaningful design.",
  },
  {
    icon: Target,
    title: "Quality",
    description: "Attention to detail in every project.",
  },
  {
    icon: ShieldCheck,
    title: "Trust",
    description: "Transparent and reliable communication.",
  },
  {
    icon: Globe2,
    title: "Global Vision",
    description: "Digital solutions beyond borders.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-28 border-t border-white/5 bg-[#0D101B] px-6 py-24 md:py-32"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

        {/* Company presentation */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-sm font-semibold tracking-[0.3em] text-violet-400">
            ABOUT US
          </span>

          <h2 className="mt-6 text-4xl font-bold leading-tight text-white md:text-6xl">
            Creativity meets
            <span className="block text-violet-500">
              technology.
            </span>
          </h2>

          <p className="mt-7 text-lg leading-relaxed text-gray-400">
            Ouali Digital Solutions is an independent
            digital agency project based in Morocco,
            focused on graphic design, web development
            and innovative digital solutions.
          </p>

          <p className="mt-5 leading-relaxed text-gray-400">
            Our mission is to transform ideas into
            meaningful digital experiences through
            creativity, technology and continuous
            innovation.
          </p>

          {/* Founder */}

          <div className="mt-10 flex items-center gap-5 rounded-2xl border border-white/10 bg-white/5 p-6">

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-violet-600 text-2xl font-bold text-white">
              LO
            </div>

            <div>
              <h3 className="text-xl font-bold text-white">
                Lahcen Ouali
              </h3>

              <p className="mt-1 text-sm text-violet-400">
                Founder & Digital Creator
              </p>

              <p className="mt-2 text-sm text-gray-400">
                Designer & Aspiring Full Stack Developer
              </p>
            </div>

          </div>

          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-violet-600 px-7 py-4 font-semibold text-white transition hover:bg-violet-500"
          >
            Work With Us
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
                  {value.title}
                </h3>

                <p className="mt-3 leading-relaxed text-gray-400">
                  {value.description}
                </p>

              </motion.article>
            );
          })}

        </div>

      </div>
    </section>
  );
}