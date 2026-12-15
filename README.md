# shubhankar-tiwari.vercel.app

Source for my personal site: projects, experience and writing.

Built with Next.js (App Router), React and Tailwind CSS, and deployed on Vercel. Every page is generated at build time.

## Editing content

Content lives in `content/`, not in the code.

| What | Where |
| --- | --- |
| Projects | `content/projects/<slug>.md` (front matter for the structured fields, Markdown body for the write-up) |
| Blog posts | `content/posts/<slug>.md` |
| Experience and education | `content/experience.json` |
| Earlier projects list | `content/earlier-work.json` |

A project's front matter looks like this:

```yaml
title: "YellowGrid: NYC taxi demand forecasting"
summary: "One sentence that appears in lists."
group: columbia        # columbia | independent
order: 2               # position within its group
status: completed      # ongoing | submitted | completed
statusNote: "Finished Dec 13, 2026"
period: "Fall 2026"
course: "Machine Learning for OR and FE (IEOR 4525), Columbia"
team: ["Saakshi", "Anushka"]   # teammates, not including me
role: "Short version of my part, shown in lists"
myPart: ["What I built", "..."]
results: ["Headline numbers"]
stack: ["Python", "scikit-learn"]
links: [{ label: "Code", href: "https://..." }]
```

## Endpoints

- `/api/projects` and `/api/posts`: read-only JSON, built at deploy time
- `/feed.xml`: RSS for the blog
- `/sitemap.xml`, `/robots.txt`
- Share images for every page are generated from the content (`opengraph-image.tsx`)

## Checks

`npm run check` runs the content rules, ESLint and TypeScript. CI runs the same checks plus a full build on every pull request.

The content rules (`scripts/check-content.mjs`) fail the build when:

- internal Bank of America counts appear anywhere (only publicly reported CashPro figures are allowed)
- a stock photo host is used
- a team project has no "my part" list
- an ongoing project has no deadline note
- published text contains an em dash

## Running locally

```bash
npm ci
npm run dev
```
