import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "@/components/Markdown";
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

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const where = project.group === "columbia" ? "Columbia" : "Independent";
  return (
    <article>
      <Link href="/projects" className="meta no-underline">
        ← All projects
      </Link>
      <p className="meta mt-8">
        {[where, project.course, project.period].filter(Boolean).join(" · ")}
      </p>
      <h1 className="title mt-2">{project.title}</h1>
      <p className="lead mt-4">{project.summary}</p>

      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
        <Status status={project.status} />
        {project.statusNote && <span className="meta">{project.statusNote}</span>}
      </div>

      {project.links.length > 0 && (
        <p className="link-row mt-4">
          {project.links.map((l) => (
            <a key={l.href} href={l.href} rel="noopener noreferrer">
              {l.label} ↗
            </a>
          ))}
        </p>
      )}

      {project.image && (
        <figure className="figure">
          {/* Remote GIF from the project's own repo; plain img keeps the animation. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={project.image.src} alt={project.image.alt} loading="lazy" />
          <figcaption>{project.image.alt}</figcaption>
        </figure>
      )}

      <div className="mt-8">
        <Markdown>{project.body}</Markdown>
      </div>

      {project.team.length > 0 && (
        <section className="panel">
          <h2>My part</h2>
          <p className="muted text-[0.95rem] mb-3">With {joinNames(project.team)}.</p>
          <ul>
            {project.myPart.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      )}

      {(project.results.length > 0 || project.resultsNote) && (
        <section className="panel">
          <h2>Results</h2>
          {project.results.length > 0 && (
            <ul>
              {project.results.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          )}
          {project.resultsNote && <p className="callout">{project.resultsNote}</p>}
          {project.status === "ongoing" && project.results.length > 0 && (
            <p className="meta mt-3">From the current draft. Numbers may change before submission.</p>
          )}
        </section>
      )}

      {project.stack.length > 0 && (
        <section className="panel">
          <h2>Built with</h2>
          <div className="tags">
            {project.stack.map((s) => (
              <span key={s} className="tag">
                {s}
              </span>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
