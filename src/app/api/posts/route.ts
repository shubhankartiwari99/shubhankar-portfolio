import { getPosts } from "@/lib/content";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const posts = getPosts().map((p) => ({
    slug: p.slug,
    url: `${site.url}/blog/${p.slug}`,
    title: p.title,
    date: p.date,
    tags: p.tags,
    excerpt: p.excerpt,
    readingMinutes: p.readingMinutes,
  }));
  return Response.json({ count: posts.length, posts });
}
