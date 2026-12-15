"use client";

import { useState } from "react";
import MaskReveal from "./MaskReveal";
import { motion } from "framer-motion";
import { Cpu, Database, Server, Award, GraduationCap, Code2, Sparkles } from "lucide-react";

const skillGroups = [
  {
    title: "AI & ML Systems",
    icon: <Cpu size={22} className="text-[var(--primary)]" />,
    skills: ["Evaluation pipelines", "Control policies", "Drift detection", "Failure-mode metrics", "Shadow deployment"],
  },
  {
    title: "Modeling & Deep Learning",
    icon: <Database size={22} className="text-[var(--on-surface-variant)]" />,
    skills: ["Transformers", "XGBoost", "Probabilistic metrics", "Statistical modeling", "Entropy analysis"],
  },
  {
    title: "Backend & Infrastructure",
    icon: <Server size={22} className="text-[var(--on-surface-variant)]" />,
    skills: ["Spring Boot", "FastAPI", "OpenShift", "CI/CD Gates", "Model Serving"],
  },
];

const technologies = [
  { category: "AI & Machine Learning", items: ["Python", "PyTorch", "Transformers", "Scikit-learn", "XGBoost", "Time-series forecasting", "Keras", "OpenCV", "TensorFlow"] },
  { category: "Agents & LLMs", items: ["LangGraph", "Multi-agent systems", "Tool calling", "LoRA & full fine-tuning", "Hugging Face", "Google ADK", "FastAPI"] },
  { category: "ML Systems & Reliability", items: ["LLM Evaluation", "AI Reliability", "Model Governance", "Behavioral Testing", "LLM Guardrails", "Prompt Engineering", "PSI & KL Drift"] },
  { category: "Enterprise Backend", items: ["Java", "Spring Boot", "REST APIs", "SQL", "OpenShift", "Jenkins", "Ansible", "Linux", "JUnit"] },
];

const credentials = [
  { icon: <Award size={18} className="text-[var(--primary)]" />, title: "Kaggle Notebooks Expert", detail: "Rank 2,724 / 56,582 · Personal Best #707 · 10 Bronze Medals" },
  { icon: <GraduationCap size={18} className="text-[var(--on-surface-variant)]" />, title: "M.S. AI · Columbia University", detail: "Expected Dec 2027 · Finance & Operations Concentration", note: "Coursework: Natural Language Processing, Agentic AI, AI for OR and FE, ML for OR and FE" },
  { icon: <Award size={18} className="text-[var(--on-surface-variant)]" />, title: "ML & Deep Learning Certified", detail: "Kaggle & Deep Learning Specialization · 2025" },
  { icon: <GraduationCap size={18} className="text-[var(--on-surface-variant)]" />, title: "IELTS Certification", detail: "Band 8 / 9 · Dec 2025" },
];

