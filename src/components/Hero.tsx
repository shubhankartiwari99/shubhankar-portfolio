"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Terminal, FileText, Briefcase } from "lucide-react";
import HeroCanvas from "./HeroCanvas";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

function Pills() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="font-code-sm inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#131313] border border-[rgba(127,227,185,0.25)] text-[var(--primary)] text-[11px]">
        <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary)] status-pulse" />
        Open to Summer 2027 ML/AI internships
      </span>
    </div>
  );
}

function Intro() {
  return (
    <div className="space-y-5">
      <p className="font-body-md text-[15px] md:text-[17px] leading-relaxed text-[var(--on-surface-variant)]">
        Four years of backend engineering at Bank of America, now an{" "}
        <span className="text-white">AI grad student at Columbia</span>.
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

export default function Hero() {
  return (
    <section
      data-testid="hero-section"
      id="top"
      className="relative overflow-hidden border-b border-[rgba(255,255,255,0.06)] flex flex-col justify-center md:min-h-[80svh] xl:min-h-[100svh]"
    >
      <h1 className="sr-only">Shubhankar Tiwari</h1>

      <div className="absolute inset-0 opacity-50 pointer-events-none" aria-hidden>
        <HeroCanvas />
      </div>

      <div className="relative z-10 w-full pt-28 pb-16 xl:pt-24 xl:pb-20">
        {/* Small round photo at the top, with the status pill beside it */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="max-w-[1280px] mx-auto px-5 md:px-8 flex items-center gap-4 md:gap-5"
        >
          <div className="relative shrink-0 w-[72px] h-[72px] md:w-[88px] md:h-[88px] xl:w-[104px] xl:h-[104px] rounded-full overflow-hidden ring-1 ring-[rgba(255,255,255,0.14)] shadow-[0_0_40px_rgba(127,227,185,0.12)]">
            <Image
              src="/profile-black.jpg"
              alt="Shubhankar Tiwari"
              fill
              priority
              sizes="104px"
              className="object-cover object-[50%_30%]"
            />
          </div>
          <Pills />
        </motion.div>

        {/* The name: SHUBHANKAR, with Tiwari at about seven tenths of its size,
            lined up under its right end. Both are no larger than before. */}
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 mt-8 xl:mt-10" aria-hidden>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease }}
            className="inline-block -ml-[0.08em] text-[12.4vw] md:text-[11vw] xl:text-[min(10.5vw,150px)]"
          >
            <span className="block hero-name hero-name-solo">SHUBHANKAR</span>
            <div className="text-right text-[0.7em] leading-none -mt-[0.02em] pr-[0.12em]">
              <span className="inline-block font-serif-italic gradient-text-emerald pr-[0.08em]">Tiwari</span>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease }}
          className="max-w-[1280px] mx-auto px-5 md:px-8 mt-10 xl:mt-14"
        >
          <div className="max-w-[460px]">
            <Intro />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
