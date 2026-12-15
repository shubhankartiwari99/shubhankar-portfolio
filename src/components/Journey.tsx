"use client";

import { motion } from "framer-motion";

const milestones = [
  {
    title: "M.S. in Artificial Intelligence",
    place: "Columbia University · Finance & Operations",
    line: "First semester almost done: four team projects in tool-calling models, agents and forecasting.",
    year: "2026 – 2027",
    columbia: true,
  },
  {
    title: "Software Engineer I A · SME",
    place: "Bank of America",
    line: "Subject Matter Expert for the backend services behind CashPro Search. Named inventor on a pending patent application.",
    year: "2024 – 2026",
  },
  {
    title: "Software Engineer I B",
    place: "Bank of America",
    line: "Feature work, production support and service reliability on CashPro Search.",
    year: "2023 – 2024",
  },
  {
    title: "Apprentice",
    place: "Bank of America",
    line: "Started on CashPro Search with Java, Spring Boot and Agile delivery.",
    year: "2022 – 2023",
  },
  {
    title: "Kaggle Notebooks Expert",
    place: "Top 4.8% globally",
    line: "#2,724 of 56,582 (best #707), 34 notebooks and 10 bronze medals.",
    year: "2022 – now",
  },
  {
    title: "B.Tech in Computer Science",
    place: "SRM IST",
    line: "GPA 9.44/10, First Class with Distinction.",
    year: "2018 – 2022",
  },
];

const reveal = {
  initial: { opacity: 0, y: 12 } as const,
  whileInView: { opacity: 1, y: 0 } as const,
  viewport: { once: true, margin: "-60px" } as const,
  transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] },
};

export default function Journey() {
  return (
    <section data-testid="journey-section" id="journey" className="py-16 md:py-24 px-5 md:px-8 border-b border-[rgba(255,255,255,0.08)] relative">
      <div className="max-w-[1280px] mx-auto">
        <motion.div {...reveal} className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <span className="eyebrow-index">06</span>
            <span className="w-6 h-px bg-[rgba(255,255,255,0.2)]" />
            <span className="font-code-sm text-[12px] text-[var(--text-muted)]">Journey</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="font-headline-lg text-2xl sm:text-3xl md:text-4xl text-[var(--on-surface)]">
                How I <span className="font-serif-italic font-normal text-[var(--on-surface-variant)]">got here.</span>
              </h2>
              <p className="font-body-md text-[var(--text-muted)] max-w-2xl mt-2 text-sm sm:text-base">
                Computer science at SRM, four years at Bank of America, Kaggle on the side, and now an AI master&apos;s at Columbia.
              </p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] self-start md:self-auto">
              <span className="font-code-sm text-xs text-[var(--text-muted)]">2018 to 2027</span>
            </div>
          </div>
        </motion.div>

        {/* Compact timeline: one line per step; full detail lives in Experience */}
        <ol className="relative border-l border-[rgba(255,255,255,0.12)] ml-2 sm:ml-3">
          {milestones.map((m, idx) => (
            <motion.li
              key={m.title}
              initial={reveal.initial}
              whileInView={reveal.whileInView}
              viewport={reveal.viewport}
              transition={{ ...reveal.transition, delay: idx * 0.04 }}
              className="relative pl-6 sm:pl-8 py-4 group"
            >
              <span
                aria-hidden
                className={`absolute -left-[5px] top-[1.4rem] w-[9px] h-[9px] rounded-full border transition-colors duration-200 ${
                  m.columbia
                    ? "bg-[var(--primary)] border-[var(--primary)]"
                    : "bg-[#0a0a0a] border-[rgba(255,255,255,0.35)] group-hover:border-white"
                }`}
              />
              <div className="grid gap-1 sm:grid-cols-[8.5rem_1fr] sm:gap-6">
                <span
                  className={`font-code-sm text-xs pt-0.5 ${
                    m.columbia ? "text-[var(--primary)]" : "text-[var(--text-muted)]"
                  }`}
                >
                  {m.year}
                </span>
                <div>
                  <h3 className="font-headline-md text-sm sm:text-base font-semibold text-[var(--on-surface)]">
                    {m.title}
                    <span className="font-normal text-[var(--text-muted)]"> · {m.place}</span>
                  </h3>
                  <p className="font-body-md text-xs sm:text-sm text-[var(--on-surface-variant)] leading-relaxed mt-1">
                    {m.line}
                  </p>
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
