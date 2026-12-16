import Image from "next/image";
import {
  ArrowUpRight,
  ArrowUp,
  MapPin,
  Globe,
} from "lucide-react";

const companyLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Pricing", href: "#pricing" },
  { name: "Contact", href: "#contact" },
];

const serviceLinks = [
  "Graphic Design",
  "Web Development",
  "App Development",
  "Software Solutions",
  "Digital Products",
  "Technical Support",
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#070911] px-6 pt-16">

      <div className="mx-auto max-w-7xl">

        {/* Call To Action */}

        <div className="mb-16 flex flex-col items-start justify-between gap-8 rounded-3xl border border-violet-500/20 bg-violet-500/5 p-8 md:flex-row md:items-center md:p-12">

          <div>
            <h2 className="text-3xl font-bold text-white md:text-5xl">
              Ready to build something{" "}
              <span className="text-violet-500">
                great?
              </span>
            </h2>

            <p className="mt-4 text-gray-400">
              Let's turn your ideas into reality.
            </p>
          </div>

          <a
            href="#contact"
            className="flex shrink-0 items-center gap-3 rounded-full bg-violet-600 px-8 py-4 font-semibold text-white transition hover:bg-violet-500"
          >
            Let's Talk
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
              An independent digital agency project
              focused on creative design, web development
              and innovative digital solutions.
            </p>

            <p className="mt-5 font-semibold text-violet-400">
              Design. Develop. Innovate.
            </p>

          </div>

          {/* Company */}

          <div>

            <h3 className="mb-6 text-lg font-bold text-white">
              Company
            </h3>

            <ul className="space-y-4">

              {companyLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-400 transition hover:text-violet-400"
                  >
                    {link.name}
                  </a>
                </li>
              ))}

            </ul>

          </div>

          {/* Services */}

          <div>

            <h3 className="mb-6 text-lg font-bold text-white">
              Services
            </h3>

            <ul className="space-y-4">

              {serviceLinks.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-sm text-gray-400 transition hover:text-violet-400"
                  >
                    {service}
                  </a>
                </li>
              ))}

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="mb-6 text-lg font-bold text-white">
              Get in Touch
            </h3>

            <div className="space-y-5">

              <div className="flex items-center gap-3 text-sm text-gray-400">
                <MapPin
                  size={20}
                  className="text-violet-400"
                />
                Morocco
              </div>

              <div className="flex items-center gap-3 text-sm text-gray-400">
                <Globe
                  size={20}
                  className="text-violet-400"
                />
                Worldwide Services
              </div>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-violet-400 hover:text-white"
              >
                Contact Us
                <ArrowUpRight size={18} />
              </a>

            </div>

          </div>

        </div>

        {/* Copyright */}

        <div className="flex flex-col items-center justify-between gap-5 border-t border-white/10 py-7 md:flex-row">

          <p className="text-center text-sm text-gray-500">
            © {new Date().getFullYear()} OUALI DIGITAL
            SOLUTIONS. All rights reserved.
          </p>

          <p className="text-sm text-gray-500">
            Founded by{" "}
            <span className="text-violet-400">
              Lahcen Ouali
            </span>
          </p>

          <a
            href="#home"
            aria-label="Back to top"
            className="rounded-full border border-white/10 p-3 text-violet-400 transition hover:border-violet-500 hover:bg-violet-600 hover:text-white"
          >
            <ArrowUp size={22} />
          </a>

        </div>

      </div>

    </footer>
  );
}