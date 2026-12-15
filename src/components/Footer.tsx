import Link from "next/link";
import SocialIcons from "./SocialIcons";

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-white/[0.08]">
      <div className="container-x flex flex-col items-center justify-between gap-6 py-10 md:flex-row">
        <div className="text-center md:text-left">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <span className="pulse-dot" aria-hidden="true" />
            <span className="font-mono text-sm font-bold tracking-wider text-ink">SHUBHANKAR_TIWARI</span>
          </Link>
          <p className="mt-2 text-sm text-ink-4">
            © {new Date().getFullYear()} Shubhankar Tiwari · New York ·{" "}
            <Link href="/feed.xml" className="hover:text-emerald">
              RSS
            </Link>{" "}
            ·{" "}
            <a
              href="https://github.com/shubhankartiwari99/shubhankar-portfolio"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald"
            >
              Source
            </a>
          </p>
        </div>
        <SocialIcons />
      </div>
    </footer>
  );
}
