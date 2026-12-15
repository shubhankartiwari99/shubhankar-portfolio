import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import { getEarlierWork, getProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description: "Columbia team projects from Fall 2026, independent ML projects, and earlier work.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const projects = getProjects();
  const columbia = projects.filter((p) => p.group === "columbia");
  const independent = projects.filter((p) => p.group === "independent");
  const earlier = getEarlierWork();

  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title={
          <>
            Things I&apos;ve <span className="gradient-text">built</span>
          </>
        }
        intro="Team projects say which part was mine. Ongoing projects may still change before they're submitted."
      />
      <div className="container-x space-y-20 pb-16">
        <section aria-labelledby="columbia">
          <h2 id="columbia" className="font-display text-2xl font-bold text-ink">
            Columbia, Fall 2026
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {columbia.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 2) * 0.08}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </section>

        <section aria-labelledby="independent">
          <h2 id="independent" className="font-display text-2xl font-bold text-ink">
            Independent
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {independent.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 2) * 0.08}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </section>

        <section id="earlier" aria-labelledby="earlier-title">
          <h2 id="earlier-title" className="font-display text-2xl font-bold text-ink">
            Earlier work, 2020 to 2021
          </h2>
          <ul className="card mt-6 divide-y divide-white/[0.06] px-6">
            {earlier.map((e) => (
              <li key={e.title} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6">
                <span className="w-14 flex-none font-mono text-xs text-ink-4">{e.year}</span>
                <span>
                  <span className="font-medium text-ink">{e.title}</span>
                  <span className="block text-sm text-ink-3">{e.note}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
