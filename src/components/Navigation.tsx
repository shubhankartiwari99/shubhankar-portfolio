"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { FileText, Menu, X } from "lucide-react";
import { useRecruiter } from "./Recruiter";
import { site } from "@/lib/site";

const sections = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "terminal", label: "Terminal" },
];

function RecruiterSwitch() {
  const { on, toggle } = useRecruiter();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={toggle}
      title="Recruiter mode shows a one-screen summary at the top of the home page"
      className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-ink-3 transition-colors hover:text-ink"
    >
      <span
        className={`relative h-4 w-7 rounded-full transition-colors ${on ? "bg-emerald" : "bg-white/15"}`}
        aria-hidden="true"
      >
        <span
          className={`absolute top-0.5 h-3 w-3 rounded-full bg-[#06080e] transition-all ${on ? "left-3.5" : "left-0.5 bg-white/70"}`}
        />
      </span>
      Recruiter
    </button>
  );
}

export default function Navigation() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 30);
        if (!isHome) return;
        let current = "";
        for (const s of sections) {
          const el = document.getElementById(s.id);
          if (el && el.getBoundingClientRect().top <= 200) current = s.id;
        }
        setActive(current);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [isHome]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = [
    ...sections.map((s) => ({ href: isHome ? `#${s.id}` : `/#${s.id}`, label: s.label, active: active === s.id })),
    { href: "/blog", label: "Writing", active: pathname.startsWith("/blog") },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "border-b border-white/[0.08] bg-[#06080e]/80 py-3 backdrop-blur-xl" : "py-5"
      }`}
    >
      <div className="container-x flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="pulse-dot" aria-hidden="true" />
          <span className="font-mono text-sm font-bold tracking-wider text-ink">SHUBHANKAR_TIWARI</span>
        </Link>

        <nav
          aria-label="Main"
          className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] px-2 py-1.5 backdrop-blur-md lg:flex"
        >
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              aria-current={l.active ? "page" : undefined}
              className={`relative rounded-full px-3.5 py-1.5 text-sm transition-colors ${
                l.active ? "text-emerald" : "text-ink-3 hover:text-ink"
              }`}
            >
              {l.active && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 -z-10 rounded-full border border-emerald/25 bg-emerald/10"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 sm:flex">
          <RecruiterSwitch />
          <a href={site.resume} target="_blank" rel="noopener noreferrer" className="btn btn-primary !px-4 !py-2 text-sm">
            <FileText size={15} /> Résumé
          </a>
        </div>

        <button
          type="button"
          className="icon-btn lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="container-x flex h-[calc(100dvh-64px)] flex-col gap-1 pt-6 lg:hidden"
          >
            {links.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/[0.06] py-4 font-display text-2xl font-bold text-ink"
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-6 flex items-center gap-3">
              <RecruiterSwitch />
              <a href={site.resume} target="_blank" rel="noopener noreferrer" className="btn btn-primary !py-2 text-sm">
                <FileText size={15} /> Résumé
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
