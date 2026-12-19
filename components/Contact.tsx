"use client";

import { useTranslations, useFormatter } from "next-intl";
import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import {
  Mail,
  Globe,
  MapPin,
  Send,
  ArrowUpRight,
  CheckCircle2,
  CircleAlert,
} from "lucide-react";

import { budgetValues, services } from "@/lib/contact";
import { Link } from "@/i18n/navigation";

const emptyForm = {
  name: "", email: "", phone: "", service: "", budget: "", message: "",
};

type Status = "idle" | "sending" | "sent" | "invalid" | "limited" | "failed" | "unavailable";

export default function Contact() {
  const t = useTranslations();
  const format = useFormatter();

  const mad = (amount: number) => format.number(amount) + " MAD";
  const budgets = [
    t("Contact.under", { amount: mad(1000) }),
    ...[[1000, 3000], [3000, 5000], [5000, 10000]].map(
      ([min, max]) => format.number(min) + " – " + mad(max)
    ),
    t("Contact.over", { amount: mad(10000) }),
    t("Contact.unsure"),
  ];
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState(emptyForm);

  const inputClass =
    "min-w-0 w-full max-w-full rounded-xl border border-white/10 bg-[#0D101B] px-4 py-4 text-white outline-none transition placeholder:text-gray-600 focus:border-violet-500";

  function updateField(
    field: keyof typeof form,
    value: string
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setStatus("idle");
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;

    const element = e.currentTarget;
    const fields = new FormData(element);
    const website = fields.get("website");
    const consent = fields.has("consent");
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, website, consent }),
        signal: AbortSignal.timeout(15000),
      });
      if (response.ok && (await response.json()).sent === true) {
        setForm(emptyForm);
        element.reset();
        setStatus("sent");
      } else if (response.status === 429) {
        setStatus("limited");
      } else if (response.status === 503) {
        setStatus("unavailable");
      } else if (response.status === 400) {
        setStatus("invalid");
      } else {
        setStatus("failed");
      }
    } catch {
      setStatus("failed");
    }
  }

  return (
    <section
      id="contact"
      className="scroll-mt-20 md:scroll-mt-28 border-t border-white/5 bg-[#090B14] px-4 py-16 sm:px-6 md:py-24 xl:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-16">

        {/* Contact information */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >

          <span className="text-sm font-semibold tracking-[0.3em] text-violet-400">
            {t("Contact.badge")}
          </span>

          <h2 className="mt-6 text-[clamp(2rem,6vw,4rem)] font-bold leading-tight text-white">
            {t("Contact.heading")}
            <span className="block text-violet-500">
              {t("Contact.highlight")}
            </span>
          </h2>

          <p className="mt-7 max-w-lg text-lg leading-relaxed text-gray-400">
            {t("Contact.description")}
          </p>

          {/* Contact cards */}

          <div className="mt-12 space-y-5">

            <div className="flex items-center gap-5 rounded-2xl border border-white/10 bg-[#141724] p-5">

              <div className="rounded-xl bg-violet-500/10 p-4 text-violet-400">
                <Mail size={26} />
              </div>

              <div>
                <h3 className="font-bold text-white">
                  {t("Contact.emailUs")}
                </h3>

                <p className="mt-1 text-sm text-gray-400">
                  {t("Contact.soon")}
                </p>
              </div>

            </div>

            <div className="flex items-center gap-5 rounded-2xl border border-white/10 bg-[#141724] p-5">

              <div className="rounded-xl bg-violet-500/10 p-4 text-violet-400">
                <MapPin size={26} />
              </div>

              <div>
                <h3 className="font-bold text-white">
                  {t("Contact.location")}
                </h3>

                <p className="mt-1 text-sm text-gray-400">
                  {t("Contact.remote")}
                </p>
              </div>

            </div>

            <div className="flex items-center gap-5 rounded-2xl border border-white/10 bg-[#141724] p-5">

              <div className="rounded-xl bg-violet-500/10 p-4 text-violet-400">
                <Globe size={26} />
              </div>

              <div>
                <h3 className="font-bold text-white">
                  {t("Contact.worldwide")}
                </h3>

                <p className="mt-1 text-sm text-gray-400">
                  {t("Contact.global")}
                </p>
              </div>

            </div>

          </div>

          <a
            href="#projects"
            className="mt-9 inline-flex items-center gap-2 font-semibold text-violet-400 hover:text-white"
          >
            {t("Contact.explore")}
            <ArrowUpRight size={20} />
          </a>

        </motion.div>

        {/* Contact form */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl border border-white/10 bg-[#141724] min-w-0 p-4 sm:p-6 md:p-10"
        >

          <h3 className="text-3xl font-bold text-white">
            {t("Contact.quote")}
          </h3>

          <p className="mt-3 text-gray-400">
            {t("Contact.intro")}
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-8"
            aria-busy={status === "sending"}
          >
            <input hidden name="website" autoComplete="off" tabIndex={-1} />
            <fieldset disabled={status === "sending"} className="min-w-0 space-y-6 disabled:opacity-70">

              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm text-gray-300"
                >
                  {t("Contact.name")} *
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  maxLength={100}
                  value={form.name}
                  onChange={(e) =>
                    updateField("name", e.target.value)
                  }
                  placeholder={t("Contact.nameHint")}
                  className={inputClass}
                />
              </div>

              <div className="grid gap-5 md:grid-cols-2">

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm text-gray-300"
                  >
                    {t("Contact.email")} *
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    maxLength={254}
                    value={form.email}
                    onChange={(e) =>
                      updateField("email", e.target.value)
                    }
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm text-gray-300"
                  >
                    {t("Contact.phone")}
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    dir="ltr"
                    maxLength={30}
                    value={form.phone}
                    onChange={(e) =>
                      updateField("phone", e.target.value)
                    }
                    placeholder="+212 ..."
                    className={inputClass}
                  />
                </div>

              </div>

              <div>
                <label
                  htmlFor="service"
                  className="mb-2 block text-sm text-gray-300"
                >
                  {t("Contact.service")} *
                </label>

                <select
                  id="service"
                  name="service"
                  required
                  value={form.service}
                  onChange={(e) =>
                    updateField("service", e.target.value)
                  }
                  className={inputClass}
                >
                  <option value="">
                    {t("Contact.selectService")}
                  </option>

                  {services.map((service) => (
                    <option key={service} value={service}>
                      {t(service)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="budget"
                  className="mb-2 block text-sm text-gray-300"
                >
                  {t("Contact.budget")}
                </label>

                <select
                  id="budget"
                  name="budget"
                  value={form.budget}
                  onChange={(e) =>
                    updateField("budget", e.target.value)
                  }
                  className={inputClass}
                >
                  <option value="">
                    {t("Contact.selectBudget")}
                  </option>

                  {budgets.map((budget, index) => (
                    <option key={budgetValues[index]} value={budgetValues[index]}>
                      {budget}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm text-gray-300"
                >
                  {t("Contact.details")} *
                </label>

                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  minLength={10}
                  maxLength={5000}
                  value={form.message}
                  onChange={(e) =>
                    updateField("message", e.target.value)
                  }
                  placeholder={t("Contact.message")}
                  className={inputClass}
                />
              </div>

              <div className="space-y-2 text-sm leading-relaxed text-gray-300">
                <Link href="/privacy" target="_blank" rel="noopener noreferrer" className="text-violet-300 underline">
                  {t("Legal.privacy")}
                </Link>
                <label className="flex cursor-pointer items-start gap-3 py-2">
                  <input name="consent" type="checkbox" required className="mt-1 size-5 shrink-0 accent-violet-600" />
                  {t("Legal.consent")}
                </label>
              </div>
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-violet-600 px-6 py-4 font-bold text-white transition hover:bg-violet-500"
              >
                {t(status === "sending" ? "Contact.sending" : "Contact.send")}
                <Send size={20} />
              </button>
            </fieldset>
            {status !== "idle" && status !== "sending" && (
              <div
                role={status === "sent" ? "status" : "alert"}
                className={`mt-6 flex items-start gap-3 rounded-xl border p-4 text-sm ${
                  status === "sent"
                    ? "border-emerald-500/30 text-emerald-300"
                    : "border-rose-500/30 text-rose-300"
                }`}
              >
                {status === "sent" ? <CheckCircle2 className="shrink-0" /> : <CircleAlert className="shrink-0" />}
                {t("Contact." + status)}
              </div>
            )}
          </form>

        </motion.div>

      </div>
    </section>
  );
}
