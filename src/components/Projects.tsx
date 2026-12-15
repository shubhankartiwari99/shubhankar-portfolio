"use client";

import { useState } from "react";
import MaskReveal from "./MaskReveal";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, Sparkles, Github } from "lucide-react";
import Link from "next/link";
import { getAllProjects, categoryLabels, type ProjectCategory } from "@/data/projects";
import ProjectCover from "./ProjectCover";
import ArchitectureVisualizer from "./ArchitectureVisualizer";

const reveal = {
  initial: { opacity: 0, y: 12 } as const,
  whileInView: { opacity: 1, y: 0 } as const,
  viewport: { once: true, margin: "-60px" } as const,
  transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] },
};

// Cards come into focus as they rise: a light blur that clears.
const cardReveal = {
  initial: { opacity: 0, y: 18, filter: "blur(5px)" } as const,
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" } as const,
  viewport: { once: true, margin: "-60px" } as const,
};

const filterTabs: { id: "all" | Exclude<ProjectCategory, "columbia">; label: string }[] = [
  { id: "all", label: "All" },
  { id: "llm", label: categoryLabels.llm },
  { id: "ml-systems", label: categoryLabels["ml-systems"] },
  { id: "nlp-cv-data", label: categoryLabels["nlp-cv-data"] },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<(typeof filterTabs)[number]["id"]>("all");
  const [showAll, setShowAll] = useState(false);
  const allProjects = getAllProjects();
  const columbiaProjects = allProjects.filter((p) => p.category === "columbia");
  const otherProjects = allProjects.filter((p) => p.category !== "columbia");
  // The flagship is the LLM reliability platform (the old lookup used a slug that doesn't exist).
  const flagshipProject = allProjects.find((p) => p.slug === "llm-generation-control") ?? otherProjects[0];

  const filteredProjects = otherProjects.filter(
    (p) => activeFilter === "all" || p.category === activeFilter
  );
  // Keep the homepage short: show six cards first, the rest one click away.
  const INITIAL_COUNT = 6;
  const visibleProjects = showAll ? filteredProjects : filteredProjects.slice(0, INITIAL_COUNT);
  const hiddenCount = filteredProjects.length - visibleProjects.length;

  const handleCardMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <section data-testid="projects-section" id="projects" className="py-16 md:py-24 px-5 md:px-8 border-b border-[rgba(255,255,255,0.08)]">
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <motion.div {...reveal} className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <span className="eyebrow-index">02</span>
            <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="w-6 h-px bg-[rgba(255,255,255,0.2)] origin-left" />
            <span className="font-code-sm text-[12px] text-[var(--text-muted)]">Work</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2 className="font-headline-lg text-2xl sm:text-3xl md:text-4xl text-[var(--on-surface)]">
<MaskReveal>
                Things I&apos;ve <span className="font-serif-italic font-normal text-[var(--on-surface-variant)]">built.</span>
              </MaskReveal>
</h2>
              <p className="font-body-md text-[var(--text-muted)] max-w-2xl mt-2 text-sm sm:text-base">
                This fall&apos;s Columbia projects first, then the systems I built on my own.
              </p>
            </div>

            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm text-[var(--on-surface-variant)] hover:text-white self-start md:self-auto"
            >
              All {allProjects.length} projects <ArrowRight size={14} />
            </Link>
          </div>
        </motion.div>

        {/* Columbia, Fall 2026 */}
        <motion.div {...reveal} className="flex items-baseline justify-between gap-4 mb-5">
          <h3 className="text-lg sm:text-xl text-[var(--on-surface)] font-medium">
            Columbia <span className="font-serif-italic text-[var(--text-muted)]">· Fall 2026</span>
          </h3>
          <span className="font-code-sm text-[12px] text-[var(--text-muted)]">Team projects · my part listed on each</span>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-20">
          {columbiaProjects.map((project, idx) => (
            <motion.article
              key={project.slug}
              initial={cardReveal.initial}
              whileInView={cardReveal.whileInView}
              viewport={cardReveal.viewport}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: idx * 0.08 }}
              className="relative rounded-3xl glass-panel overflow-hidden flex flex-col group"
            >
              <div className="relative w-full h-44 overflow-hidden border-b border-[rgba(255,255,255,0.06)]">
                <ProjectCover project={project} sizes="(max-width: 768px) 100vw, 50vw" />
                <span className={`absolute top-4 right-4 font-code-sm text-[11px] px-2.5 py-0.5 rounded-full border bg-[rgba(10,10,10,0.7)] ${
                  project.status === "Completed" || project.status === "Submitted"
                    ? "border-[rgba(255,255,255,0.15)] text-[var(--on-surface-variant)]"
                    : "border-[rgba(127,227,185,0.35)] text-[var(--primary)]"
                }`}>
                  {project.status === "In Progress" ? "Ongoing" : project.status}
                </span>
              </div>
              <div className="p-6 sm:p-7 flex flex-col flex-grow">
                <p className="font-code-sm text-[11px] text-[var(--text-muted)] mb-2">{project.course}</p>
                <h4 className="text-xl text-[var(--on-surface)] font-medium mb-2">
                  <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:content-['']">
                    {project.title}
                  </Link>
                </h4>
                <p className="font-body-md text-sm text-[var(--text-muted)] leading-relaxed mb-5">
                  {project.shortDescription}
                </p>
                {project.myPart && (
                  <div className="mb-5">
                    <p className="font-code-sm text-[11px] text-[var(--primary)] mb-2">My part</p>
                    <ul className="space-y-1.5">
                      {project.myPart.slice(0, 3).map((item) => (
                        <li key={item} className="text-[13px] text-[var(--on-surface-variant)] leading-snug flex gap-2">
                          <span className="text-[var(--text-muted)] flex-shrink-0">–</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="mt-auto pt-4 border-t border-[rgba(255,255,255,0.06)] flex items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="text-[11px] px-2.5 py-0.5 rounded-full border border-[rgba(255,255,255,0.1)] text-[var(--text-muted)]">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="text-[13px] text-[var(--on-surface-variant)] group-hover:text-white inline-flex items-center gap-1 flex-shrink-0">
                    Read <ArrowUpRight size={13} />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div {...reveal} className="mb-5">
          <h3 className="text-lg sm:text-xl text-[var(--on-surface)] font-medium">
            Independent <span className="font-serif-italic text-[var(--text-muted)]">· 2020 to 2026</span>
          </h3>
        </motion.div>

        {/* Flagship Project Spotlight Card */}
        {flagshipProject && (
          <motion.div
            {...reveal}
            onMouseMove={handleCardMouseMove}
            className="mb-14 p-6 sm:p-8 md:p-10 rounded-3xl glass-panel spotlight-card"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Column: Details */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-code-sm text-[11px] px-3 py-1 rounded-full border border-[rgba(127,227,185,0.3)] text-[var(--primary)] flex items-center gap-1.5">
                    <Sparkles size={12} /> Flagship project
                  </span>
                  <span className="font-code-sm text-[11px] px-2.5 py-0.5 rounded-full border border-[rgba(255,255,255,0.1)] text-[var(--text-muted)]">
                    {flagshipProject.year} &bull; {flagshipProject.status}
                  </span>
                </div>

                <h3 className="font-headline-lg text-2xl sm:text-3xl text-[var(--on-surface)] font-bold">
                  <Link href={`/projects/${flagshipProject.slug}`} className="hover:text-[var(--on-surface-variant)] transition-colors">
                    {flagshipProject.title}
                  </Link>
                </h3>

                <p className="font-body-md text-sm text-[var(--on-surface-variant)] leading-relaxed">
                  {flagshipProject.shortDescription}
                </p>

                {/* Highlights List */}
                <div className="space-y-2 pt-2">
                  {flagshipProject.highlights.slice(0, 3).map((highlight) => (
                    <div key={highlight} className="flex items-start gap-2.5 font-body-md text-xs sm:text-sm text-[var(--on-surface-variant)]">
                      <Check size={16} className="text-[var(--primary)] flex-shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 pt-3">
                  {flagshipProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-code-sm text-xs px-2.5 py-1 rounded-full border border-[rgba(255,255,255,0.1)] text-[var(--on-surface-variant)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-3">
                  <Link
                    href={`/projects/${flagshipProject.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black font-medium text-xs hover:bg-[#e6e6e6] transition-colors"
                  >
                    Read case study <ArrowUpRight size={14} />
                  </Link>
                  {flagshipProject.github && (
                    <a
                      href={flagshipProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[rgba(255,255,255,0.12)] text-[var(--on-surface)] text-xs hover:border-[rgba(255,255,255,0.3)] transition-all"
                    >
                      <Github size={14} /> Code
                    </a>
                  )}
                </div>
              </div>

              {/* Right Column: Hero Metrics Panel */}
              <div className="lg:col-span-5 grid grid-cols-2 gap-3">
                <div className="p-4 rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#0e0e0e] text-center">
                  <div className="font-display-xl text-3xl text-[var(--primary)] font-bold mb-1">
                    100%
                  </div>
                  <div className="font-code-sm text-[11px] text-[var(--text-muted)] uppercase tracking-wider">
                    Adversarial Catch
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#0e0e0e] text-center">
                  <div className="font-display-xl text-3xl text-[var(--on-surface)] font-bold mb-1">
                    82%
                  </div>
                  <div className="font-code-sm text-[11px] text-[var(--text-muted)] uppercase tracking-wider">
                    Instability Drop
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#0e0e0e] text-center">
                  <div className="font-display-xl text-3xl text-[var(--on-surface)] font-bold mb-1">
                    0.0%
                  </div>
                  <div className="font-code-sm text-[11px] text-[var(--text-muted)] uppercase tracking-wider">
                    False Positives
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#0e0e0e] text-center">
                  <div className="font-display-xl text-3xl text-[var(--on-surface)] font-bold mb-1">
                    4
                  </div>
                  <div className="font-code-sm text-[11px] text-[var(--text-muted)] uppercase tracking-wider">
                    Design Iterations
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Featured Project Visualizer Callout */}
        <motion.div {...reveal} className="mb-14">
          <ArchitectureVisualizer />
        </motion.div>

        {/* Filter Tabs Bar with layoutId smooth sliding indicator */}
        <div className="flex flex-wrap gap-2 mb-8 border-b border-[rgba(255,255,255,0.08)] pb-4">
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                type="button"
                className={`text-[13px] px-3.5 py-1.5 rounded-full transition-colors duration-200 relative cursor-pointer ${
                  isActive ? "text-white" : "text-[var(--text-muted)] hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="projectFilterPill"
                    className="absolute inset-0 rounded-full bg-[rgba(255,255,255,0.09)]"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((project, idx) => (
            <motion.article
              key={project.slug}
              initial={cardReveal.initial}
              whileInView={cardReveal.whileInView}
              viewport={cardReveal.viewport}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: idx * 0.08 }}
              onMouseMove={handleCardMouseMove}
              className="relative rounded-3xl glass-panel spotlight-card card-hover-lift overflow-hidden flex flex-col group"
            >
              {/* Project Image Header */}
              <div className="relative w-full h-48 overflow-hidden bg-[#101010]">
                <ProjectCover
                  project={project}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="opacity-75 group-hover:opacity-95 group-hover:scale-[1.03] transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/20 to-transparent" />
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="font-code-sm text-[10px] px-2 py-0.5 bg-[rgba(10,10,10,0.8)] border border-[rgba(255,255,255,0.15)] text-[var(--on-surface-variant)] backdrop-blur-md rounded-full">
                    {project.year}
                  </span>
                  <span className="font-code-sm text-[10px] px-2 py-0.5 bg-[rgba(10,10,10,0.8)] border border-[rgba(255,255,255,0.15)] text-[var(--on-surface-variant)] backdrop-blur-md rounded-full">
                    {project.status}
                  </span>
                </div>
              </div>

              {/* Project Body */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-base sm:text-lg text-[var(--on-surface)] transition-colors mb-2 font-medium">
                  <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:content-['']">
                    {project.title}
                  </Link>
                </h3>

                <p className="font-body-md text-xs sm:text-sm text-[var(--text-muted)] line-clamp-3 mb-5 leading-relaxed">
                  {project.shortDescription}
                </p>

                {/* Highlights Summary */}
                {project.highlights && project.highlights.length > 0 && (
                  <div className="mb-5 pt-3 border-t border-[rgba(255,255,255,0.06)] space-y-1.5">
                    {project.highlights.slice(0, 2).map((h) => (
                      <div key={h} className="font-code-sm text-[11px] text-[var(--on-surface-variant)] flex items-start gap-1.5">
                        <span className="text-[var(--primary)] flex-shrink-0">&bull;</span>
                        <span className="truncate">{h}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Tech Tags & Links Footer */}
                <div className="mt-auto pt-4 border-t border-[rgba(255,255,255,0.06)] flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5 max-w-[75%]">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="font-code-sm text-[10px] px-2 py-0.5 rounded-full border border-[rgba(255,255,255,0.1)] text-[var(--text-muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span
                    aria-hidden
                    className="p-2 rounded-full border border-[rgba(255,255,255,0.08)] text-[var(--text-muted)] group-hover:text-white group-hover:border-[rgba(255,255,255,0.2)] transition-colors"
                  >
                    <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {(hiddenCount > 0 || (showAll && filteredProjects.length > INITIAL_COUNT)) && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="font-code-sm text-xs px-4 py-2 rounded-full border border-[rgba(255,255,255,0.14)] text-[var(--on-surface)] hover:border-[rgba(255,255,255,0.3)] hover:bg-[rgba(255,255,255,0.04)] transition-colors"
            >
              {showAll ? "Show fewer" : `Show all ${filteredProjects.length} projects`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
