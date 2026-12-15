"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Download, GraduationCap, Server } from "lucide-react";
import HeroCanvas from "./HeroCanvas";
import SocialIcons from "./SocialIcons";
import { useRecruiter } from "./Recruiter";
import { site } from "@/lib/site";
import type { Profile } from "@/lib/content";

// Types each focus area out, holds it, deletes it, then moves to the next.
function useTypewriter(words: string[]) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = setTimeout(() => setText(words[0]), 0);
      return () => clearTimeout(t);
    }
    const word = words[index % words.length];
    let delay = deleting ? 35 : 70;
    if (!deleting && text === word) delay = 1800;
    if (deleting && text === "") delay = 300;
    const t = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => i + 1);
      } else setText(word.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, index, words]);

  return text;
}

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.25, 0.1, 0.25, 1] as const },
});

export default function Hero({ profile }: { profile: Profile }) {
  const typed = useTypewriter(profile.focus);
  const { on: recruiter } = useRecruiter();

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28">
      {!recruiter && <HeroCanvas />}

      <div className="container-x relative z-10 grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.div {...fadeUp(0)}>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-emerald/25 bg-emerald/[0.08] px-3.5 py-1.5 font-mono text-xs text-emerald shadow-[0_0_18px_rgba(0,255,157,0.12)]">
              <span className="pulse-dot" aria-hidden="true" />
              {profile.available}
            </span>
          </motion.div>

          <motion.p {...fadeUp(0.08)} className="mt-7 text-xl text-ink-3 md:text-2xl">
            Hey there, I&apos;m
          </motion.p>
          <motion.h1
            {...fadeUp(0.14)}
            className="mt-1 font-display text-[clamp(3rem,8.5vw,6.5rem)] font-extrabold leading-[0.95] tracking-tight text-ink"
          >
            Shubhankar
            <br />
            <span className="gradient-text">Tiwari</span>
          </motion.h1>

          <motion.p {...fadeUp(0.22)} className="mt-6 min-h-[2.2em] font-display text-2xl font-bold text-ink md:text-3xl">
            I work on{" "}
            <span className="caret text-emerald" aria-live="off">
              {typed}
            </span>
            <span className="sr-only">{profile.focus.join(", ")}</span>
          </motion.p>

          <motion.p {...fadeUp(0.3)} className="mt-4 max-w-xl text-lg leading-relaxed text-ink-3">
            {profile.intro}
          </motion.p>

          <motion.ul {...fadeUp(0.36)} className="mt-6 flex flex-wrap gap-2" aria-label="Main tools">
            {profile.heroStack.map((s) => (
              <li key={s} className="chip">
                {s}
              </li>
            ))}
          </motion.ul>

          <motion.div {...fadeUp(0.42)} className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn btn-primary">
              View my work <ArrowRight size={17} />
            </a>
            <a href={site.resume} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <Download size={17} /> Download CV
            </a>
          </motion.div>

          <motion.div {...fadeUp(0.48)} className="mt-8 flex items-center gap-4">
            <span className="text-sm text-ink-4">Find me on</span>
            <SocialIcons />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="relative mx-auto aspect-square w-full max-w-[400px]"
        >
          <div className="absolute inset-[6%] rounded-full bg-emerald/20 blur-3xl" aria-hidden="true" />
          <div className="photo-ring absolute inset-[8%] rounded-full" aria-hidden="true" />
          <div className="absolute inset-[calc(8%_+_5px)] overflow-hidden rounded-full border-4 border-[#06080e] bg-[#0b0f19]">
            <Image
              src="/profile-black.jpg"
              alt="Shubhankar Tiwari"
              fill
              priority
              sizes="(min-width: 1024px) 360px, 80vw"
              className="object-cover"
            />
          </div>

          <div className="float-a glass absolute -right-2 -top-6 w-[230px] rounded-xl p-3.5 shadow-2xl sm:-right-10 md:w-[255px]">
            <div className="mb-2.5 flex gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            </div>
            <pre className="font-mono text-[11px] leading-relaxed text-ink-2 md:text-xs">
              <span className="text-indigo">const</span> <span className="text-cyan">shubhankar</span> = {"{"}
              {"\n  "}school: <span className="text-amber">&quot;Columbia&quot;</span>,
              {"\n  "}focus: [<span className="text-amber">&quot;LLM eval&quot;</span>, <span className="text-amber">&quot;agents&quot;</span>],
              {"\n  "}shipping: <span className="text-emerald">true</span>,
              {"\n"}
              {"}"};
            </pre>
          </div>

          <div className="float-b glass absolute -left-3 bottom-[12%] flex items-center gap-3 rounded-xl px-4 py-3 shadow-2xl sm:-left-10">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-emerald/15 text-emerald">
              <Server size={18} />
            </span>
            <span>
              <span className="block font-display text-xl font-bold leading-none text-ink">4+ yrs</span>
              <span className="text-xs text-ink-3">backend at Bank of America</span>
            </span>
          </div>

          <div className="float-a glass absolute -right-1 bottom-[2%] flex items-center gap-3 rounded-xl px-4 py-3 shadow-2xl sm:-right-6">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-indigo/15 text-indigo">
              <GraduationCap size={18} />
            </span>
            <span>
              <span className="block font-display text-xl font-bold leading-none text-ink">M.S. AI</span>
              <span className="text-xs text-ink-3">Columbia, class of 2027</span>
            </span>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 text-ink-4 transition-colors hover:text-emerald md:block"
      >
        <ChevronDown className="float-a" size={26} />
      </a>
    </section>
  );
}
