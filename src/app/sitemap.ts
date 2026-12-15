import type { MetadataRoute } from "next";
import { getPosts, getProjects } from "@/lib/content";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/projects", "/blog"].map((p) => ({ url: `${site.url}${p}` }));
  const projects = getProjects().map((p) => ({ url: `${site.url}/projects/${p.slug}` }));
  const posts = getPosts().map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.date }));
  return [...pages, ...projects, ...posts];
}
