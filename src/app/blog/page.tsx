import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, getPosts, postHref } from "@/lib/content";

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes on ML evaluation, reliability and moving from backend engineering into AI.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const posts = getPosts();
  return (
    <>
      <h1 className="title pt-6">Writing</h1>
      <p className="lead mt-4 muted">
        Notes from building and testing ML systems, and from moving from backend engineering into AI.
      </p>
      <div className="rows mt-10">
        {posts.map((post) => (
          <Link key={post.slug} href={postHref(post.slug)} className="row">
            <div className="row-head">
              <span className="row-title">{post.title}</span>
              <span className="meta">{formatDate(post.date)}</span>
            </div>
            <p className="row-text">{post.excerpt}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
