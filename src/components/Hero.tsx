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
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="max-w-[1280px] mx-auto px-5 md:px-8"
        >
          <Pills />
        </motion.div>

        {/* The name, full width, with Tiwari tucked under its right end */}
        <div className="relative mt-6 xl:mt-10" aria-hidden>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease }}
            className="flex justify-center"
          >
            <span className="hero-name hero-name-solo text-[14.2vw]">SHUBHANKAR</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.25, ease }}
            className="flex justify-end pr-[6%] xl:pr-[8vw] -mt-[1.2vw]"
          >
            <span className="font-serif-italic gradient-text-emerald text-[10vw] xl:text-[7.5vw] leading-none pr-[0.08em]">
              Tiwari
            </span>
          </motion.div>
        </div>

        {/* Intro on the left, a small portrait on the right. The portrait sits
            below Tiwari, so it never crosses into the name. */}
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 mt-8 xl:mt-10 flex flex-col-reverse md:flex-row md:items-end md:justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease }}
            className="max-w-[460px] md:pb-4"
          >
            <Intro />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease }}
            className="relative self-center md:self-auto shrink-0 aspect-square h-[220px] md:h-[260px] xl:h-[clamp(240px,34vh,340px)] md:mr-[2%] xl:mr-[4vw]"
            aria-hidden
          >
            <Image
              src="/profile-cutout.webp"
              alt=""
              fill
              priority
              sizes="(max-width: 768px) 220px, 340px"
              className="object-contain object-bottom hero-photo"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
