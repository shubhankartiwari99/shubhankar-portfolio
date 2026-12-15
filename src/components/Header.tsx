import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import NavLink from "./NavLink";
import { site } from "@/lib/site";

export default function Header() {
  return (
    <header className="site-header">
      <Link href="/" className="home">
        {site.name}
      </Link>
      <nav className="site-nav" aria-label="Main">
        <NavLink href="/projects">Projects</NavLink>
        <NavLink href="/blog">Writing</NavLink>
        <a href={site.resume}>Résumé</a>
        <ThemeToggle />
      </nav>
    </header>
  );
}
