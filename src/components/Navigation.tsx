"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { PenLine, Menu, X, Check, ShieldAlert, FileText } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";

const sections = [
  { id: "about", label: "About" },
  { id: "projects", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "journey", label: "Journey" },
  { id: "terminal", label: "Terminal" },
];

interface Props {
  recruiterMode: boolean;
  setRecruiterMode: (v: boolean) => void;
}

export default function Navigation({ recruiterMode, setRecruiterMode }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    let ticking = false;

    const fn = () => {
      if (ticking) return;
      ticking = true;

      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 40);

        if (isHome) {
          const sectionEls = sections
            .map((s) => document.getElementById(s.id))
            .filter(Boolean) as HTMLElement[];
          let current = "";

          for (const el of sectionEls) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= 250) {
              current = el.id;
            }
          }

          setActiveSection(current);
        }

        ticking = false;
      });
    };

    window.addEventListener("scroll", fn, { passive: true });
    fn();
    return () => window.removeEventListener("scroll", fn);
  }, [isHome]);

  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = mobileOpen ? "hidden" : originalOverflow;
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3 backdrop-blur-xl border-b border-[rgba(255,255,255,0.06)]" : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 flex items-center justify-between">
        {/* Brand / Logo */}
        <Link
          href="/"
          className="group flex items-center gap-3 text-[var(--on-surface)] transition-opacity duration-200 hover:opacity-90"
        >
          <span className="grid place-items-center w-9 h-9 rounded-full border border-[rgba(255,255,255,0.14)] bg-[#141414] font-serif-italic text-[17px] leading-none">
            st
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-[15px] font-medium tracking-tight">Shubhankar Tiwari</span>
            <span className="text-[11px] text-[var(--text-muted)]">AI · Software Engineer</span>
          </span>
        </Link>

        {/* Desktop Nav Items */}
        <nav className="hidden lg:flex items-center gap-0.5 bg-[#131313] border border-[rgba(255,255,255,0.08)] p-1 rounded-full relative">
          {isHome ? (
            sections.map((sec) => {
              const isActive = activeSection === sec.id;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className={`px-3.5 py-1.5 rounded-full text-[13px] transition-colors duration-200 relative ${
                    isActive
                      ? "text-white"
                      : "text-[var(--text-muted)] hover:text-[var(--on-surface)]"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavPill"
                      className="absolute inset-0 rounded-full bg-[rgba(255,255,255,0.09)] -z-10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {sec.label}
                </a>
              );
            })
          ) : (
            <Link
              href="/"
              className="px-3.5 py-1.5 rounded-full text-[13px] text-[var(--text-muted)] hover:text-[var(--on-surface)]"
            >
              ← Home
            </Link>
          )}

          <Link
            href="/blog"
            className={`px-3.5 py-1.5 rounded-full text-[13px] flex items-center gap-1.5 transition-colors ${
              pathname.startsWith("/blog") ? "bg-[rgba(255,255,255,0.09)] text-white" : "text-[var(--text-muted)] hover:text-[var(--on-surface)]"
            }`}
          >
            <PenLine size={12} />
            Writing
          </Link>
        </nav>

        {/* Header Right Actions */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Resume PDF Link */}
          <a
            href="/Shubhankar_Tiwari_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[13px] px-3 py-1.5 rounded-full text-[var(--text-muted)] hover:text-white transition-colors duration-200 flex items-center gap-1.5"
            title="Résumé (PDF)"
          >
            <FileText size={13} />
            <span>Résumé ↗</span>
          </a>

          {/* Recruiter Toggle Switch */}
          <button
            type="button"
            onClick={() => setRecruiterMode(!recruiterMode)}
            aria-pressed={recruiterMode}
            className={`text-[13px] px-3 py-1.5 rounded-full border transition-all duration-200 flex items-center gap-2 cursor-pointer ${
              recruiterMode
                ? "bg-[rgba(127,227,185,0.1)] border-[rgba(127,227,185,0.4)] text-[var(--primary)]"
                : "border-[rgba(255,255,255,0.1)] text-[var(--text-muted)] hover:border-[rgba(255,255,255,0.2)] hover:text-white"
            }`}
            title="Switch experience between short bullets and the longer story"
          >
            {recruiterMode ? <Check size={13} /> : <ShieldAlert size={13} />}
            <span>Recruiter view {recruiterMode ? "on" : "off"}</span>
          </button>

          {/* Contact Button */}
          <a
            href="mailto:st3907@columbia.edu"
            className="text-[13px] font-medium px-4 py-1.5 rounded-full bg-white text-black hover:bg-[#e6e6e6] transition-colors duration-200"
          >
            Get in touch
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 text-[var(--on-surface)] hover:text-[var(--primary)] focus:outline-none"
          aria-label="Toggle Navigation Menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed top-[68px] left-0 right-0 backdrop-blur-2xl border-b border-[rgba(255,255,255,0.1)] p-6 space-y-4 shadow-2xl"
          >
            <div className="flex flex-col space-y-3">
              {isHome ? (
                sections.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    onClick={() => setMobileOpen(false)}
                    className="text-base py-2 px-3 rounded-lg text-[var(--on-surface)] hover:bg-[rgba(255,255,255,0.06)]"
                  >
                    {sec.label}
                  </a>
                ))
              ) : (
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="text-base py-2 px-3 rounded-lg text-[var(--on-surface)]"
                >
                  ← Home
                </Link>
              )}

              <Link
                href="/blog"
                onClick={() => setMobileOpen(false)}
                className="text-base py-2 px-3 rounded-lg text-[var(--on-surface)] flex items-center gap-2"
              >
                <PenLine size={16} />
                Writing
              </Link>
            </div>

            <div className="pt-4 border-t border-[rgba(255,255,255,0.1)] flex flex-col space-y-3">
              <a
                href="/Shubhankar_Tiwari_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="font-code-sm text-xs py-2 px-4 rounded-lg border border-[rgba(255,255,255,0.15)] text-[var(--on-surface)] flex items-center justify-between hover:border-[var(--primary)]"
              >
                <span className="flex items-center gap-2"><FileText size={14} /> Résumé</span>
                <span className="text-[var(--primary)] text-[10px]">PDF ↗</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  setRecruiterMode(!recruiterMode);
                  setMobileOpen(false);
                }}
                className="font-code-sm text-xs py-2 px-4 rounded-lg border border-[var(--primary)] text-[var(--primary)] flex items-center justify-between"
              >
                <span>Recruiter view</span>
                <span>{recruiterMode ? "On" : "Off"}</span>
              </button>

              <a
                href="mailto:st3907@columbia.edu"
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium py-2.5 px-4 text-center rounded-full bg-white text-black"
              >
                Get in touch
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
