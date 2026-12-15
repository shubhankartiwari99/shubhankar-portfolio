import Image from "next/image";
import Link from "next/link";
import ProjectRows from "@/components/ProjectRows";
import { getExperience, getPosts, getProjects, formatDate, postHref } from "@/lib/content";
import { site } from "@/lib/site";

export default function Home() {
  const projects = getProjects();
  const columbia = projects.filter((p) => p.group === "columbia");
  const independent = projects.filter((p) => p.group === "independent").slice(0, 2);
  const { work, education } = getExperience();
  const posts = getPosts().slice(0, 3);

  return (
    <>
      <section className="pt-6">
        <Image
          src="/profile-white.jpg"
          alt="Shubhankar Tiwari"
          width={144}
          height={144}
          className="photo"
          priority
        />
        <h1 className="title mt-6">Shubhankar Tiwari</h1>
        <p className="lead mt-4">
          I&apos;m a master&apos;s student in Artificial Intelligence at Columbia. Before that I spent four
          years as a backend engineer at Bank of America, working on CashPro Search.
        </p>
        <p className="mt-4 muted">
          The work I like most is evaluation: designing tests that show whether a model or an agent
          actually does what it claims, and building the checks that keep it that way once it&apos;s
          running. I&apos;m looking for ML engineering internships for Summer 2027.
        </p>
        <p className="link-row mt-5">
          <a href={`mailto:${site.email}`}>Email</a>
          <a href={site.links.github}>GitHub</a>
          <a href={site.links.linkedin}>LinkedIn</a>
          <a href={site.links.kaggle}>Kaggle</a>
          <a href={site.resume}>Résumé (PDF)</a>
        </p>
      </section>

      <section className="section" aria-labelledby="columbia">
        <h2 id="columbia" className="section-title">
          Columbia projects, Fall 2026
        </h2>
        <p className="section-sub">Team projects, each with a clear note on which part was mine.</p>
        <ProjectRows projects={columbia} />
      </section>

      <section className="section" aria-labelledby="independent">
        <h2 id="independent" className="section-title">
          Independent projects
        </h2>
        <ProjectRows projects={independent} />
        <Link href="/projects" className="more">
          All projects and earlier work →
        </Link>
      </section>

      <section className="section" aria-labelledby="experience">
        <h2 id="experience" className="section-title">
          Experience
        </h2>
        <div className="rows">
          {work.map((w) => (
            <div key={w.org} className="entry">
              <div className="row-head">
                <span className="row-title">{w.org}</span>
                <span className="meta">{w.period}</span>
              </div>
              <p className="muted text-[0.95rem]">{w.roles.join(" · ")}</p>
              {w.context && <p className="mt-3 text-[0.98rem]">{w.context}</p>}
              <ul>
                {w.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="education">
        <h2 id="education" className="section-title">
          Education
        </h2>
        <div className="rows">
          {education.map((e) => (
            <div key={e.org} className="entry">
              <div className="row-head">
                <span className="row-title">{e.org}</span>
                <span className="meta">{e.period}</span>
              </div>
              <p className="muted text-[0.95rem]">{e.degree}</p>
              <p className="mt-2 text-[0.95rem] muted">{e.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="writing">
        <h2 id="writing" className="section-title">
          Writing
        </h2>
        <div className="rows">
          {posts.map((post) => (
            <Link key={post.slug} href={postHref(post.slug)} className="row">
              <div className="row-head">
                <span className="row-title">{post.title}</span>
                <span className="meta">{formatDate(post.date)}</span>
              </div>
            </Link>
          ))}
        </div>
        <Link href="/blog" className="more">
          All writing →
        </Link>
      </section>
    </>
  );
}
