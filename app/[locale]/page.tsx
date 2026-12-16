import Navbar from "../../components/Navbar";
import Hero from "../../components/Hero";
import Services from "../../components/Services";
import Projects from "../../components/Projects";
import About from "../../components/About";
import Process from "../../components/Process";
import Pricing from "../../components/Pricing";
import Contact from "../../components/Contact";
import Footer from "../../components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#090B14] text-white">

      <Navbar />

      <main>

        <Hero />

        <Services />

        <Projects />

        <About />

        <Process />

        <Pricing />

        <Contact />

      </main>

      <Footer />

    </div>
  );
}