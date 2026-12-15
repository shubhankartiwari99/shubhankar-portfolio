"use client";

import MaskReveal from "./MaskReveal";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Shield, Trophy, Award, Calendar } from "lucide-react";
import { useRecruiterMode } from "./Providers";

const experiences = [
  {
    title: "Software Engineer I A · SME",
    company: "Bank of America",
    period: "Aug 2024 - Jul 2026",
    type: "Backend / Platform Engineering · SME",
    summary: "Subject Matter Expert for backend services behind CashPro Search, the search feature in Bank of America's CashPro platform for corporate clients.",
    narrative: [
      "Served as Subject Matter Expert (SME) for backend services behind CashPro Search, the search feature in CashPro, Bank of America's digital banking platform for corporate clients. For scale, Bank of America reports 550,000+ CashPro users across 40,000 companies.",
      "Owned OpenShift deployments, CI/CD configuration, release validation, and production stabilization across 17+ release cycles. First point of contact for cross-team production escalations and architectural decisions.",
      "Contributed to modernization initiatives including JDK 17, Spring 6, containerization, and cloud enablement across 13 CashPro services, improving team standing in vulnerability, security, and modernization metrics via Checkmarx and SonarQube scans. Orchestrated AI adoption initiatives for 50+ CashPro colleagues.",
      "Named inventor on a pending Bank of America patent application (2026) in AI for financial services. Led 10+ team discussions to refine the idea, architecture, and presentation.",
    ],
    bullets: [
      "Served as Subject Matter Expert (SME) for backend services behind CashPro Search, the search feature in Bank of America's CashPro platform for corporate clients",
      "Owned OpenShift deployments, CI/CD configuration, release validation, and production stabilization across 17+ release cycles",
      "Contributed to modernization across 13 CashPro services (JDK 17, Spring 6, containerization, cloud enablement). Orchestrated AI adoption initiatives for 50+ CashPro colleagues",
      "Diagnosed and resolved 50+ production issues involving SSL certificates, database connectivity, Drools dependencies, deployment failures, and privacy-related defects. Received 3+ awards",
      "Named inventor on a pending Bank of America patent application (2026) in AI for financial services. Led 10+ team discussions to refine the idea, architecture, and presentation",
    ],
    tags: ["Java", "Spring Boot", "REST APIs", "OpenShift", "CI/CD", "SQL", "Checkmarx", "SonarQube"],
    patent: true,
  },
  {
    title: "Software Engineer I B",
    company: "Bank of America",
    period: "Apr 2023 - Aug 2024",
    type: "Backend Engineering",
    summary: "Increasing ownership of backend services through feature development, production support, and service reliability improvements.",
    narrative: [
      "Engineered backend services for the CashPro Search platform within Bank of America's enterprise digital banking ecosystem.",
      "Took on increasing ownership of backend services through feature development, production support, and service reliability improvements.",
      "Diagnosed and resolved 20+ production incidents spanning application and infrastructure layers.",
    ],
    bullets: [
      "Engineered backend services for the CashPro Search platform within Bank of America's enterprise digital banking ecosystem",
      "Took on increasing ownership of backend services through feature development, production support, and service reliability improvements",
      "Diagnosed and resolved 20+ production incidents spanning application and infrastructure layers",
    ],
    tags: ["Java", "Spring Boot", "REST APIs", "Microservices", "SQL"],
  },
  {
    title: "Apprentice",
    company: "Bank of America",
    period: "Apr 2022 - Apr 2023",
    type: "Backend Engineering",
    summary: "Built foundational experience in enterprise software engineering on the CashPro Search platform.",
    narrative: [
      "Built foundational experience in enterprise software engineering by contributing to the CashPro Search platform using Java, Spring Boot, and Agile delivery practices.",
      "Assisted with feature development, defect resolution, and production support while collaborating with senior engineers.",
    ],
    bullets: [
      "Built foundational experience in enterprise software engineering contributing to the CashPro Search platform using Java, Spring Boot, and Agile delivery",
      "Assisted with feature development, defect resolution, and production support while collaborating with senior engineers",
    ],
    tags: ["Java", "Spring Boot", "JUnit", "Microservices", "Agile"],
  },
  {
    title: "Product Development Trainee",
    company: "HighRadius Technologies",
    period: "Aug 2021 - Mar 2022",
    type: "Full-Stack Development",
    summary: "Full-stack modules for Order-to-Cash and Treasury systems at a fintech company.",
    narrative: [
      "Worked as a full-stack developer on one of the top products of HighRadius Technologies, a fin-tech company delivering Order-to-Cash and deduction management systems.",
      "Developed Java and Python services, delivering production code changes to a live environment across Agile sprints.",
    ],
    bullets: [
      "Built full-stack modules for Order-to-Cash and Treasury Systems using Java, JavaScript, Python",
      "Delivered production code changes to a live environment across Agile sprints",
    ],
    tags: ["Java", "JavaScript", "Python", "HTML", "Agile"],
  },
  {
    title: "Data Science & Analytics Intern",
    company: "The Sparks Foundation",
    period: "Oct 2020 - Nov 2020",
    type: "Data Science",
    summary: "Applied supervised and unsupervised ML algorithms across varied datasets.",
    narrative: [
      "Used supervised and unsupervised Machine Learning algorithms on varied types of datasets, building foundational experience in data science workflows.",
    ],
    bullets: [
      "Applied supervised and unsupervised ML algorithms across varied types of datasets",
    ],
    tags: ["Python", "Scikit-learn", "Pandas", "Machine Learning"],
  },
];

