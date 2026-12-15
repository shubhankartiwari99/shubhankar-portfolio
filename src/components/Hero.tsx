"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { GraduationCap, ArrowUpRight, Terminal, Award, FileText, Briefcase } from "lucide-react";
import HeroCanvas from "./HeroCanvas";
import AnimatedCounter from "./AnimatedCounter";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const stats = [
  { key: "yrs", value: <AnimatedCounter value={4} suffix="+ yrs" />, label: "Backend engineering at Bank of America" },
  { key: "ms", value: "M.S. AI", label: "Columbia University, Dec 2027" },
  { key: "kaggle", value: "Top 4.8%", label: "Kaggle Notebooks Expert, #2,724" },
  { key: "patent", value: "Patent", label: "Named inventor, application pending" },
];

function Pills() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="font-code-sm inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#131313] border border-[rgba(127,227,185,0.25)] text-[var(--primary)] text-[11px]">
        <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary)] status-pulse" />
        Open to Summer 2027 ML internships
      </span>
      <span className="font-code-sm inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#131313] border border-[rgba(255,255,255,0.1)] text-[var(--on-surface-variant)] text-[11px]">
        <GraduationCap size={13} />
        Columbia M.S. AI &apos;27
      </span>
      <span className="font-code-sm inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#131313] border border-[rgba(255,255,255,0.1)] text-[var(--on-surface-variant)] text-[11px]">
        <Award size={12} />
        Patent pending
      </span>
    </div>
  );
}

function Intro() {
  return (
    <div className="space-y-5">
      <p className="font-body-md text-[15px] leading-relaxed text-[var(--on-surface-variant)]">
        Software engineer, now an AI grad student. Four years on backend services for{" "}
        <span className="text-white">CashPro Search</span> at Bank of America. This fall at Columbia:{" "}
        <span className="text-white">LLM agents, tool-calling models and forecasting.</span>
      </p>
      <div className="flex flex-wrap items-center gap-2.5">
        <a
          href="#projects"
          className="font-code-sm inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black font-medium text-xs hover:bg-[#e6e6e6] transition-all active:scale-95"
        >
          See my work <ArrowUpRight size={14} />
        </a>
        <a
          href="/Shubhankar_Tiwari_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="font-code-sm inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[rgba(255,255,255,0.14)] text-[var(--on-surface)] text-xs hover:border-[rgba(255,255,255,0.3)] hover:text-white transition-all active:scale-95"
        >
          <FileText size={14} /> Résumé
        </a>
        <a
          href="#experience"
          className="font-code-sm inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[rgba(255,255,255,0.08)] text-[var(--text-muted)] text-xs hover:text-white hover:border-[rgba(255,255,255,0.2)] transition-all active:scale-95"
        >
          <Briefcase size={14} /> Experience
        </a>
        <a
          href="#terminal"
          className="font-code-sm inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[rgba(255,255,255,0.08)] text-[var(--text-muted)] text-xs hover:text-white hover:border-[rgba(255,255,255,0.2)] transition-all active:scale-95"
        >
          <Terminal size={14} /> Terminal
        </a>
      </div>
    </div>
  );
}

function Stats() {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-5">
      {stats.map((s) => (
        <div key={s.key} className="border-t border-[rgba(255,255,255,0.1)] pt-3">
          <dt className="font-headline-md text-xl text-white">{s.value}</dt>
          <dd className="font-code-sm text-[11px] leading-snug text-[var(--text-muted)] mt-1">{s.label}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function Hero() {
  return (
    <section
      data-testid="hero-section"
      id="top"
      className="relative overflow-hidden border-b border-[rgba(255,255,255,0.06)] xl:min-h-[100svh]"
    >
      <h1 className="sr-only">Shubhankar Tiwari</h1>

      {/* Outline for the copy of the name that sits over the photo. Drawn from
          the letters' filled shape instead of text-stroke, because phone
          browsers stroke the font's overlapping inner contours and show boxes
          inside the letters. */}
      <svg width="0" height="0" className="absolute" aria-hidden focusable="false">
        <filter id="hero-name-outline" x="-2%" y="-10%" width="104%" height="120%" colorInterpolationFilters="sRGB">
          <feMorphology in="SourceAlpha" operator="dilate" radius="0.75" result="grown" />
          <feComposite in="grown" in2="SourceAlpha" operator="out" result="ring" />
          <feFlood floodColor="#ffffff" floodOpacity="0.28" />
          <feComposite in2="ring" operator="in" />
        </filter>
      </svg>

      <div className="absolute inset-0 opacity-50 pointer-events-none" aria-hidden>
        <HeroCanvas />
      </div>

      {/* Pills: top on every size. On large screens they sit just above the
          name, tied to its 19vh position so they never overlap the letters. */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease }}
        className="relative z-30 max-w-[1280px] mx-auto px-5 md:px-8 pt-28 xl:absolute xl:inset-x-0 xl:pt-0 xl:top-[max(5.5rem,calc(19vh-2.75rem))]"
      >
        <Pills />
      </motion.div>

      {/* Stage: name, photo, then the name again over the photo */}
      <div
        className="relative mt-4 h-[clamp(400px,112vw,660px)] xl:absolute xl:inset-0 xl:mt-0 xl:h-auto"
        aria-hidden
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease }}
          className="absolute inset-x-0 top-[4%] xl:top-[19vh] flex justify-center z-0"
        >
          <span className="hero-name hero-name-fill text-[14.2vw]">SHUBHANKAR</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease }}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[90%] xl:h-[76vh] aspect-square z-10"
        >
          <Image
            src="/profile-cutout.webp"
            alt=""
            fill
            priority
            sizes="(max-width: 1280px) 112vw, 76vh"
            className="object-contain object-bottom hero-photo"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease }}
          className="absolute inset-x-0 top-[4%] xl:top-[19vh] flex justify-center z-20 pointer-events-none"
        >
          <span className="hero-name hero-name-outline text-[14.2vw]">SHUBHANKAR</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, delay: 0.25, ease }}
          className="absolute z-20 right-[5%] bottom-[9%] xl:bottom-auto xl:top-[calc(19vh+10.5vw)] xl:right-[8vw]"
        >
          <span className="font-serif-italic gradient-text-emerald text-[15vw] xl:text-[7.5vw] leading-none pr-[0.08em]">
            Tiwari
          </span>
        </motion.div>

        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[var(--bg)] to-transparent z-20 pointer-events-none" />
      </div>

      {/* Below the stage on small screens, in the bottom corners on large ones.
          The wrapper itself must not animate: a transform on it would make it the
          positioning parent of the corner blocks and they would jump on load. */}
      <div className="relative z-30 max-w-[1280px] mx-auto px-5 md:px-8 pb-14 pt-2 grid gap-10 md:grid-cols-2 xl:block xl:p-0 xl:static">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease }}
          className="xl:absolute xl:z-30 xl:left-[max(2rem,calc((100vw-1280px)/2+2rem))] xl:bottom-16 xl:w-[340px]"
        >
          <Intro />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35, ease }}
          className="xl:absolute xl:z-30 xl:right-[max(2rem,calc((100vw-1280px)/2+2rem))] xl:bottom-16 xl:w-[320px]"
        >
          <Stats />
        </motion.div>
      </div>
    </section>
  );
}
