import { getProjects } from "@/lib/content";
import { site } from "@/lib/site";

export const dynamic = "force-static";

// Read-only JSON of every project, built at deploy time. Useful for scripts,
// and the data source for a future "ask my portfolio" assistant.
export function GET() {
  const projects = getProjects().map((p) => ({
    slug: p.slug,
    url: `${site.url}/projects/${p.slug}`,
    title: p.title,
    summary: p.summary,
    group: p.group,
    status: p.status,
    statusNote: p.statusNote ?? null,
    period: p.period,
    course: p.course ?? null,
    team: p.team,
    myPart: p.myPart,
    results: p.results,
    stack: p.stack,
    links: p.links,
    body: p.body,
  }));
  return Response.json({ count: projects.length, projects });
}
