"use client";

import MaskReveal from "./MaskReveal";
import { motion } from "framer-motion";
import { Cpu, ShieldCheck, Database, GitBranch } from "lucide-react";

const reveal = {
  initial: { opacity: 0, y: 12 } as const,
  whileInView: { opacity: 1, y: 0 } as const,
  viewport: { once: true, margin: "-60px" } as const,
  transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] },
};

const tenets = [
  {
    num: "01",
    title: "Reliability Over Hype",
    description: "Catching failures before users do: a fact checker that traces an agent's numbers back to source data, and red-team tests for its guardrails.",
    icon: <Cpu size={22} className="text-[var(--primary)]" />,
  },
  {
    num: "02",
    title: "Honest Validation",
    description: "Time-ordered validation, so a forecast is only judged on months it never trained on, and simple baselines every model has to beat.",
    icon: <ShieldCheck size={22} className="text-[var(--on-surface)]" />,
  },
  {
    num: "03",
    title: "Production Rigor",
    description: "Four years of backend engineering at Bank of America on CashPro Search: releases, deployments and production support for a platform corporate clients use every day.",
    icon: <Database size={22} className="text-[var(--on-surface)]" />,
  },
  {
    num: "04",
    title: "Small Models, Real Tools",
    description: "Fine-tuning 0.5B and 1.5B models to call tools, and measuring what they forget along the way.",
    icon: <GitBranch size={22} className="text-[var(--on-surface)]" />,
  },
];

export default function Overview() {
  return (
    <section id="overview" className="py-16 md:py-24 px-5 md:px-8 border-b border-[rgba(255,255,255,0.08)]">
      <div className="max-w-[1280px] mx-auto">
        <motion.div {...reveal} className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <span className="eyebrow-index">04</span>
            <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="w-6 h-px bg-[rgba(255,255,255,0.2)] origin-left" />
            <span className="font-code-sm text-[12px] text-[var(--text-muted)]">How I work</span>
          </div>
          <h2 className="font-headline-lg text-2xl sm:text-3xl md:text-4xl text-[var(--on-surface)]">
<MaskReveal>
            Systems thinking, <span className="font-serif-italic font-normal text-[var(--on-surface-variant)]">applied to AI.</span>
          </MaskReveal>
</h2>
        </motion.div>

        {/* 4 Tenets Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {tenets.map((tenet, idx) => (
            <motion.div
              key={tenet.num}
              initial={reveal.initial}
              whileInView={reveal.whileInView}
              viewport={reveal.viewport}
              transition={{ ...reveal.transition, delay: idx * 0.05 }}
              className="p-6 rounded-2xl glass-panel group hover:border-[rgba(255,255,255,0.18)] hover:bg-[rgba(255,255,255,0.04)] transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-code-sm text-xs font-bold text-[var(--text-muted)] group-hover:text-[var(--primary)] transition-colors">
                    [{tenet.num}]
                  </span>
                  <div className="p-2 rounded-lg bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)]">
                    {tenet.icon}
                  </div>
                </div>
                <h3 className="font-headline-md text-lg text-[var(--on-surface)] mb-2 font-semibold">
                  {tenet.title}
                </h3>
                <p className="font-body-md text-xs text-[var(--text-muted)] leading-relaxed">
                  {tenet.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
