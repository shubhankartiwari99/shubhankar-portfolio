import Image from "next/image";
import type { Project } from "@/data/projects";

/**
 * Card header for a project. Uses the real screenshot when there is one,
 * otherwise a quiet typographic cover built from the project's own facts.
 */
export default function ProjectCover({
  project,
  sizes,
  className = "",
  priority = false,
}: {
  project: Project;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={project.imageAlt ?? project.title}
        fill
        priority={priority}
        sizes={sizes}
        className={`${project.imageFit === "contain" ? "object-contain bg-white p-2" : "object-cover object-top"} ${className}`}
      />
    );
  }

  const initials = project.title
    .replace(/[^A-Za-z ]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

  return (
    <div
      aria-hidden
      className="absolute inset-0 overflow-hidden bg-[#101010] bg-[radial-gradient(ellipse_80%_70%_at_80%_0%,rgba(127,227,185,0.09),transparent_70%)]"
    >
      <div className="absolute inset-0 cyber-dots opacity-40" />
      <span className="absolute -right-2 -bottom-8 font-serif-italic text-[140px] leading-none text-[rgba(255,255,255,0.06)] select-none">
        {initials}
      </span>
      <div className="absolute left-5 bottom-5 right-5">
        {project.course && (
          <p className="font-code-sm text-[11px] text-[var(--text-muted)] mb-1.5">{project.course}</p>
        )}
        <p className="text-[15px] leading-snug text-[var(--on-surface)] font-medium max-w-[85%]">
          {project.highlights[0]}
        </p>
      </div>
    </div>
  );
}
