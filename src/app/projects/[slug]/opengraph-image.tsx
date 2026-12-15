import { getProject, getProjects } from "@/lib/content";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "Project by Shubhankar Tiwari";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  return ogImage({
    kicker: project?.course ?? "Project · Shubhankar Tiwari",
    title: project?.title ?? "Project",
    subtitle: project?.summary,
  });
}
