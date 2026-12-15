"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FileText, Mail } from "lucide-react";
import { useRecruiter } from "./Recruiter";
import { site } from "@/lib/site";

export type SummaryProject = { title: string; href: string; role?: string; course?: string };

export default function RecruiterSummary({ projects }: { projects: SummaryProject[] }) {
  const { on, toggle } = useRecruiter();
  if (!on) return null;
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      aria-labelledby="summary-title"
      className="container-x -mt-10 mb-10"
    >
      <div className="card border-emerald/25 p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="summary-title" className="font-display text-2xl font-bold text-ink">
            The short version
          </h2>
          <button type="button" onClick={toggle} className="font-mono text-xs text-ink-4 hover:text-ink">
            Turn off recruiter mode
          </button>
        </div>
        <dl className="mt-6 grid gap-5 text-[0.95rem] md:grid-cols-2">
          <div>
            <dt className="font-mono text-xs uppercase tracking-wider text-emerald">Looking for</dt>
            <dd className="mt-1 text-ink-2">ML engineering internship, Summer 2027</dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-wider text-emerald">Education</dt>
            <dd className="mt-1 text-ink-2">M.S. in AI, Columbia (Dec 2027). B.Tech CSE, SRM, CGPA 9.44.</dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-wider text-emerald">Experience</dt>
            <dd className="mt-1 text-ink-2">
              Software engineer at Bank of America, 2022 to 2026: Java and Spring Boot backend for CashPro Search.
            </dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-wider text-emerald">Strongest skills</dt>
            <dd className="mt-1 text-ink-2">Python, PyTorch, LLM evaluation, agents (LangGraph), Java, Spring Boot, SQL</dd>
          </div>
          <div className="md:col-span-2">
            <dt className="font-mono text-xs uppercase tracking-wider text-emerald">This semester</dt>
            <dd className="mt-2 grid gap-2 sm:grid-cols-2">
              {projects.map((p) => (
                <Link key={p.href} href={p.href} className="rounded-lg border border-white/[0.06] px-3 py-2 hover:border-emerald/40">
                  <span className="block font-medium text-ink">{p.title}</span>
                  {p.role && <span className="text-sm text-ink-3">My part: {p.role}</span>}
                </Link>
              ))}
            </dd>
          </div>
        </dl>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={site.resume} target="_blank" rel="noopener noreferrer" className="btn btn-primary !py-2.5 text-sm">
            <FileText size={16} /> Résumé (PDF)
          </a>
          <a href={`mailto:${site.email}`} className="btn btn-ghost !py-2.5 text-sm">
            <Mail size={16} /> {site.email}
          </a>
        </div>
      </div>
    </motion.section>
  );
}
