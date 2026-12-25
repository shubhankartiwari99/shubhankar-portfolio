"use client";

import Image from "next/image";
import MaskReveal from "./MaskReveal";
import { motion } from "framer-motion";
import { useRecruiterMode } from "./Providers";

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
                  <li>Technical Fellow, Columbia AI Alignment Club (Fall 2026): 8-week AI safety reading and discussion group</li>
                </ul>
              </div>
            ) : (
              <div className="p-6 sm:p-8 rounded-2xl glass-panel border-[rgba(255,255,255,0.08)] h-full flex flex-col justify-center space-y-4 font-body-lg text-xs sm:text-sm md:text-base text-[var(--on-surface-variant)] leading-relaxed">
                <p>
                  I&apos;m doing my M.S. in Artificial Intelligence at Columbia, after four years as a software engineer at Bank of America. Right now I&apos;m looking for a Summer 2027 internship where I can build LLM and agent systems, ideally in finance.
                </p>
                <p>
                  At Bank of America I worked on backend services for CashPro in Java and Spring Boot. Near the end I led AI adoption for my team, and I&apos;m a named inventor on a pending patent application for AI in financial services. I also picked up a few Global Recognition Awards along the way.
                </p>
                <p>
                  Columbia has been about going deeper on the AI side. In Fall 2026 I built the fact-checking and market-briefing agents for an AI investment committee, which got 321 of 324 key figures right while a plain chatbot managed 4 of 108. In NLP, our team fine-tuned Qwen2.5 for tool calling, and the 1.5B model ended up beating Qwen&apos;s own 1.5B Instruct on BFCL non-live. I also handled validation and evaluation for a taxi demand forecasting project across 262 NYC zones.
                </p>
                <p>
                  Day to day I work in Python, PyTorch, Hugging Face, LangGraph and FastAPI. I was a Technical Fellow in the Columbia AI Alignment Club and I&apos;m a Kaggle Notebooks Expert.
                </p>
                <p>
                  If you&apos;re hiring for AI or ML engineering roles, especially in fintech, I&apos;d like to hear from you.
                </p>
              </div>
            )}
          </motion.div>

          {/* Quick Stat Cards */}
          <motion.div {...reveal} className="lg:col-span-3 grid grid-cols-2 lg:grid-cols-1 gap-4">
            <div className="p-5 rounded-2xl glass-panel border-[rgba(255,255,255,0.08)] hover:border-[rgba(255,255,255,0.18)] transition-colors">
              <div className="font-display-xl text-2xl sm:text-3xl text-[var(--primary)] font-bold">
                4+ Years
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
