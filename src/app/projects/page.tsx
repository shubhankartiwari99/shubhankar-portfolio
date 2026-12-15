import Link from "next/link";
import type { Metadata } from "next";
import { getAllProjects, categoryLabels, type Project } from "@/data/projects";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import ProjectCover from "@/components/ProjectCover";

export const metadata: Metadata = {
  title: "Projects | Shubhankar Tiwari",
  description: "Columbia coursework from Fall 2026 and independent projects in LLMs, ML systems and data science.",
};

function statusLabel(status: Project["status"]) {
  return status === "In Progress" ? "Fall 2026" : status;
}

function ProjectRow({ project }: { project: Project }) {
  return (
    <article className="relative group rounded-3xl border border-[rgba(255,255,255,0.08)] bg-[#121212] overflow-hidden transition-colors duration-200 hover:border-[rgba(255,255,255,0.18)]">
      <div className="flex flex-col sm:flex-row">
        <div className="relative sm:w-56 sm:flex-shrink-0 h-40 sm:h-auto overflow-hidden bg-[#101010]">
          <ProjectCover
            project={project}
            sizes="(max-width: 640px) 100vw, 224px"
            className="opacity-70 group-hover:opacity-90 transition-opacity duration-200"
          />
        </div>

        <div className="p-6 flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2 font-code-sm text-[11px]">
            <span
              className={`px-2 py-0.5 rounded-full border ${
                project.status === "In Progress" || project.status === "Active"
                  ? "border-[rgba(127,227,185,0.35)] text-[var(--primary)]"
                  : "border-[rgba(255,255,255,0.12)] text-[var(--text-muted)]"
              }`}
            >
              {statusLabel(project.status)}
            </span>
            <span className="text-[var(--text-muted)]">{project.course ?? categoryLabels[project.category]}</span>
            <span className="text-[var(--muted-fg)]">· {project.year}</span>
          </div>

          <h2 className="text-lg font-medium leading-snug mb-2">
            {/* Stretched link: the whole card opens the project, the icon links below stay clickable */}
            <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:content-['']">
              {project.title}
            </Link>
          </h2>

          <p className="text-sm leading-relaxed mb-4 line-clamp-2 text-[var(--text-muted)]">
            {project.shortDescription}
          </p>

          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex flex-wrap gap-1.5">
              {project.tags.slice(0, 4).map((tag) => (
                <span key={tag} className="text-[11px] px-2.5 py-0.5 rounded-full border border-[rgba(255,255,255,0.1)] text-[var(--text-muted)]">
                  {tag}
                </span>
              ))}
            </div>

            <div className="relative z-10 flex gap-2">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-full border border-[rgba(255,255,255,0.1)] text-[var(--text-muted)] hover:text-white hover:border-[rgba(255,255,255,0.3)] transition-colors"
                  aria-label={`Code for ${project.title}`}
                >
                  <Github size={13} />
                </a>
              )}
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-full border border-[rgba(255,255,255,0.1)] text-[var(--text-muted)] hover:text-white hover:border-[rgba(255,255,255,0.3)] transition-colors"
                  aria-label={`Live link for ${project.title}`}
                >
                  <ExternalLink size={13} />
                </a>
              )}
              <span aria-hidden className="p-1.5 rounded-full text-[var(--text-muted)] group-hover:text-white transition-colors">
                <ArrowUpRight size={13} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ProjectsPage() {
  const projects = getAllProjects();
  const columbia = projects.filter((p) => p.category === "columbia");
  const independent = projects.filter((p) => p.category !== "columbia");

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <header className="max-w-4xl mx-auto px-6 pt-32 pb-10">
        <Link href="/" className="font-code-sm text-sm text-[var(--muted-fg)] hover:text-white transition-colors inline-block mb-10">
          &larr; Back to home
        </Link>
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">
          Projects <span className="font-serif-italic font-normal text-[var(--on-surface-variant)]">({projects.length})</span>
        </h1>
        <p className="mt-4 text-lg text-[var(--text-muted)]">
          This fall&apos;s Columbia work first, then everything I&apos;ve built on my own since 2020.
        </p>
      </header>

      <main className="max-w-4xl mx-auto px-6 pb-24 space-y-14">
        <section>
          <h2 className="font-code-sm text-[12px] text-[var(--text-muted)] mb-4">Columbia · Fall 2026</h2>
          <div className="space-y-3">
            {columbia.map((p) => <ProjectRow key={p.slug} project={p} />)}
          </div>
        </section>
        <section>
          <h2 className="font-code-sm text-[12px] text-[var(--text-muted)] mb-4">Independent · 2020 to 2026</h2>
          <div className="space-y-3">
            {independent.map((p) => <ProjectRow key={p.slug} project={p} />)}
          </div>
        </section>
      </main>
    </div>
  );
}
