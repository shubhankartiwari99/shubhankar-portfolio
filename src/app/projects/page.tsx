import type { Metadata } from "next";
import ProjectRows from "@/components/ProjectRows";
import { getEarlierWork, getProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description: "Columbia course projects, independent work and earlier projects by Shubhankar Tiwari.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const projects = getProjects();
  const earlier = getEarlierWork();
  return (
    <>
      <h1 className="title pt-6">Projects</h1>
      <p className="lead mt-4 muted">
        Course projects from my first semester at Columbia, and the work I did on my own before
        that. Team projects say which part was mine.
      </p>

      <section className="section" aria-labelledby="columbia">
        <h2 id="columbia" className="section-title">
          Columbia, Fall 2026
        </h2>
        <ProjectRows projects={projects.filter((p) => p.group === "columbia")} />
      </section>

      <section className="section" aria-labelledby="independent">
        <h2 id="independent" className="section-title">
          Independent
        </h2>
        <ProjectRows projects={projects.filter((p) => p.group === "independent")} />
      </section>

      <section className="section" aria-labelledby="earlier">
        <h2 id="earlier" className="section-title">
          Earlier work
        </h2>
        <p className="section-sub">Undergraduate projects from 2020 and 2021.</p>
        <ul className="rows">
          {earlier.map((e) => (
            <li key={e.title} className="entry">
              <div className="row-head">
                <span className="font-medium">{e.title}</span>
                <span className="meta">{e.year}</span>
              </div>
              <p className="row-text">{e.note}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
