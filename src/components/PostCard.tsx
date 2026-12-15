import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatDate, postHref, type Post } from "@/lib/content";

export default function PostCard({ post }: { post: Post }) {
  return (
    <article className="card card-hover group flex h-full flex-col p-6">
      <p className="font-mono text-xs text-ink-4">
        {formatDate(post.date)} · {post.readingMinutes} min read
      </p>
      <h3 className="mt-3 font-display text-lg font-bold leading-snug text-ink">
        <Link href={postHref(post.slug)} className="after:absolute after:inset-0 after:rounded-[1.25rem] after:content-['']">
          {post.title}
        </Link>
      </h3>
      <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-ink-3">{post.excerpt}</p>
      <div className="mt-auto flex items-center justify-between pt-5">
        <ul className="flex flex-wrap gap-1.5" aria-label="Tags">
          {post.tags.slice(0, 2).map((t) => (
            <li key={t} className="chip !px-2.5 !py-0.5 !text-[0.7rem]">
              {t}
            </li>
          ))}
        </ul>
        <ArrowUpRight size={20} aria-hidden="true" className="text-ink-4 transition-colors group-hover:text-emerald" />
      </div>
    </article>
  );
}
