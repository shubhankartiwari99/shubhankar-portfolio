"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, BadgeCheck, GraduationCap, Lightbulb, Trophy } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import type { Profile } from "@/lib/content";

const credentialIcons = [GraduationCap, Trophy, Lightbulb, Award, BadgeCheck];

export default function Skills({ profile }: { profile: Profile }) {
  const [active, setActive] = useState(0);
  const group = profile.skills[active];

  return (
    <section id="skills" className="container-x py-24 md:py-32">
      <SectionHeading
        eyebrow="Skills"
        title={
          <>
            What I <span className="gradient-text">work with</span>
          </>
        }
      />

      <Reveal className="card p-6 md:p-8">
        <div role="tablist" aria-label="Skill areas" className="flex flex-wrap gap-2">
          {profile.skills.map((g, i) => (
            <button
              key={g.group}
              type="button"
              role="tab"
              id={`skills-tab-${i}`}
              aria-selected={i === active}
              aria-controls="skills-panel"
              onClick={() => setActive(i)}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                i === active
                  ? "border-emerald/50 bg-emerald/10 text-emerald"
                  : "border-white/10 text-ink-3 hover:border-white/25 hover:text-ink"
              }`}
            >
              {g.group}
            </button>
          ))}
        </div>
        <div id="skills-panel" role="tabpanel" aria-labelledby={`skills-tab-${active}`} className="mt-7 min-h-[5.5rem]">
          <AnimatePresence mode="wait">
            <motion.ul
              key={group.group}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="flex flex-wrap gap-2.5"
            >
              {group.items.map((s) => (
                <li
                  key={s}
                  className="rounded-xl border border-white/10 bg-[#0d111c] px-4 py-2.5 font-mono text-sm text-ink transition-colors hover:border-emerald/50 hover:text-emerald"
                >
                  {s}
                </li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>
      </Reveal>

      <h3 className="mt-16 font-display text-2xl font-bold text-ink">Credentials and recognition</h3>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {profile.credentials.map((c, i) => {
          const Icon = credentialIcons[i % credentialIcons.length];
          return (
            <Reveal key={c.title} delay={i * 0.06} className="card card-hover flex gap-4 p-5">
              <span className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-emerald/10 text-emerald">
                <Icon size={19} />
              </span>
              <span>
                <span className="block font-semibold text-ink">{c.title}</span>
                <span className="mt-1 block text-sm leading-snug text-ink-3">{c.detail}</span>
              </span>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
