import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const CONTENT_DIR = path.join(process.cwd(), "content");

export type ProjectStatus = "ongoing" | "submitted" | "completed";
export type ProjectGroup = "columbia" | "independent";

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  group: ProjectGroup;
  order: number;
  status: ProjectStatus;
  statusNote?: string;
  period: string;
  course?: string;
  role?: string;
  team: string[];
  myPart: string[];
  results: string[];
  resultsNote?: string;
  highlight?: { value: string; label: string };
  stack: string[];
  links: ProjectLink[];
  image?: { src: string; alt: string };
  body: string;
}

export interface Post {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  excerpt: string;
  readingMinutes: number;
  body: string;
}

export interface EarlierWork {
  title: string;
  year: string;
  note: string;
}

export interface WorkEntry {
  org: string;
  place: string;
  period: string;
  roles: string[];
  context: string;
  points: string[];
}

export interface EducationEntry {
  org: string;
  place: string;
  period: string;
  degree: string;
  note: string;
}

const STATUSES: ProjectStatus[] = ["ongoing", "submitted", "completed"];
const GROUPS: ProjectGroup[] = ["columbia", "independent"];

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function readDir(sub: string): { slug: string; raw: string }[] {
  const dir = path.join(CONTENT_DIR, sub);
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const slug = f.slice(0, -3);
      if (!SLUG.test(slug)) {
        throw new Error(`content/${sub}/${f}: file names must be lowercase letters, digits and hyphens`);
      }
      return { slug, raw: fs.readFileSync(path.join(dir, f), "utf8") };
    });
}

export function projectHref(slug: string): string {
  return `/projects/${encodeURIComponent(slug)}`;
}

export function postHref(slug: string): string {
  return `/blog/${encodeURIComponent(slug)}`;
}

function requireString(value: unknown, field: string, file: string): string {
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`content/${file}: "${field}" must be a non-empty string`);
  }
  return value;
}

function stringList(value: unknown, field: string, file: string): string[] {
  if (value === undefined) return [];
  if (!Array.isArray(value) || value.some((v) => typeof v !== "string")) {
    throw new Error(`content/${file}: "${field}" must be a list of strings`);
  }
  return value as string[];
}

function parseProject(slug: string, raw: string): Project {
  const file = `projects/${slug}.md`;
  const { data, content } = matter(raw);
  const status = data.status as ProjectStatus;
  const group = data.group as ProjectGroup;
  if (!STATUSES.includes(status)) throw new Error(`content/${file}: unknown status "${data.status}"`);
  if (!GROUPS.includes(group)) throw new Error(`content/${file}: unknown group "${data.group}"`);
  const links: ProjectLink[] = Array.isArray(data.links) ? data.links : [];
  for (const link of links) {
    requireString(link?.label, "links.label", file);
    if (!/^https:\/\//.test(requireString(link?.href, "links.href", file))) {
      throw new Error(`content/${file}: links must use https`);
    }
  }
  return {
    slug,
    title: requireString(data.title, "title", file),
    summary: requireString(data.summary, "summary", file),
    group,
    order: typeof data.order === "number" ? data.order : 99,
    status,
    statusNote: typeof data.statusNote === "string" ? data.statusNote : undefined,
    period: requireString(data.period, "period", file),
    course: typeof data.course === "string" ? data.course : undefined,
    role: typeof data.role === "string" ? data.role : undefined,
    team: stringList(data.team, "team", file),
    myPart: stringList(data.myPart, "myPart", file),
    results: stringList(data.results, "results", file),
    resultsNote: typeof data.resultsNote === "string" ? data.resultsNote : undefined,
    highlight:
      data.highlight === undefined
        ? undefined
        : {
            value: requireString(data.highlight?.value, "highlight.value", file),
            label: requireString(data.highlight?.label, "highlight.label", file),
          },
    stack: stringList(data.stack, "stack", file),
    links,
    image: data.image,
    body: content.trim(),
  };
}

function parsePost(slug: string, raw: string): Post {
  const file = `posts/${slug}.md`;
  const { data, content } = matter(raw);
  const body = content.trim();
  const words = body.split(/\s+/).length;
  return {
    slug,
    title: requireString(data.title, "title", file),
    date: requireString(data.date, "date", file),
    tags: stringList(data.tags, "tags", file),
    excerpt: requireString(data.excerpt, "excerpt", file),
    readingMinutes: Math.max(1, Math.round(words / 220)),
    body,
  };
}

let projectCache: Project[] | null = null;
let postCache: Post[] | null = null;

export function getProjects(): Project[] {
  if (!projectCache) {
    projectCache = readDir("projects")
      .map(({ slug, raw }) => parseProject(slug, raw))
      .sort((a, b) => GROUPS.indexOf(a.group) - GROUPS.indexOf(b.group) || a.order - b.order);
  }
  return projectCache;
}

export function getProject(slug: string): Project | undefined {
  return getProjects().find((p) => p.slug === slug);
}

export function getPosts(): Post[] {
  if (!postCache) {
    postCache = readDir("posts")
      .map(({ slug, raw }) => parsePost(slug, raw))
      .sort((a, b) => b.date.localeCompare(a.date));
  }
  return postCache;
}

export function getPost(slug: string): Post | undefined {
  return getPosts().find((p) => p.slug === slug);
}

export function getEarlierWork(): EarlierWork[] {
  return JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, "earlier-work.json"), "utf8"));
}

export function getExperience(): { work: WorkEntry[]; education: EducationEntry[] } {
  return JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, "experience.json"), "utf8"));
}

export const statusLabel: Record<ProjectStatus, string> = {
  ongoing: "Ongoing",
  submitted: "Submitted",
  completed: "Completed",
};

export function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export interface Profile {
  available: string;
  focus: string[];
  intro: string;
  heroStack: string[];
  stats: { value: number; decimals?: number; prefix?: string; suffix?: string; label: string }[];
  now: string[];
  skills: { group: string; items: string[] }[];
  credentials: { title: string; detail: string }[];
}

export function getProfile(): Profile {
  return JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, "profile.json"), "utf8"));
}
