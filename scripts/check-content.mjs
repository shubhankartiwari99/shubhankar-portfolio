// Content checks that run in CI next to lint, typecheck and build.
// They encode rules for this site that are easy to break by accident.
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const root = process.cwd();
const errors = [];
const warnings = [];

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
}

const textFiles = [
  ...walk(path.join(root, "content")),
  ...walk(path.join(root, "src")),
  path.join(root, "README.md"),
].filter((f) => /\.(md|mdx|json|ts|tsx|css)$/.test(f));

// 1. Bank of America: only publicly reported CashPro figures may appear.
//    Internal counts (releases, services, people, incidents) and percentages stay off the site.
const internalBoA = [
  /\b\d+\+?\s*(production\s+)?releases\b/i,
  /\b\d+\+?\s*(CashPro\s+)?services\b/i,
  /\b\d+\+?\s*(CashPro\s+)?colleagues\b/i,
  /\b\d+\+?\s*production\s+(issues|incidents)\b/i,
];
// 2. No stock photos.
const stockHosts = ["images.unsplash.com", "images.pexels.com"];
// 3. Writing style: no em dashes in published text.
const emDash = /—/;

for (const file of textFiles) {
  const rel = path.relative(root, file);
  if (rel === "scripts/check-content.mjs") continue;
  const text = fs.readFileSync(file, "utf8");
  for (const re of internalBoA) {
    const m = text.match(re);
    if (m) errors.push(`${rel}: internal Bank of America count "${m[0]}" (keep only public CashPro figures)`);
  }
  if (stockHosts.some((host) => text.includes(host))) errors.push(`${rel}: stock photo host; use your own figures or none`);
  if (rel.startsWith("content") && emDash.test(text)) errors.push(`${rel}: em dash in published text`);
  if (rel.startsWith("content") && /\bTODO\b/.test(text)) warnings.push(`${rel}: has a TODO`);
}

// 4. Project rules.
const projectDir = path.join(root, "content", "projects");
for (const f of fs.readdirSync(projectDir).filter((f) => f.endsWith(".md"))) {
  const rel = `content/projects/${f}`;
  const { data } = matter(fs.readFileSync(path.join(projectDir, f), "utf8"));
  const team = Array.isArray(data.team) ? data.team : [];
  const myPart = Array.isArray(data.myPart) ? data.myPart : [];
  if (team.length > 0 && myPart.length === 0) errors.push(`${rel}: team project needs a "myPart" list`);
  if (data.status === "ongoing" && !data.statusNote) errors.push(`${rel}: ongoing project needs a statusNote with its deadline`);
  if (data.status === "ongoing" && Array.isArray(data.results) && data.results.length === 0 && !data.resultsNote)
    warnings.push(`${rel}: ongoing with no results yet`);
}

for (const w of warnings) console.warn(`warning  ${w}`);
for (const e of errors) console.error(`error    ${e}`);
if (errors.length > 0) {
  console.error(`\n${errors.length} content problem(s).`);
  process.exit(1);
}
console.log(`Content checks passed (${textFiles.length} files).`);
