import Link from "next/link";
import { ArrowRight } from "lucide-react";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import PostCard from "@/components/PostCard";
import ProjectCard from "@/components/ProjectCard";
import RecruiterSummary from "@/components/RecruiterSummary";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Skills from "@/components/Skills";
import Terminal from "@/components/Terminal";
import { getExperience, getPosts, getProfile, getProjects, projectHref, statusLabel } from "@/lib/content";

export default function HomePage() {
  const profile = getProfile();
  const projects = getProjects();
  const columbia = projects.filter((p) => p.group === "columbia");
  const independent = projects.filter((p) => p.group === "independent");
  const { work, education } = getExperience();
  const posts = getPosts().slice(0, 3);

  return (
    <>
      <Hero profile={profile} />
      <RecruiterSummary
        projects={columbia.map((p) => ({ title: p.title, href: projectHref(p.slug), role: p.role, course: p.course }))}
      />
      <About profile={profile} />

      <section id="projects" className="container-x py-24 md:py-32">
        <SectionHeading
          eyebrow="Fall 2026 · Columbia"
          title={
            <>
              What I&apos;m building <span className="gradient-text">at Columbia</span>
            </>
          }
          intro="Four team projects from this semester. Each page says which part was mine and who I built it with."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {columbia.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.08}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>

        <div className="mt-20 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="eyebrow">Independent</span>
            <h3 className="mt-3 font-display text-2xl font-bold text-ink md:text-3xl">Projects I built on my own</h3>
          </div>
          <Link href="/projects" className="inline-flex items-center gap-2 text-sm text-ink-3 hover:text-emerald">
            All projects, including earlier work <ArrowRight size={16} />
          </Link>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {independent.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.08}>
              <ProjectCard project={p} compact />
            </Reveal>
          ))}
        </div>
      </section>

      <Experience work={work} education={education} />
      <Skills profile={profile} />
      <Terminal
        data={{
          projects: projects.map((p) => ({
            title: p.title,
            href: projectHref(p.slug),
            role: p.role,
            status: statusLabel[p.status].toLowerCase(),
          })),
          work: work.map((w) => ({ org: w.org, period: w.period, roles: w.roles })),
          education: education.map((e) => ({ org: e.org, degree: e.degree, period: e.period })),
          skills: profile.skills,
          now: profile.now,
        }}
      />

      <section id="writing" className="container-x py-24 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Writing"
            title={
              <>
                Notes from <span className="gradient-text">the work</span>
              </>
            }
          />
          <Link href="/blog" className="mb-12 inline-flex items-center gap-2 text-sm text-ink-3 hover:text-emerald">
            All posts <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {posts.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <PostCard post={p} />
            </Reveal>
          ))}
        </div>
      </section>

      <Contact />
    </>
  );
}
