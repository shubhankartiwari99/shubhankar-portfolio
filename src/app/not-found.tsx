import Link from "next/link";
import PageHeader from "@/components/PageHeader";

export default function NotFound() {
  return (
    <PageHeader
      eyebrow="404"
      title={
        <>
          This page <span className="gradient-text">doesn&apos;t exist</span>
        </>
      }
      intro="The link may be old, or the page may have moved."
    >
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">
          Go home
        </Link>
        <Link href="/projects" className="btn btn-ghost">
          See projects
        </Link>
      </div>
    </PageHeader>
  );
}
