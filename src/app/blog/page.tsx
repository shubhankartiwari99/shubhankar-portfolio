import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import PostCard from "@/components/PostCard";
import Reveal from "@/components/Reveal";
import { getPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes on LLM evaluation, ML systems, and moving from backend engineering into AI.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const posts = getPosts();
  return (
    <>
      <PageHeader
        eyebrow="Writing"
        title={
          <>
            Notes from <span className="gradient-text">the work</span>
          </>
        }
        intro="What I learned building and testing ML systems, and moving from backend engineering into AI."
      />
      <div className="container-x grid gap-5 pb-16 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 3) * 0.06}>
            <PostCard post={p} />
          </Reveal>
        ))}
      </div>
    </>
  );
}
