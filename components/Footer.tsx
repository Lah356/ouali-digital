import { useTranslations } from "next-intl";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import {
  ArrowUpRight,
  ArrowUp,
  MapPin,
  Globe,
} from "lucide-react";

const companyLinks = [
  { name: "home", href: "#home" },
  { name: "about", href: "#about" },
  { name: "projects", href: "#projects" },
  { name: "pricing", href: "#pricing" },
  { name: "faq", href: "#faq" },
  { name: "contact", href: "#contact" },
];

const serviceLinks = [
  "Services.items.design.title",
  "Services.items.web.title",
  "Services.items.app.title",
  "Services.items.software.title",
  "Services.items.products.title",
  "Services.items.support.title",
];

export default function Footer() {
  const t = useTranslations();

  return (
    <footer className="border-t border-white/10 bg-[#070911] px-4 pt-12 sm:px-6 sm:pt-16">

      <div className="mx-auto max-w-7xl">

        {/* Call To Action */}

        <div className="mb-16 flex flex-col items-start justify-between gap-8 rounded-3xl border border-violet-500/20 bg-violet-500/5 p-5 sm:p-8 md:flex-row md:items-center md:p-12">

          <div>
            <h2 className="text-3xl font-bold text-white md:text-5xl">
              {t("Footer.heading")}{" "}
              <span className="text-violet-500">
                {t("Footer.highlight")}
              </span>
            </h2>

            <p className="mt-4 text-gray-400">
              {t("Footer.intro")}
            </p>
          </div>

          <a
            href="#contact"
            className="flex max-w-full shrink-0 items-center justify-center gap-3 rounded-full bg-violet-600 px-5 sm:px-8 py-4 font-semibold text-white transition hover:bg-violet-500"
          >
            {t("Navbar.talk")}
            <ArrowUpRight size={20} />
          </a>

        </div>

        {/* Footer Grid */}

        <div className="grid gap-12 pb-16 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}

          <div>

            <a href="#home">
              <Image
                src="/images/logo.png"
                alt="Ouali Digital Solutions"
                width={180}
                height={80}
                className="h-auto w-40 rounded-lg bg-white p-3"
              />
            </a>

            <p className="mt-6 text-sm leading-relaxed text-gray-400">
              {t("Footer.brand")}
            </p>

            <p className="mt-5 font-semibold text-violet-400">
              {t("Footer.slogan")}
            </p>

          </div>

          {/* Company */}

          <div>

            <h3 className="mb-6 text-lg font-bold text-white">
              {t("Footer.company")}
            </h3>

            <ul className="space-y-4">

              {companyLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-400 transition hover:text-violet-400"
                  >
                    {t("Navbar." + link.name)}
                  </a>
                </li>
              ))}

            </ul>

          </div>

          {/* Services */}

          <div>

            <h3 className="mb-6 text-lg font-bold text-white">
              {t("Navbar.services")}
            </h3>

            <ul className="space-y-4">

              {serviceLinks.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-sm text-gray-400 transition hover:text-violet-400"
                  >
                    {t(service)}
                  </a>
                </li>
              ))}

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="mb-6 text-lg font-bold text-white">
              {t("Footer.touch")}
            </h3>

            <div className="space-y-5">

              <div className="flex items-center gap-3 text-sm text-gray-400">
                <MapPin
                  size={20}
                  className="text-violet-400"
                />
                {t("Footer.country")}
              </div>

              <div className="flex items-center gap-3 text-sm text-gray-400">
                <Globe
                  size={20}
                  className="text-violet-400"
                />
                {t("Contact.worldwide")}
              </div>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-violet-400 hover:text-white"
              >
                {t("Navbar.contact")}
                <ArrowUpRight size={18} />
              </a>

            </div>

          </div>

        </div>

        {/* Copyright */}
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 pb-6 text-sm text-gray-300">
          <Link href="/privacy" className="hover:underline">{t("Legal.privacy")}</Link>
          <Link href="/terms" className="hover:underline">{t("Legal.terms")}</Link>
        </div>

        <div className="flex flex-col items-center justify-between gap-5 text-center md:text-start border-t border-white/10 py-7 md:flex-row">

          <p className="text-center text-sm text-gray-500">
            © {new Date().getFullYear()} OUALI DIGITAL
            SOLUTIONS. {t("Footer.rights")}
          </p>

          <p className="text-sm text-gray-500">
            {t("Footer.founder")}{" "}
            <span className="text-violet-400">
              Lahcen Ouali
            </span>
          </p>

          <a
            href="#home"
            aria-label={t("Footer.top")}
            className="rounded-full border border-white/10 p-3 text-violet-400 transition hover:border-violet-500 hover:bg-violet-600 hover:text-white"
          >
            <ArrowUp size={22} />
          </a>

        </div>

      </div>

    </footer>
  );
}
