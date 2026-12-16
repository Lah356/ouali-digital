"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowUpRight,
  BookOpen,
  Car,
  Package,
  Palette,
  QrCode,
  Calculator,
  X,
} from "lucide-react";

const categories = [
  "All Projects",
  "Websites",
  "Applications",
  "Graphic Design",
];

const projects = [
  {
    id: 1,
    title: "Nir Bureau",
    category: "Websites",
    subtitle: "Library & E-commerce Website",
    description:
      "A digital platform for a library and stationery business, featuring product catalogs and online ordering.",
    image: "/images/projects/nir-bureau.png",
    icon: BookOpen,
    color: "from-indigo-600/30 to-violet-900/20",
    tags: ["HTML", "CSS", "JavaScript", "PHP"],
  },
  {
    id: 2,
    title: "Location Cars",
    category: "Websites",
    subtitle: "Car Rental Platform",
    description:
      "A responsive car rental website featuring vehicle listings, detailed information and booking options.",
    image: "/images/projects/location-cars.png",
    icon: Car,
    color: "from-blue-600/30 to-cyan-900/20",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: 3,
    title: "StockPro",
    category: "Applications",
    subtitle: "Inventory Management App",
    description:
      "An inventory management application under development for organizing products, quantities and barcodes.",
    image: "/images/projects/stockpro.png",
    icon: Package,
    color: "from-emerald-600/30 to-teal-900/20",
    tags: ["React Native", "Expo", "Mobile"],
  },
  {
    id: 4,
    title: "LahcenDesign20",
    category: "Graphic Design",
    subtitle: "Digital Artwork & Design",
    description:
      "A collection of digital artwork, creative graphics and downloadable designs.",
    image: "/images/projects/lahcen-design.png",
    icon: Palette,
    color: "from-pink-600/30 to-purple-900/20",
    tags: ["Photoshop", "Illustrator", "PNG"],
  },
  {
    id: 5,
    title: "QR Generator Pro",
    category: "Applications",
    subtitle: "QR Code Generator",
    description:
      "A practical web application for generating QR codes.",
    image: "/images/projects/qr-generator.png",
    icon: QrCode,
    color: "from-orange-600/30 to-amber-900/20",
    tags: ["JavaScript", "HTML", "CSS"],
  },
  {
    id: 6,
    title: "Calculator",
    category: "Applications",
    subtitle: "Interactive Web Tool",
    description:
      "An interactive calculator built as a web development project.",
    image: "/images/projects/calculator.png",
    icon: Calculator,
    color: "from-violet-600/30 to-blue-900/20",
    tags: ["JavaScript", "HTML", "CSS"],
  },
];

type Project = (typeof projects)[number];

function ProjectImage({ project }: { project: Project }) {
  const [failed, setFailed] = useState(false);
  const Icon = project.icon;

  return (
    <div
      className={`relative flex h-56 items-center justify-center overflow-hidden bg-gradient-to-br ${project.color}`}
    >
      {failed ? (
        <Icon size={80} className="text-violet-300/60" />
      ) : (
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] =
    useState("All Projects");

  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);

  const filteredProjects = projects.filter(
    (project) =>
      activeCategory === "All Projects" ||
      project.category === activeCategory
  );

  return (
    <section
      id="projects"
      className="scroll-mt-28 border-t border-white/5 bg-[#090B14] px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}

        <div className="mb-12 text-center">

          <span className="text-sm font-semibold tracking-[0.3em] text-violet-400">
            SELECTED WORK
          </span>

          <h2 className="mt-5 text-4xl font-bold text-white md:text-6xl">
            Ideas turned into{" "}
            <span className="text-violet-500">
              reality.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400">
            Explore our digital projects, creative designs
            and innovative software solutions.
          </p>

        </div>

        {/* Project filters */}

        <div className="mb-12 flex flex-wrap justify-center gap-3">

          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-5 py-3 text-sm font-medium transition-all ${
                activeCategory === category
                  ? "border-violet-600 bg-violet-600 text-white"
                  : "border-white/10 bg-white/5 text-gray-400 hover:border-violet-500 hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}

        </div>

        {/* Projects grid */}

        <motion.div
          layout
          className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
        >

          <AnimatePresence mode="popLayout">

            {filteredProjects.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-[#141724] transition-colors hover:border-violet-500/50"
              >

                <ProjectImage project={project} />

                <div className="p-7">

                  <span className="text-xs font-semibold uppercase tracking-widest text-violet-400">
                    {project.category}
                  </span>

                  <h3 className="mt-3 text-2xl font-bold text-white">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm text-gray-400">
                    {project.subtitle}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">

                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-300"
                      >
                        {tag}
                      </span>
                    ))}

                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="mt-7 flex w-full items-center justify-between border-t border-white/10 pt-5 font-semibold text-violet-400 transition hover:text-white"
                  >
                    View Project
                    <ArrowUpRight size={20} />
                  </button>

                </div>
              </motion.article>
            ))}

          </AnimatePresence>

        </motion.div>

      </div>

      {/* Project details */}

      <AnimatePresence>

        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-5 backdrop-blur-md"
          >

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-title"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/10 bg-[#141724] p-8"
            >

              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
                className="absolute right-5 top-5 z-10 rounded-full bg-black/60 p-2 text-white"
              >
                <X size={24} />
              </button>

              <div className="overflow-hidden rounded-xl">
                <ProjectImage
                  key={selectedProject.id}
                  project={selectedProject}
                />
              </div>

              <h3
                id="project-title"
                className="mt-6 text-3xl font-bold text-white"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-3 text-violet-400">
                {selectedProject.subtitle}
              </p>

              <p className="mt-5 leading-relaxed text-gray-300">
                {selectedProject.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-violet-500/10 px-4 py-2 text-sm text-violet-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

            </motion.div>

          </motion.div>
        )}

      </AnimatePresence>

    </section>
  );
}