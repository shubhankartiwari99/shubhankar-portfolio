import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight, Users } from "lucide-react";
import Markdown from "@/components/Markdown";
import PageHeader from "@/components/PageHeader";
import Status from "@/components/Status";
import { getProject, getProjects } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: project.title, description: project.summary, type: "article" },
  };
}

function joinNames(names: string[]): string {
  if (names.length <= 1) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="card p-6">
      <h2 className="font-mono text-xs uppercase tracking-wider text-emerald">{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5 text-[0.95rem] leading-relaxed text-ink-2">
      {items.map((it) => (
        <li key={it} className="flex gap-3">
          <span className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-emerald" aria-hidden="true" />
          {it}
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const where = project.group === "columbia" ? "Columbia" : "Independent";
  return (
    <article>
      <PageHeader
        back={{ href: "/projects", label: "All projects" }}
        eyebrow={[where, project.course, project.period].filter(Boolean).join(" · ")}
        title={project.title}
        intro={project.summary}
      >
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Status status={project.status} />
          {project.statusNote && <span className="text-sm text-ink-3">{project.statusNote}</span>}
        </div>
        {project.links.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-3">
            {project.links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn ${i === 0 ? "btn-primary" : "btn-ghost"} !py-2.5 text-sm`}
              >
                {l.label} <ArrowUpRight size={16} />
              </a>
            ))}
          </div>
        )}
      </PageHeader>

      <div className="container-x grid gap-10 pb-16 lg:grid-cols-[1fr_360px]">
        <div className="min-w-0">
          {project.highlight && (
            <div className="card mb-8 p-6">
              <span className="block font-display text-4xl font-extrabold gradient-text md:text-5xl">{project.highlight.value}</span>
              <span className="mt-1 block text-ink-3">{project.highlight.label}</span>
            </div>
          )}
          {project.image && (
            <figure className="card mb-8 overflow-hidden">
              {/* Remote GIF from the project's own repo; a plain img keeps the animation. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={project.image.src} alt={project.image.alt} loading="lazy" className="w-full" />
              <figcaption className="px-5 py-3 text-sm text-ink-4">{project.image.alt}</figcaption>
            </figure>
          )}
          <Markdown>{project.body}</Markdown>
        </div>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          {project.team.length > 0 && (
            <Panel title="My part">
              <p className="mb-4 flex items-start gap-2 text-sm text-ink-3">
                <Users size={15} className="mt-0.5 flex-none" /> With {joinNames(project.team)}.
              </p>
              <Bullets items={project.myPart} />
            </Panel>
          )}
          {(project.results.length > 0 || project.resultsNote) && (
            <Panel title="Results">
              {project.results.length > 0 && <Bullets items={project.results} />}
              {project.resultsNote && (
                <p className="mt-3 rounded-lg border border-amber/30 bg-amber/[0.06] p-3 text-sm text-ink-2">
                  {project.resultsNote}
                </p>
              )}
              {project.status === "ongoing" && project.results.length > 0 && (
                <p className="mt-3 font-mono text-xs text-ink-4">From the current draft. Numbers may change before submission.</p>
              )}
            </Panel>
          )}
          {project.stack.length > 0 && (
            <Panel title="Built with">
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <li key={s} className="chip">
                    {s}
                  </li>
                ))}
              </ul>
            </Panel>
          )}
        </aside>
      </div>
    </article>
  );
}
