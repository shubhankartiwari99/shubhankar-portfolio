"use client";

import Image from "next/image";
import MaskReveal from "./MaskReveal";
import { motion } from "framer-motion";
import { useRecruiterMode } from "./Providers";
import AnimatedCounter from "./AnimatedCounter";

const reveal = {
  initial: { opacity: 0, y: 12 } as const,
  whileInView: { opacity: 1, y: 0 } as const,
  viewport: { once: true, margin: "-60px" } as const,
  transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] },
};

export default function About() {
  const recruiterMode = useRecruiterMode();

  return (
    <section data-testid="about-section" id="about" className="py-16 md:py-24 px-5 md:px-8 border-b border-[rgba(255,255,255,0.08)]">
      <div className="max-w-[1280px] mx-auto">
        <motion.div {...reveal} className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="eyebrow-index">01</span>
            <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="w-6 h-px bg-[rgba(255,255,255,0.2)] origin-left" />
            <span className="font-code-sm text-[12px] text-[var(--text-muted)]">About</span>
          </div>
          <h2 className="font-headline-lg text-2xl sm:text-3xl md:text-4xl text-[var(--on-surface)]">
<MaskReveal>
            Backend engineer, <span className="font-serif-italic font-normal text-[var(--on-surface-variant)]">now in AI.</span>
          </MaskReveal>
</h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Photo Column */}
          <motion.div {...reveal} className="lg:col-span-3">
            <div className="relative aspect-square w-[200px] lg:w-full mx-auto overflow-hidden rounded-2xl border border-[rgba(255,255,255,0.08)] group bg-[rgba(255,255,255,0.02)]">
              <Image 
                src="/profile-black.jpg" 
                alt="Shubhankar Tiwari" 
                fill 
                sizes="(max-width: 1024px) 200px, 33vw"
                className="object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" 
                style={{ mixBlendMode: 'luminosity' }} 
              />
              <div className="absolute inset-0 border border-[rgba(127,227,185,0.0)] group-hover:border-[rgba(255,255,255,0.18)] rounded-2xl transition-all duration-700 pointer-events-none" />
            </div>
          </motion.div>

          {/* Narrative / Bullet Column */}
          <motion.div {...reveal} className="lg:col-span-6 space-y-4">
            {recruiterMode ? (
              <div className="p-6 rounded-2xl glass-panel border-[rgba(255,255,255,0.08)] h-full">
                <ul className="list-disc pl-5 space-y-3 font-body-md text-xs sm:text-sm text-[var(--on-surface-variant)] leading-relaxed">
                  <li>Software Engineer with 4+ years of experience in Java, Spring Boot, Microservices, and cloud-native deployments on OpenShift</li>
                  <li>Delivered 17+ production releases across 13 CashPro services; resolved 50+ production issues in enterprise fintech environments</li>
                  <li>Recognized as Subject Matter Expert (SME) for critical backend services, serving as the cross-team escalation point for production incidents and architecture decisions</li>
                  <li>Named inventor on a pending Bank of America patent application (2026) in AI for financial services</li>
                  <li>Kaggle Notebooks Expert (Rank #2,724 / 56,582) with certifications in ML, Deep Learning &amp; Computer Vision</li>
                  <li>Columbia projects: tool-calling fine-tuning of small Qwen2.5 models, two agents for a multi-agent investment committee, NYC taxi demand forecasting, EV charging price forecasting</li>
                  <li>Earlier personal projects: an LLM evaluation platform and a drift-aware fraud detection pipeline</li>
                  <li>M.S. in Artificial Intelligence at Columbia University (Expected Dec 2027, Concentration in Finance &amp; Operations). Coursework: Natural Language Processing, Agentic AI, AI for OR and FE, ML for OR and FE</li>
                </ul>
              </div>
            ) : (
              <div className="p-6 sm:p-8 rounded-2xl glass-panel border-[rgba(255,255,255,0.08)] h-full flex flex-col justify-center space-y-4 font-body-lg text-xs sm:text-sm md:text-base text-[var(--on-surface-variant)] leading-relaxed">
                <p>
                  I spent four years at Bank of America building and maintaining backend services for CashPro Search, part of the bank&apos;s digital banking platform for corporate clients. I picked up multiple Global Recognition Awards and got involved in AI initiatives there, and learned the ML side on my own: an LLM evaluation platform, a drift-aware fraud pipeline and Kaggle notebooks.
                </p>
                <p>
                  Now I&apos;m doing an M.S. in Artificial Intelligence at Columbia (Finance &amp; Operations concentration). This semester that meant four team projects: fine-tuning small models to call tools, building agents for an AI investment committee, and forecasting NYC taxi demand and electricity prices.
                </p>
              </div>
            )}
          </motion.div>

          {/* Quick Stat Cards */}
          <motion.div {...reveal} className="lg:col-span-3 grid grid-cols-2 lg:grid-cols-1 gap-4">
            <div className="p-5 rounded-2xl glass-panel border-[rgba(255,255,255,0.08)] hover:border-[rgba(255,255,255,0.18)] transition-colors">
              <div className="font-display-xl text-2xl sm:text-3xl text-[var(--primary)] font-bold">
                <AnimatedCounter value={4} suffix="+ Years" />
              </div>
              <div className="font-code-sm text-xs text-[var(--text-muted)] mt-1">
                Enterprise Production SWE
              </div>
            </div>

            <div className="p-5 rounded-2xl glass-panel border-[rgba(255,255,255,0.08)] hover:border-[rgba(255,255,255,0.18)] transition-colors">
              <div className="font-display-xl text-2xl sm:text-3xl text-[var(--on-surface)] font-bold">
                #2,724
              </div>
              <div className="font-code-sm text-xs text-[var(--text-muted)] mt-1">
                Kaggle Expert / 56.6K
              </div>
            </div>

            <div className="p-5 rounded-2xl glass-panel border-[rgba(255,255,255,0.08)] hover:border-[rgba(255,255,255,0.18)] transition-colors">
              <div className="font-display-xl text-2xl sm:text-3xl text-[var(--on-surface)] font-bold">
                9.44<span className="text-base text-[var(--text-muted)] font-normal">/10</span>
              </div>
              <div className="font-code-sm text-xs text-[var(--text-muted)] mt-1">
                B.Tech CSE GPA (SRM IST)
              </div>
            </div>

            <div className="p-5 rounded-2xl glass-panel border-[rgba(255,255,255,0.08)] hover:border-[rgba(255,255,255,0.18)] transition-colors">
              <div className="font-display-xl text-2xl sm:text-3xl text-[var(--on-surface)] font-bold">
                34
              </div>
              <div className="font-code-sm text-xs text-[var(--text-muted)] mt-1">
                Public ML Notebooks
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
