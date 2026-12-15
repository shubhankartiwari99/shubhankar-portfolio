import { Sparkles } from "lucide-react";
import AnimatedCounter from "./AnimatedCounter";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import type { Profile } from "@/lib/content";

export default function About({ profile }: { profile: Profile }) {
  return (
    <section id="about" className="container-x py-24 md:py-32">
      <SectionHeading
        eyebrow="About"
        title={
          <>
            From production backends <span className="gradient-text">to ML research</span>
          </>
        }
      />
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal className="space-y-5 text-lg leading-relaxed text-ink-3">
          <p>
            I spent four years on the backend of CashPro Search at Bank of America, building Java and Spring Boot
            services, running OpenShift deployments and debugging production issues. By the end I was my team&apos;s
            subject matter expert for the system.
          </p>
          <p>
            Now I&apos;m doing an M.S. in AI at Columbia. The work I like most is the part that checks whether a model
            is right: a fact checker that traces every number back to its source, validation that respects time order,
            and simple baselines a model has to beat before it counts.
          </p>
          <div className="glass mt-2 rounded-2xl p-5">
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald">
              <Sparkles size={14} /> Right now
            </p>
            <ul className="mt-3 space-y-2 text-base text-ink-2">
              {profile.now.map((n) => (
                <li key={n} className="flex gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-emerald" aria-hidden="true" />
                  {n}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-4 self-start">
          {profile.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="card card-hover p-6">
              <span className="block font-display text-4xl font-extrabold text-ink md:text-5xl">
                <AnimatedCounter value={s.value} decimals={s.decimals ?? 0} prefix={s.prefix} suffix={s.suffix} />
              </span>
              <span className="mt-2 block text-sm leading-snug text-ink-3">{s.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
