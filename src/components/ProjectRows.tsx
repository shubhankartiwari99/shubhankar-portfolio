import Link from "next/link";
import { projectHref, type Project } from "@/lib/content";
import Status from "./Status";

function teamLine(p: Project): string | null {
  if (p.team.length === 0) return null;
  const size = p.team.length + 1;
  return p.role ? `Team of ${size} · my part: ${p.role}` : `Team of ${size}`;
}

export default function ProjectRows({ projects }: { projects: Project[] }) {
  return (
    <div className="rows">
      {projects.map((p) => {
        const team = teamLine(p);
        return (
          <Link key={p.slug} href={projectHref(p.slug)} className="row">
            <div className="row-head">
              <span className="row-title">{p.title}</span>
              <Status status={p.status} />
            </div>
            <p className="row-text">{p.summary}</p>
            <p className="row-meta meta">
              {[p.course ?? p.period, team].filter(Boolean).join(" · ")}
            </p>
          </Link>
        );
      })}
    </div>
  );
}
