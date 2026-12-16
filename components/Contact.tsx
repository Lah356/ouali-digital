"use client";

import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import {
  Mail,
  Globe,
  MapPin,
  Send,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const services = [
  "Graphic Design",
  "Web Development",
  "App Development",
  "Software Solutions",
  "Digital Products",
  "Technical Support",
  "Other",
];

const budgets = [
  "Under 1,000 MAD",
  "1,000 - 3,000 MAD",
  "3,000 - 5,000 MAD",
  "5,000 - 10,000 MAD",
  "10,000+ MAD",
  "Not sure yet",
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    budget: "",
    message: "",
  });

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-[#0D101B] px-4 py-4 text-white outline-none transition placeholder:text-gray-600 focus:border-violet-500";

  function updateField(
    field: keyof typeof form,
    value: string
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setSubmitted(false);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Temporary validation mode.
    // Backend integration will be added later.

    setSubmitted(true);
  }

  return (
    <section
      id="contact"
      className="scroll-mt-28 border-t border-white/5 bg-[#090B14] px-6 py-24 md:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2">

        {/* Contact information */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >

          <span className="text-sm font-semibold tracking-[0.3em] text-violet-400">
            LET'S WORK TOGETHER
          </span>

          <h2 className="mt-6 text-5xl font-bold leading-tight text-white md:text-7xl">
            Have a project
            <span className="block text-violet-500">
              in mind?
            </span>
          </h2>

          <p className="mt-7 max-w-lg text-lg leading-relaxed text-gray-400">
            Tell us about your vision. Together,
            we can create meaningful digital
            experiences for your business.
          </p>

          {/* Contact cards */}

          <div className="mt-12 space-y-5">

            <div className="flex items-center gap-5 rounded-2xl border border-white/10 bg-[#141724] p-5">

              <div className="rounded-xl bg-violet-500/10 p-4 text-violet-400">
                <Mail size={26} />
              </div>

              <div>
                <h3 className="font-bold text-white">
                  Email Us
                </h3>

                <p className="mt-1 text-sm text-gray-400">
                  Professional email coming soon
                </p>
              </div>

            </div>

            <div className="flex items-center gap-5 rounded-2xl border border-white/10 bg-[#141724] p-5">

              <div className="rounded-xl bg-violet-500/10 p-4 text-violet-400">
                <MapPin size={26} />
              </div>

              <div>
                <h3 className="font-bold text-white">
                  Based in Morocco
                </h3>

                <p className="mt-1 text-sm text-gray-400">
                  Available for remote projects
                </p>
              </div>

            </div>

            <div className="flex items-center gap-5 rounded-2xl border border-white/10 bg-[#141724] p-5">

              <div className="rounded-xl bg-violet-500/10 p-4 text-violet-400">
                <Globe size={26} />
              </div>

              <div>
                <h3 className="font-bold text-white">
                  Worldwide Services
                </h3>

                <p className="mt-1 text-sm text-gray-400">
                  Digital solutions beyond borders
                </p>
              </div>

            </div>

          </div>

          <a
            href="#projects"
            className="mt-9 inline-flex items-center gap-2 font-semibold text-violet-400 hover:text-white"
          >
            Explore our previous work
            <ArrowUpRight size={20} />
          </a>

        </motion.div>

        {/* Contact form */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl border border-white/10 bg-[#141724] p-6 md:p-10"
        >

          <h3 className="text-3xl font-bold text-white">
            Request a Quote
          </h3>

          <p className="mt-3 text-gray-400">
            Fill in the details about your project.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-6"
          >

            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm text-gray-300"
              >
                Full Name *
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
                placeholder="Your full name"
                className={inputClass}
              />
            </div>

            <div className="grid gap-5 md:grid-cols-2">

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm text-gray-300"
                >
                  Email *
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
                  Phone Number
                </label>

                <input
                  id="phone"
                  name="phone"
                  type="tel"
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
                Service Required *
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
                  Select a service
                </option>

                {services.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="budget"
                className="mb-2 block text-sm text-gray-300"
              >
                Estimated Budget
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
                  Select your budget
                </option>

                {budgets.map((budget) => (
                  <option key={budget} value={budget}>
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
                Project Details *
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
                placeholder="Tell us about your project..."
                className={inputClass}
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-violet-600 px-6 py-4 font-bold text-white transition hover:bg-violet-500"
            >
              Send Project Request
              <Send size={20} />
            </button>

            {submitted && (
              <div
                role="status"
                className="flex items-start gap-3 rounded-xl border border-violet-500/30 bg-violet-500/10 p-4 text-violet-300"
              >
                <CheckCircle2
                  size={22}
                  className="shrink-0"
                />

                <p className="text-sm">
                  Form validated successfully.
                  This is a preview. Your request
                  has not been sent yet.
                </p>
              </div>
            )}

          </form>

        </motion.div>

      </div>
    </section>
  );
}