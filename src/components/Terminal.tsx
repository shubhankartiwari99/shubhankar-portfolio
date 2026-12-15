"use client";

import { useState, useRef, useEffect } from "react";
import MaskReveal from "./MaskReveal";
import { motion } from "framer-motion";
import { Terminal as TermIcon, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface HistoryItem {
  command: string;
  output: string | React.ReactNode;
}

const reveal = {
  initial: { opacity: 0, y: 12 } as const,
  whileInView: { opacity: 1, y: 0 } as const,
  viewport: { once: true, margin: "-60px" } as const,
  transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] },
};

export default function TerminalComponent() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>([
    {
      command: "welcome",
      output: (
        <div className="space-y-1 text-xs font-mono">
          <p className="text-[var(--primary)] font-bold">
            shubhankar tiwari · portfolio terminal
          </p>
          <p className="text-[var(--text-muted)]">
            Type <span className="text-[var(--primary)] font-bold">&apos;help&apos;</span> to see available commands or click quick suggestions below.
          </p>
        </div>
      ),
    },
  ]);

  const bodyRef = useRef<HTMLDivElement | null>(null);

  // Scroll only the terminal body, never the page (the old scrollIntoView
  // pulled the whole page down to the terminal on first load).
  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [history]);

  const handleCommand = (cmdStr: string) => {
    const cmd = cmdStr.trim().toLowerCase();
    let out: React.ReactNode = "";

    switch (cmd) {
      case "help":
        out = (
          <div className="space-y-1.5 text-xs font-mono text-[var(--on-surface-variant)]">
            <p className="text-[var(--primary)] font-bold">Commands</p>
            <p><span className="text-[var(--primary)] font-semibold">about</span> &bull; Short background</p>
            <p><span className="text-[var(--primary)] font-semibold">columbia</span> &bull; The M.S. AI program</p>
            <p><span className="text-[var(--primary)] font-semibold">projects</span> &bull; This fall&apos;s Columbia projects</p>
            <p><span className="text-[var(--primary)] font-semibold">metrics</span> &bull; A few numbers from my projects</p>
            <p><span className="text-[var(--primary)] font-semibold">experience</span> &bull; Four years at Bank of America</p>
            <p><span className="text-[var(--primary)] font-semibold">awards</span> &bull; Bank of America Global Recognition Awards</p>
            <p><span className="text-[var(--primary)] font-semibold">patent</span> &bull; Pending patent application</p>
            <p><span className="text-[var(--primary)] font-semibold">resume</span> &bull; Open my résumé (PDF)</p>
            <p><span className="text-[var(--primary)] font-semibold">blog</span> &bull; My writing</p>
            <p><span className="text-[var(--primary)] font-semibold">whoami</span> &bull; Who you&apos;re talking to</p>
            <p><span className="text-[var(--primary)] font-semibold">clear</span> &bull; Clear the screen</p>
          </div>
        );
        break;

      case "about":
        out = (
          <p className="text-xs font-mono text-[var(--on-surface-variant)] leading-relaxed">
            Software engineer with four years on backend services for CashPro Search at Bank of America. Now doing an M.S. in Artificial Intelligence at Columbia (Dec 2027). Working on LLM agents, tool-calling models and forecasting.
          </p>
        );
        break;

      case "resume":
      case "cv":
        out = (
          <div className="space-y-2 text-xs font-mono text-[var(--on-surface-variant)]">
            <p className="text-[var(--primary)] font-bold">Résumé (PDF)</p>
            <p>Shubhankar Tiwari · M.S. in Artificial Intelligence @ Columbia University</p>
            <p>Software Engineer at Bank of America, 2022 to 2026</p>
            <div className="pt-1.5">
              <a
                href="/Shubhankar_Tiwari_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[rgba(127,227,185,0.12)] border border-[rgba(127,227,185,0.3)] text-[var(--primary)] hover:bg-[rgba(127,227,185,0.2)] font-bold transition-all"
              >
                Open résumé ↗
              </a>
            </div>
          </div>
        );
        break;

      case "columbia":
        out = (
          <div className="space-y-1 text-xs font-mono text-[var(--on-surface-variant)]">
            <p className="text-[var(--primary)] font-bold">Columbia University</p>
            <p>M.S. in Artificial Intelligence • Aug 2026 – Dec 2027</p>
            <p>Concentration: Finance &amp; Operations</p>
            <p>Coursework: Natural Language Processing, Agentic AI, AI for OR and FE, ML for OR and FE</p>
            <p>This fall: NLP, Agentic AI, ML for OR &amp; FE, AI for OR &amp; FE</p>
            <p className="text-[var(--text-muted)]">Type &apos;projects&apos; to see what I built.</p>
          </div>
        );
        break;

      case "blog":
        out = (
          <p className="text-xs font-mono text-[var(--on-surface-variant)] leading-relaxed">
            Notes on LLM reliability, Kaggle and moving from enterprise engineering into AI.{" "}
            <Link href="/blog" className="text-[var(--primary)] underline underline-offset-4">Open the blog ↗</Link>
          </p>
        );
        break;

      case "projects":
        out = (
          <div className="space-y-1 text-xs font-mono text-[var(--on-surface-variant)]">
            <p><Link href="/projects/investment-committee" className="text-[var(--primary)]">investment-committee</Link> &bull; Agentic AI, team of five, multi-agent stock analyst</p>
            <p><Link href="/projects/small-models-real-tools" className="text-[var(--primary)]">small-models-real-tools</Link> &bull; NLP, fine-tuning small models to call tools</p>
            <p><Link href="/projects/yellowgrid" className="text-[var(--primary)]">yellowgrid</Link> &bull; ML for OR &amp; FE, NYC taxi demand forecasting</p>
            <p><Link href="/projects/ev-charging" className="text-[var(--primary)]">ev-charging</Link> &bull; AI for OR &amp; FE, price forecasts for EV charging</p>
          </div>
        );
        break;

      case "patent":
        out = (
          <div className="space-y-1 text-xs font-mono text-[var(--on-surface-variant)]">
            <p className="text-amber-300 font-bold">Named inventor on a pending Bank of America patent application (2026)</p>
            <p>Status: pending</p>
            <p>Area: AI for financial services</p>
          </div>
        );
        break;

      case "metrics":
        out = (
          <div className="grid grid-cols-2 gap-2 text-xs font-mono text-[var(--on-surface-variant)]">
            <p>&bull; Investment committee: <span className="text-[var(--primary)]">321 / 324</span> key numbers right (team)</p>
            <p>&bull; YellowGrid: <span className="text-[var(--primary)]">39%</span> lower error than history (team)</p>
            <p>&bull; Fraud model AUC-ROC: <span className="text-[var(--primary)]">0.975</span></p>
            <p>&bull; Kaggle Notebooks: <span className="text-[var(--primary)]">#2,724 / 56,582</span></p>
          </div>
        );
        break;

      case "experience":
        out = (
          <div className="space-y-1 text-xs font-mono text-[var(--on-surface-variant)]">
            <p><span className="text-[var(--primary)]">2024-2026:</span> Software Engineer I A &bull; SME, CashPro Search</p>
            <p><span className="text-[var(--primary)]">2023-2024:</span> Software Engineer I B &bull; Backend services</p>
            <p><span className="text-[var(--primary)]">2022-2023:</span> Apprentice &bull; CashPro Search</p>
          </div>
        );
        break;

      case "awards":
        out = (
          <div className="space-y-1 text-xs font-mono text-[var(--on-surface-variant)]">
            <p><span className="text-amber-400">Gold Award:</span> Backend delivery, release ownership &amp; lead</p>
            <p><span className="text-slate-300">Silver Award:</span> Cloud enablement &amp; OpenShift migration</p>
            <p><span className="text-amber-600">Bronze Award:</span> Production incident stabilization</p>
          </div>
        );
        break;

      case "whoami":
        out = (
          <div className="space-y-3">
            <div className="relative w-32 h-32 rounded-lg overflow-hidden border border-[rgba(127,227,185,0.3)]">
              <Image 
                src="/profile-white.jpg" 
                alt="Shubhankar Tiwari Identity" 
                fill 
                className="object-cover grayscale opacity-90"
              />
                          </div>
            <div className="space-y-1 text-xs font-mono text-[var(--on-surface-variant)]">
              <p><span className="text-[var(--primary)] font-bold">name:</span> Shubhankar Tiwari</p>
              <p><span className="text-[var(--primary)] font-bold">now:</span> M.S. AI at Columbia, ex-Bank of America engineer</p>
              <p><span className="text-[var(--primary)] font-bold">looking for:</span> Summer 2027 ML internships</p>
            </div>
          </div>
        );
        break;

      case "clear":
        setHistory([]);
        return;

      default:
        out = (
          <p className="text-xs font-mono text-red-400">
            Command not recognized: &apos;{cmdStr}&apos;. Type &apos;help&apos; for available commands.
          </p>
        );
    }

    setHistory((prev) => [...prev, { command: cmdStr, output: out }]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    handleCommand(input);
    setInput("");
  };

  return (
    <section data-testid="terminal-section" id="terminal" className="py-16 md:py-24 px-5 md:px-8 border-b border-[rgba(255,255,255,0.08)]">
      <div className="max-w-[1280px] mx-auto">
        <motion.div {...reveal} className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="eyebrow-index">07</span>
            <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="w-6 h-px bg-[rgba(255,255,255,0.2)] origin-left" />
            <span className="font-code-sm text-[12px] text-[var(--text-muted)]">Terminal</span>
          </div>
          <h2 className="font-headline-lg text-2xl sm:text-3xl md:text-4xl text-[var(--on-surface)]">
<MaskReveal>
            Ask the <span className="font-serif-italic font-normal text-[var(--on-surface-variant)]">terminal.</span>
          </MaskReveal>
</h2>
        </motion.div>

        {/* Terminal Window */}
        <motion.div {...reveal} className="rounded-2xl overflow-hidden glass-panel relative">
          {/* Title Bar */}
          <div className="px-5 py-3 bg-[#0f0f0f] border-b border-[rgba(255,255,255,0.08)] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#3a3a3a]" />
              <span className="w-3 h-3 rounded-full bg-[#3a3a3a]" />
              <span className="w-3 h-3 rounded-full bg-[#3a3a3a]" />
              <span className="font-mono text-xs text-[var(--text-muted)] ml-2">shubhankar@columbia: ~</span>
            </div>
            <TermIcon size={16} className="text-[var(--text-muted)]" />
          </div>

          {/* Body Window */}
          <div ref={bodyRef} className="p-6 bg-[#0c0c0c] min-h-[320px] max-h-[480px] overflow-y-auto font-mono text-sm space-y-4">
            {history.map((h, i) => (
              <div key={i} className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                  <span className="text-[var(--primary)]">&gt;</span>
                  <span className="text-white font-bold">{h.command}</span>
                </div>
                <div className="pl-4">{h.output}</div>
              </div>
            ))}
          </div>
          {/* Quick Suggestions & Prompt Bar */}
          <div className="p-4 bg-[#0f0f0f] border-t border-[rgba(255,255,255,0.08)] space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-code-sm text-[10px] text-[var(--text-muted)]">Try:</span>
              {["about", "projects", "columbia", "metrics", "experience", "awards", "patent", "resume", "blog", "clear"].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => handleCommand(c)}
                  className="font-code-sm text-[11px] px-2.5 py-0.5 rounded-full bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] text-[var(--on-surface-variant)] hover:border-[rgba(255,255,255,0.25)] hover:text-white transition-all cursor-pointer"
                >
                  {c}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <span className="text-[var(--primary)] font-mono text-sm font-bold">&gt;</span>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a command, or 'help'"
                className="flex-1 bg-transparent font-mono text-xs sm:text-sm text-white focus:outline-none placeholder:text-[var(--muted-fg)]"
              />
              <button
                type="submit"
                className="p-1.5 rounded bg-white text-black hover:bg-[#e6e6e6] transition-colors"
                title="Run" aria-label="Run command"
              >
                <Play size={12} />
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
