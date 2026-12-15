import Link from "next/link";
import { ArrowUpRight, Users } from "lucide-react";
import Status from "./Status";
import { projectHref, type Project } from "@/lib/content";

export default function ProjectCard({ project, compact = false }: { project: Project; compact?: boolean }) {
  const href = projectHref(project.slug);
  return (
    <article className="card card-hover group flex h-full flex-col p-6 md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs text-ink-4">{project.course ?? project.period}</span>
        <Status status={project.status} />
      </div>

      <h3 className="mt-4 font-display text-xl font-bold leading-snug text-ink md:text-2xl">
        <Link href={href} className="after:absolute after:inset-0 after:rounded-[1.25rem] after:content-['']">
          {project.title}
        </Link>
      </h3>
      <p className="mt-2.5 leading-relaxed text-ink-3">{project.summary}</p>

      {project.highlight && !compact && (
        <div className="mt-5 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3.5">
          <span className="block font-display text-3xl font-extrabold gradient-text">{project.highlight.value}</span>
          <span className="text-sm text-ink-3">{project.highlight.label}</span>
        </div>
      )}

      {project.role && (
        <p className="mt-5 text-sm leading-relaxed text-ink-2">
          <span className="font-mono text-xs uppercase tracking-wider text-emerald">My part </span>
          {project.role}
        </p>
      )}
      {project.team.length > 0 && (
        <p className="mt-2 flex items-center gap-1.5 text-sm text-ink-4">
          <Users size={14} /> Team of {project.team.length + 1}
        </p>
      )}

      <div className="mt-auto flex items-end justify-between gap-4 pt-6">
        <ul className="flex flex-wrap gap-1.5" aria-label="Built with">
          {project.stack.slice(0, compact ? 3 : 4).map((s) => (
            <li key={s} className="chip !px-2.5 !py-0.5 !text-[0.7rem]">
              {s}
            </li>
          ))}
        </ul>
        <ArrowUpRight
          size={22}
          aria-hidden="true"
          className="flex-none text-ink-4 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald"
        />
      </div>
    </article>
  );
}
