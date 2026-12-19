import Navbar from "../../components/Navbar";
import Hero from "../../components/Hero";
import Services from "../../components/Services";
import Projects from "../../components/Projects";
import About from "../../components/About";
import Process from "../../components/Process";
import Pricing from "../../components/Pricing";
import Contact from "../../components/Contact";
import Footer from "../../components/Footer";
import { Expertise, FAQ, WhatsApp } from "../../components/Agency";

import { pageMetadata } from "@/lib/metadata";
import { brand, origin, phone } from "@/lib/site";
import { routing } from "@/i18n/routing";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  return pageMetadata((await params).locale, "");
}

export default function Home() {
  const agency = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: brand,
    alternateName: "ODS",
    url: origin,
    logo: origin ? origin + "/images/logo.png" : undefined,
    telephone: phone,
    founder: { "@type": "Person", name: "Lahcen Ouali" },
    address: { "@type": "PostalAddress", addressCountry: "MA" },
    contactPoint: { "@type": "ContactPoint", contactType: "sales", telephone: phone, availableLanguage: routing.locales },
  };
  return (
    <div className="min-h-screen bg-[#090B14] text-white">

      <Navbar whatsapp={<WhatsApp compact />} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(agency).replace(/</g, "\\u003c"),
      }} />

      <main>

        <Hero />

        <Services />

        <Projects />

        <About />

        <Expertise />

        <Process />

        <Pricing />

        <FAQ />

        <Contact />

      </main>

      <Footer />
      <WhatsApp />

    </div>
  );
}