const reveal = {
  initial: { opacity: 0, y: 12 } as const,
  whileInView: { opacity: 1, y: 0 } as const,
  viewport: { once: true, margin: "-60px" } as const,
  transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] },
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(skillGroups[0].title);
  const activeGroup = skillGroups.find((group) => group.title === activeCategory) ?? skillGroups[0];

  return (
    <section data-testid="skills-section" id="skills" className="py-16 md:py-24 px-5 md:px-8 border-b border-[rgba(255,255,255,0.08)]">
      <div className="max-w-[1280px] mx-auto">
        {/* Section Header */}
        <motion.div {...reveal} className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <span className="eyebrow-index">05</span>
            <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="w-6 h-px bg-[rgba(255,255,255,0.2)] origin-left" />
            <span className="font-code-sm text-[12px] text-[var(--text-muted)]">Skills</span>
          </div>
          <h2 className="font-headline-lg text-2xl sm:text-3xl md:text-4xl text-[var(--on-surface)]">
<MaskReveal>
            Tools I <span className="font-serif-italic font-normal text-[var(--on-surface-variant)]">reach for.</span>
          </MaskReveal>
</h2>
        </motion.div>

        {/* Interactive Skill Domains */}
        <motion.div {...reveal} className="mb-12">
          <div className="flex flex-wrap gap-2 mb-6">
            {skillGroups.map((group) => {
              const isActive = activeCategory === group.title;
              return (
                <button
                  key={group.title}
                  type="button"
                  onClick={() => setActiveCategory(group.title)}
                  className={`rounded-full border px-3.5 py-2 text-[13px] transition-all duration-200 ${
                    isActive
                      ? "border-[rgba(255,255,255,0.25)] bg-[rgba(255,255,255,0.08)] text-white"
                      : "border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)] text-[var(--text-muted)] hover:border-[rgba(255,255,255,0.2)]"
                  }`}
                >
                  {group.title}
                </button>
              );
            })}
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-2xl glass-panel border-[rgba(255,255,255,0.08)] p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="rounded-xl border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)] p-2.5">
                  {activeGroup.icon}
                </div>
                <div>
                  <h3 className="font-headline-md text-lg text-[var(--on-surface)]">{activeGroup.title}</h3>
                  <p className="font-code-sm text-xs text-[var(--text-muted)]">Core skills in this area</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {activeGroup.skills.map((s) => (
                  <span
                    key={s}
                    className="font-code-sm rounded-full border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)] px-3 py-1.5 text-xs text-[var(--on-surface-variant)]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[rgba(99,102,241,0.18)] bg-[rgba(99,102,241,0.08)] p-6">
              <div className="flex items-center gap-2 mb-3 text-[var(--on-surface-variant)]">
                <Sparkles size={16} />
                <span className="font-label-caps text-xs">Now and next</span>
              </div>
              <p className="font-body-md text-sm text-[var(--on-surface-variant)] leading-relaxed">
                Right now at Columbia I&apos;m fine-tuning small models to call tools, building agents that check their own numbers, and forecasting demand and prices. Next comes an industry capstone and AI in finance this spring, and I&apos;m looking for a Summer 2027 role building ML systems.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Explicit Technologies List */}
        <motion.div {...reveal} className="mb-14 p-6 sm:p-8 rounded-2xl glass-panel border-[rgba(255,255,255,0.08)]">
          <h3 className="font-headline-md text-lg text-[var(--on-surface)] mb-6 flex items-center gap-2">
            <Code2 size={20} className="text-[var(--primary)]" /> Technologies
          </h3>

          <div className="space-y-6">
            {technologies.map((tech) => (
              <div key={tech.category}>
                <span className="font-label-caps text-xs text-[var(--primary)] mb-2.5 block tracking-wider">
                  {tech.category}
                </span>
                <div className="flex flex-wrap gap-2">
                  {tech.items.map((item) => (
                    <span
                      key={item}
                      className="font-code-sm text-xs px-3 py-1.5 rounded-full border border-[rgba(255,255,255,0.1)] text-[var(--on-surface)] hover:border-[rgba(255,255,255,0.3)] hover:text-white transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Credentials Grid */}
        <motion.div {...reveal}>
          <h3 className="font-headline-md text-lg text-[var(--on-surface)] mb-6">
            Credentials &amp; Recognition
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {credentials.map((cred) => (
              <div
                key={cred.title}
                className="p-5 rounded-2xl glass-panel border-[rgba(255,255,255,0.08)] hover:border-[rgba(127,227,185,0.25)] transition-all duration-300"
              >
                <div>{cred.icon}</div>
                <h4 className="font-headline-md text-sm font-semibold text-[var(--on-surface)] mt-3">
                  {cred.title}
                </h4>
                <p className="font-code-sm text-xs text-[var(--text-muted)] mt-1.5 leading-relaxed">
                  {cred.detail}
                </p>
                {"note" in cred && cred.note && (
                  <p className="font-body-md text-xs text-[var(--on-surface-variant)] mt-2 leading-relaxed">
                    {cred.note}
                  </p>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