const companyMeta: Record<string, { location?: string }> = {
  "Bank of America": { location: "Hyderabad, India" },
  "HighRadius Technologies": { location: "Delhi, India" },
};

// Consecutive roles at the same company share one card, like on a resume.
const companyGroups = experiences.reduce<{ company: string; roles: (typeof experiences)[number][] }[]>(
  (groups, exp) => {
    const last = groups[groups.length - 1];
    if (last && last.company === exp.company) last.roles.push(exp);
    else groups.push({ company: exp.company, roles: [exp] });
    return groups;
  },
  []
);

const startOf = (period: string) => period.split(" - ")[0];
const endOf = (period: string) => period.split(" - ")[1] ?? period;

const reveal = {
  initial: { opacity: 0, y: 12 } as const,
  whileInView: { opacity: 1, y: 0 } as const,
  viewport: { once: true, margin: "-60px" } as const,
  transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] },
};

export default function Experience() {
  const recruiterMode = useRecruiterMode();
  const [expanded, setExpanded] = useState<number | null>(0);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <section data-testid="experience-section" id="experience" className="py-16 md:py-24 px-5 md:px-8 border-b border-[rgba(255,255,255,0.08)] relative">
      <div className="max-w-[1280px] mx-auto">
        <motion.div {...reveal} className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <span className="eyebrow-index">03</span>
            <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="w-6 h-px bg-[rgba(255,255,255,0.2)] origin-left" />
            <span className="font-code-sm text-[12px] text-[var(--text-muted)]">Experience</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="font-headline-lg text-2xl sm:text-3xl md:text-4xl text-[var(--on-surface)]">
<MaskReveal>
                Where I&apos;ve <span className="font-serif-italic font-normal text-[var(--on-surface-variant)]">worked.</span>
              </MaskReveal>
</h2>
              <p className="font-body-md text-[var(--text-muted)] max-w-2xl mt-2 text-sm sm:text-base">
                Four years of backend engineering at Bank of America on the services behind CashPro Search, plus a pending patent application.
              </p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] self-start md:self-auto">
              <span className="font-code-sm text-xs text-[var(--text-muted)]">Apr 2022 to Jul 2026 · Bank of America</span>
            </div>
          </div>
        </motion.div>

        {/* Experience: one card per company, roles listed inside */}
        <div className="space-y-5">
          {companyGroups.map((group, g) => {
            const meta = companyMeta[group.company] ?? {};
            const multi = group.roles.length > 1;
            const span = `${startOf(group.roles[group.roles.length - 1].period)} – ${endOf(group.roles[0].period)}`;
            return (
              <motion.div
                key={group.company}
                initial={reveal.initial}
                whileInView={reveal.whileInView}
                viewport={reveal.viewport}
                transition={{ ...reveal.transition, delay: g * 0.04 }}
                onMouseMove={handleCardMouseMove}
                className={`rounded-2xl glass-panel spotlight-card relative ${
                  group.roles.some((r) => r.patent)
                    ? "border-[rgba(245,158,11,0.18)]"
                    : "border-[rgba(255,255,255,0.08)]"
                }`}
              >
                {/* Company heading */}
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-5 sm:px-6 pt-5 sm:pt-6">
                  <h3 className="font-headline-md text-lg sm:text-xl font-semibold text-[var(--on-surface)]">
                    {group.company}
                    {meta.location && (
                      <span className="font-normal text-sm text-[var(--text-muted)]"> · {meta.location}</span>
                    )}
                  </h3>
                  <span className="font-code-sm text-xs text-[var(--text-muted)]">{span}</span>
                </div>

                {/* Roles */}
                <div className={`mt-3 ${multi ? "mx-5 sm:mx-6 mb-2 border-l border-[rgba(255,255,255,0.12)]" : "px-5 sm:px-6 pb-1"}`}>
                  {group.roles.map((exp) => {
                    const i = experiences.indexOf(exp);
                    return (
                      <div
                        key={`${exp.company}-${exp.period}`}
                        className={`relative group ${multi ? "pl-5 sm:pl-6 py-4" : "py-3"} ${
                          multi ? "border-b border-[rgba(255,255,255,0.05)] last:border-b-0" : ""
                        }`}
                      >
                        {multi && (
                          <span
                            aria-hidden
                            className="absolute -left-[4px] top-[1.45rem] w-[7px] h-[7px] rounded-full bg-[#0a0a0a] border border-[rgba(255,255,255,0.4)] group-hover:border-white transition-colors"
                          />
                        )}
                        <button
                          type="button"
                          onClick={() => setExpanded(expanded === i ? null : i)}
                          aria-expanded={expanded === i}
                          className="w-full flex items-start justify-between gap-4 text-left cursor-pointer focus:outline-none"
                        >
                          <div className="flex-1">
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mb-1.5">
                              <h4 className="font-headline-md text-sm sm:text-base font-semibold text-[var(--on-surface)]">
                                {exp.title}
                              </h4>
                              {exp.patent && (
                                <span className="font-code-sm inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] text-amber-300 border border-[rgba(245,158,11,0.3)]">
                                  <Shield size={11} /> Patent pending
                                </span>
                              )}
                            </div>
                            <p className="font-code-sm text-xs text-[var(--text-muted)] flex items-center gap-2 mb-2">
                              <Calendar size={12} /> {exp.period} &bull; {exp.type}
                            </p>
                            <p className="font-body-md text-xs sm:text-sm text-[var(--on-surface-variant)] leading-relaxed">
                              {exp.summary}
                            </p>
                          </div>
                          <div className="p-2 rounded-lg bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] text-[var(--text-muted)] group-hover:text-white group-hover:border-[rgba(255,255,255,0.18)] transition-colors">
                            <ChevronDown
                              size={18}
                              className={`transition-transform duration-300 ${expanded === i ? "rotate-180" : ""}`}
                            />
                          </div>
                        </button>

                        <AnimatePresence initial={false}>
                          {expanded === i && (
                            <motion.div
                              key="details"
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.25 }}
                              className="overflow-hidden"
                            >
                              <div className="mt-4 pt-4 border-t border-[rgba(255,255,255,0.08)]">
                                {recruiterMode ? (
                                  <ul className="list-disc pl-5 space-y-2 font-body-md text-xs sm:text-sm text-[var(--on-surface-variant)]">
                                    {exp.bullets.map((b) => (
                                      <li key={b} className="leading-relaxed">{b}</li>
                                    ))}
                                  </ul>
                                ) : (
                                  <div className="space-y-3 font-body-md text-xs sm:text-sm text-[var(--on-surface-variant)] leading-relaxed">
                                    {exp.narrative.map((p) => (
                                      <p key={p}>{p}</p>
                                    ))}
                                  </div>
                                )}
                                <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-[rgba(255,255,255,0.04)]">
                                  {exp.tags.map((tag) => (
                                    <span
                                      key={tag}
                                      className="font-code-sm text-[11px] px-2.5 py-1 rounded bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] text-[var(--text-muted)]"
                                    >
                                      {tag}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Global Recognition Awards Subsection */}
        <motion.div {...reveal} className="mt-14">
          <div className="flex items-center gap-2 mb-6">
            <Trophy size={18} className="text-amber-300" />
            <h3 className="font-headline-md text-lg sm:text-xl text-[var(--on-surface)]">
              Bank of America · Global Recognition Awards
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { tier: "Gold Award", color: "#f59e0b", bg: "rgba(245,158,11,0.08)", border: "rgba(245,158,11,0.25)", reason: "Backend delivery, release ownership, & cross-team SME lead" },
              { tier: "Silver Award", color: "#94a3b8", bg: "rgba(148,163,184,0.08)", border: "rgba(148,163,184,0.25)", reason: "Cloud enablement & OpenShift service containerization" },
              { tier: "Bronze Award", color: "#cd7f32", bg: "rgba(205,127,50,0.08)", border: "rgba(205,127,50,0.25)", reason: "Production incident stabilization & rapid defect triage" },
            ].map((award) => (
              <div
                key={award.tier}
                onMouseMove={handleCardMouseMove}
                className="p-5 rounded-2xl glass-panel spotlight-card transition-all duration-300 hover:-translate-y-1"
                style={{ borderColor: award.border }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Award size={18} style={{ color: award.color }} />
                  <span className="font-label-caps text-xs font-bold tracking-wider" style={{ color: award.color }}>
                    {award.tier}
                  </span>
                </div>
                <p className="font-code-sm text-xs text-[var(--text-muted)]">
                  Global Recognition &bull; BofA
                </p>
                <p className="font-body-md text-xs sm:text-sm text-[var(--on-surface-variant)] mt-2 leading-relaxed">
                  {award.reason}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
