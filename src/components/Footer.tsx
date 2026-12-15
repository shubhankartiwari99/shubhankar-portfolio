import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <p>
        The best way to reach me is email: <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>
      <p className="link-row mt-3">
        <a href={site.links.github}>GitHub</a>
        <a href={site.links.linkedin}>LinkedIn</a>
        <a href={site.links.kaggle}>Kaggle</a>
        <a href="/feed.xml">RSS</a>
      </p>
    </footer>
  );
}
