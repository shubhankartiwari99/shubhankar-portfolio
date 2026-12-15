"use client";

import { Children, Fragment, isValidElement, type ReactElement, type ReactNode } from "react";
import { motion } from "framer-motion";

// Section headings come in word by word: each word rises from behind its own
// edge, tilting upright and coming into focus, one after another.
const STAGGER = 0.08;

type Styled = ReactElement<{ className?: string; children?: ReactNode }>;

function words(children: ReactNode): { text: string; className?: string }[] {
  const out: { text: string; className?: string }[] = [];
  Children.forEach(children, (child) => {
    if (typeof child === "string" || typeof child === "number") {
      String(child)
        .split(/\s+/)
        .filter(Boolean)
        .forEach((w) => out.push({ text: w }));
    } else if (isValidElement(child)) {
      const el = child as Styled;
      words(el.props.children).forEach((w) =>
        out.push({ text: w.text, className: [el.props.className, w.className].filter(Boolean).join(" ") })
      );
    }
  });
  return out;
}

export default function MaskReveal({ children }: { children: ReactNode }) {
  const list = words(children);
  return (
    <>
      <span className="sr-only">{list.map((w) => w.text).join(" ")}</span>
      <motion.span
        aria-hidden
        className="block"
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, margin: "-60px" }}
        transition={{ staggerChildren: STAGGER }}
      >
        {list.map((w, i) => {
          // An italic accent after plain words gets a little extra room, or the
          // space before it looks squeezed next to the tight heading font.
          const accentStart = w.className?.includes("font-serif-italic") && list[i - 1]?.className !== w.className;
          return (
            <Fragment key={i}>
              <span className={`inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em] ${accentStart ? "ml-[0.14em]" : ""}`}>
                <motion.span
                  className={`inline-block ${w.className ?? ""}`}
                  style={{ transformOrigin: "0% 100%" }}
                  variants={{
                    hidden: { y: "110%", rotate: 4, opacity: 0, filter: "blur(6px)" },
                    shown: { y: "0%", rotate: 0, opacity: 1, filter: "blur(0px)" },
                  }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                >
                  {w.text}
                </motion.span>
              </span>
              {i < list.length - 1 ? " " : null}
            </Fragment>
          );
        })}
      </motion.span>
    </>
  );
}
