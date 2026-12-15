"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { Terminal as TerminalIcon } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { site } from "@/lib/site";

export type TerminalData = {
  projects: { title: string; href: string; role?: string; status: string }[];
  work: { org: string; period: string; roles: string[] }[];
  education: { org: string; degree: string; period: string }[];
  skills: { group: string; items: string[] }[];
  now: string[];
};

type Line = { cmd: string; out: ReactNode };

const COMMANDS = ["help", "about", "projects", "experience", "education", "skills", "now", "contact", "resume", "clear"];

function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-1">
      {items.map((it, i) => (
        <li key={i} className="flex gap-2">
          <span className="text-emerald" aria-hidden="true">
            ›
          </span>
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Terminal({ data }: { data: TerminalData }) {
  const [input, setInput] = useState("");
  const [lines, setLines] = useState<Line[]>([
    {
      cmd: "",
      out: (
        <p>
          Welcome. Type <span className="text-emerald">help</span> to see what you can ask, or tap a command below.
        </p>
      ),
    },
  ]);
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState(-1);
  const scroller = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [lines]);

  function respond(raw: string): ReactNode | null {
    const cmd = raw.trim().toLowerCase();
    switch (cmd) {
      case "":
        return "";
      case "help":
        return (
          <List
            items={[
              ["about", "who I am"],
              ["projects", "what I'm building"],
              ["experience", "where I've worked"],
              ["education", "where I studied"],
              ["skills", "tools I use"],
              ["now", "what I'm doing this month"],
              ["contact", "how to reach me"],
              ["resume", "open my résumé"],
              ["clear", "clear the screen"],
            ].map(([c, d]) => (
              <>
                <span className="text-emerald">{c.padEnd(11, " ")}</span>
                <span className="text-ink-3">{d}</span>
              </>
            ))}
          />
        );
      case "about":
      case "whoami":
        return (
          <p>
            Shubhankar Tiwari. M.S. in AI student at Columbia, previously a backend engineer at Bank of America on
            CashPro Search. Interested in LLM evaluation, agents, and ML systems you can check.
          </p>
        );
      case "projects":
      case "ls":
        return (
          <List
            items={data.projects.map((p) => (
              <>
                <Link href={p.href} className="text-ink underline decoration-white/20 underline-offset-4 hover:text-emerald">
                  {p.title}
                </Link>{" "}
                <span className="text-ink-4">[{p.status}]</span>
                {p.role && <span className="block text-ink-3">my part: {p.role}</span>}
              </>
            ))}
          />
        );
      case "experience":
        return (
          <List
            items={data.work.map((w) => (
              <>
                <span className="text-ink">{w.org}</span> <span className="text-ink-4">{w.period}</span>
                <span className="block text-ink-3">{[...w.roles].reverse().join(" → ")}</span>
              </>
            ))}
          />
        );
      case "education":
        return (
          <List
            items={data.education.map((e) => (
              <>
                <span className="text-ink">{e.org}</span> <span className="text-ink-4">{e.period}</span>
                <span className="block text-ink-3">{e.degree}</span>
              </>
            ))}
          />
        );
      case "skills":
        return (
          <List
            items={data.skills.map((g) => (
              <>
                <span className="text-emerald">{g.group}:</span> <span className="text-ink-3">{g.items.join(", ")}</span>
              </>
            ))}
          />
        );
      case "now":
        return <List items={data.now} />;
      case "contact":
        return (
          <List
            items={[
              <a key="e" href={`mailto:${site.email}`} className="text-ink hover:text-emerald">
                {site.email}
              </a>,
              <a key="l" href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="text-ink hover:text-emerald">
                LinkedIn
              </a>,
              <a key="g" href={site.links.github} target="_blank" rel="noopener noreferrer" className="text-ink hover:text-emerald">
                GitHub
              </a>,
            ]}
          />
        );
      case "resume":
      case "cv":
        window.open(site.resume, "_blank", "noopener,noreferrer");
        return <p>Opening my résumé in a new tab.</p>;
      case "sudo hire-me":
      case "sudo hire me":
        return (
          <p>
            Permission granted. Next step: <a href={`mailto:${site.email}`} className="text-emerald">{site.email}</a>
          </p>
        );
      case "clear":
        return null;
      default:
        return (
          <p>
            <span className="text-amber">command not found: {cmd}</span>. Try <span className="text-emerald">help</span>.
          </p>
        );
    }
  }

  function run(raw: string) {
    const out = respond(raw);
    if (out === null) setLines([]);
    else setLines((l) => [...l, { cmd: raw.trim(), out }]);
    if (raw.trim()) setHistory((h) => [...h, raw.trim()]);
    setCursor(-1);
    setInput("");
  }

  return (
    <section id="terminal" className="container-x py-24 md:py-32">
      <SectionHeading
        eyebrow="Terminal"
        title={
          <>
            Prefer the <span className="gradient-text">command line?</span>
          </>
        }
        intro="Same information, different interface."
      />
      <Reveal className="card overflow-hidden !rounded-2xl shadow-[0_30px_80px_-40px_rgba(0,255,157,0.35)]">
        <div className="flex items-center gap-3 border-b border-white/[0.08] bg-white/[0.02] px-4 py-3">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          </span>
          <span className="flex items-center gap-2 font-mono text-xs text-ink-4">
            <TerminalIcon size={13} /> shubhankar@portfolio: ~
          </span>
        </div>

        <div
          ref={scroller}
          className="h-[380px] overflow-y-auto px-5 py-4 font-mono text-[13px] leading-relaxed text-ink-2"
          onClick={() => inputRef.current?.focus()}
          role="log"
          aria-live="polite"
        >
          {lines.map((l, i) => (
            <div key={i} className="mb-3">
              {l.cmd && (
                <p>
                  <span className="text-emerald">➜</span> <span className="text-cyan">~</span> <span className="text-ink">{l.cmd}</span>
                </p>
              )}
              <div className="mt-1">{l.out}</div>
            </div>
          ))}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              run(input);
            }}
            className="flex items-center gap-2"
          >
            <label htmlFor="terminal-input" className="flex-none">
              <span className="text-emerald">➜</span> <span className="text-cyan">~</span>
              <span className="sr-only">Type a command</span>
            </label>
            <input
              id="terminal-input"
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "ArrowUp" && history.length) {
                  e.preventDefault();
                  const next = cursor < 0 ? history.length - 1 : Math.max(0, cursor - 1);
                  setCursor(next);
                  setInput(history[next]);
                } else if (e.key === "ArrowDown" && cursor >= 0) {
                  e.preventDefault();
                  const next = cursor + 1;
                  if (next >= history.length) {
                    setCursor(-1);
                    setInput("");
                  } else {
                    setCursor(next);
                    setInput(history[next]);
                  }
                }
              }}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              className="flex-1 bg-transparent text-ink caret-emerald outline-none"
            />
          </form>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-white/[0.08] px-4 py-3">
          {COMMANDS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => run(c)}
              className="rounded-md border border-white/10 px-2.5 py-1 font-mono text-xs text-ink-3 transition-colors hover:border-emerald/50 hover:text-emerald"
            >
              {c}
            </button>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
