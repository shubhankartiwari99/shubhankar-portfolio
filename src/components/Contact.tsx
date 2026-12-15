import { Download, Send } from "lucide-react";
import CopyEmail from "./CopyEmail";
import Reveal from "./Reveal";
import SocialIcons from "./SocialIcons";
import { site } from "@/lib/site";

export default function Contact() {
  return (
    <section id="contact" className="container-x py-24 md:py-32">
      <Reveal className="card relative overflow-hidden px-6 py-16 text-center md:px-12 md:py-20">
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-emerald/15 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-indigo/20 blur-3xl" aria-hidden="true" />
        <span className="eyebrow relative">Contact</span>
        <h2 className="relative mx-auto mt-5 max-w-3xl font-display text-4xl font-extrabold leading-tight text-ink md:text-6xl">
          Let&apos;s <span className="gradient-text">talk</span>
        </h2>
        <p className="relative mx-auto mt-5 max-w-xl text-lg leading-relaxed text-ink-3">
          I&apos;m looking for ML engineering internships for Summer 2027. Email is the fastest way to reach me.
        </p>
        <div className="relative mt-9 flex flex-wrap items-center justify-center gap-3">
          <a href={`mailto:${site.email}`} className="btn btn-primary">
            <Send size={17} /> {site.email}
          </a>
          <CopyEmail email={site.email} />
          <a href={site.resume} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <Download size={17} /> Résumé
          </a>
        </div>
        <div className="relative mt-9 flex justify-center">
          <SocialIcons />
        </div>
      </Reveal>
    </section>
  );
}
