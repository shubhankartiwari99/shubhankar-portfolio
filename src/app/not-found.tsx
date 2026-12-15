import Link from "next/link";

export default function NotFound() {
  return (
    <section className="pt-6">
      <h1 className="title">Page not found</h1>
      <p className="lead mt-4 muted">There&apos;s nothing at this address.</p>
      <Link href="/" className="more">
        Go to the home page →
      </Link>
    </section>
  );
}
