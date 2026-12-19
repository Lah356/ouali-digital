"use client";

import { useTranslations } from "next-intl";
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
  "Projects.all",
  "Projects.websites",
  "Projects.apps",
  "Services.items.design.title",
];

const projects = [
  {
    id: 1,
    title: "Nir Bureau",
    category: "Projects.websites",
    key: "store",
    image: "/images/projects/nir-bureau.png",
    icon: BookOpen,
    color: "from-indigo-600/30 to-violet-900/20",
    tags: ["HTML", "CSS", "JavaScript", "PHP"],
  },
  {
    id: 2,
    title: "Location Cars",
    category: "Projects.websites",
    key: "cars",
    url: "https://lah356.github.io/location-cars/",
    image: "/images/projects/location-cars.png",
    icon: Car,
    color: "from-blue-600/30 to-cyan-900/20",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: 3,
    title: "StockPro",
    category: "Projects.apps",
    key: "stock",
    image: "/images/projects/stockpro.png",
    icon: Package,
    color: "from-emerald-600/30 to-teal-900/20",
    tags: ["React Native", "Expo", "Mobile"],
  },
  {
    id: 4,
    title: "LahcenDesign20",
    category: "Services.items.design.title",
    key: "art",
    image: "/images/projects/lahcen-design.webp",
    url: "https://www.etsy.com/shop/LahcenDesign20",
    icon: Palette,
    color: "from-pink-600/30 to-purple-900/20",
    tags: ["Photoshop", "Illustrator", "PNG"],
  },
  {
    id: 5,
    title: "QR Generator Pro",
    category: "Projects.apps",
    key: "qr",
    url: "https://lah356.github.io/my-website/dow.html?id=4",
    image: "/images/projects/qr-generator.jpg",
    icon: QrCode,
    color: "from-orange-600/30 to-amber-900/20",
    tags: ["JavaScript", "HTML", "CSS"],
  },
  {
    id: 6,
    title: "Calculator",
    category: "Projects.apps",
    key: "calc",
    url: "https://lah356.github.io/scientific-calculator/",
    image: "/images/projects/calculator.png",
    icon: Calculator,
    color: "from-violet-600/30 to-blue-900/20",
    tags: ["JavaScript", "HTML", "CSS"],
  },
];

type Project = (typeof projects)[number];

function ProjectImage({ project, detail = false }: { project: Project; detail?: boolean }) {
  const [failed, setFailed] = useState(false);
  const Icon = project.icon;

  return (
    <div
      className={`relative flex aspect-video items-center justify-center overflow-hidden bg-gradient-to-br ${project.color}`}
    >
      {failed ? (
        <Icon size={80} className="text-violet-300/60" />
      ) : (
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes={detail ? "(max-width: 672px) 100vw, 608px" : "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"}
          className="object-contain transition-transform duration-500 group-hover:scale-105"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

export default function Projects() {
  const t = useTranslations();

  const [activeCategory, setActiveCategory] =
    useState("Projects.all");

  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);

  const filteredProjects = projects.filter(
    (project) =>
      activeCategory === "Projects.all" ||
      project.category === activeCategory
  );

  return (
    <section
      id="projects"
      className="scroll-mt-20 md:scroll-mt-28 border-t border-white/5 bg-[#090B14] px-4 py-16 sm:px-6 md:py-24 xl:py-32"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}

        <div className="mb-12 text-center">

          <span className="text-sm font-semibold tracking-[0.3em] text-violet-400">
            {t("Projects.badge")}
          </span>

          <h2 className="mt-5 text-[clamp(1.75rem,8vw,2.25rem)] font-bold text-white md:text-6xl">
            {t("Projects.heading")}{" "}
            <span className="text-violet-500">
              {t("Projects.highlight")}
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400">
            {t("Projects.description")}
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
              className={`rounded-full border px-3 py-3 sm:px-5 text-sm font-medium transition-all ${
                activeCategory === category
                  ? "border-violet-600 bg-violet-600 text-white"
                  : "border-white/10 bg-white/5 text-gray-400 hover:border-violet-500 hover:text-white"
              }`}
            >
              {t(category)}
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
                    {t(project.category)}
                  </span>

                  <h3 className="mt-3 text-2xl font-bold text-white">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm text-gray-400">
                    {t("Projects." + project.key + "Title")}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">

                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-300"
                      >
                        {tag === "Mobile" ? t("Projects.mobile") : tag}
                      </span>
                    ))}

                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="mt-7 flex w-full items-center justify-between border-t border-white/10 pt-5 font-semibold text-violet-400 transition hover:text-white"
                  >
                    {t("Projects.view")}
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
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 sm:p-5 backdrop-blur-md"
          >

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-title"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90dvh] overscroll-contain w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/10 bg-[#141724] p-4 sm:p-8"
            >

              <button
                type="button"
                aria-label={t("Projects.close")}
                onClick={() => setSelectedProject(null)}
                className="absolute end-2 top-2 sm:end-5 sm:top-5 z-10 rounded-full bg-black/75 p-2.5 text-white"
              >
                <X size={24} />
              </button>

              <div className="overflow-hidden rounded-xl">
                <ProjectImage
                  key={selectedProject.id}
                  detail
                  project={selectedProject}
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-5">
                {selectedProject.url && (
                  <a
                    href={selectedProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-500"
                  >
                    {t("Projects.visit")}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
                <a
                  href={selectedProject.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-violet-300 hover:underline"
                >
                  {t("Projects.fullImage")}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>

              <h3
                id="project-title"
                className="mt-6 text-3xl font-bold text-white"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-3 text-violet-400">
                {t("Projects." + selectedProject.key + "Title")}
              </p>

              <p className="mt-5 leading-relaxed text-gray-300">
                {t("Projects." + selectedProject.key)}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-violet-500/10 px-4 py-2 text-sm text-violet-300"
                  >
                    {tag === "Mobile" ? t("Projects.mobile") : tag}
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