import { formatDate, getPost, getPosts } from "@/lib/content";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "Post by Shubhankar Tiwari";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  return ogImage({
    kicker: post ? `Writing · ${formatDate(post.date)}` : "Writing",
    title: post?.title ?? "Writing",
  });
}
