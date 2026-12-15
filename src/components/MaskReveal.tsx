"use client";

import { Children, Fragment, isValidElement, useEffect, useRef, type CSSProperties, type ReactElement, type ReactNode } from "react";

// Section headings come in word by word. Each word starts slightly lower,
// transparent and soft, and settles into place; words follow 140ms apart after
// a 120ms pause, and the line under the heading fades in once the last word
// lands. Plays once, when the heading scrolls into view. Styles live in
// globals.css (.word-heading), including the reduced-motion fallback.
const START_MS = 120;
const STEP_MS = 140;
const WORD_MS = 600;
const LINE_GAP_MS = 200;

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
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const wrap = ref.current;
    const heading = wrap?.parentElement;
    if (!wrap || !heading) return;
    heading.classList.add("word-heading");
    heading.style.setProperty(
      "--line-delay",
      `${START_MS + (list.length - 1) * STEP_MS + WORD_MS + LINE_GAP_MS}ms`
    );
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          wrap.classList.add("is-in");
          heading.classList.add("is-in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -60px 0px" }
    );
    io.observe(heading);
    return () => io.disconnect();
  }, [list.length]);

  return (
    <>
      <span className="sr-only">{list.map((w) => w.text).join(" ")}</span>
      <span ref={ref} aria-hidden className="word-wrap block">
        {list.map((w, i) => {
          // An italic accent after plain words gets a little extra room, or the
          // space before it looks squeezed next to the tight heading font.
          const accentStart = w.className?.includes("font-serif-italic") && list[i - 1]?.className !== w.className;
          return (
            <Fragment key={i}>
              <span
                className={`word ${w.className ?? ""} ${accentStart ? "ml-[0.14em]" : ""}`}
                style={{ "--word-delay": `${START_MS + i * STEP_MS}ms` } as CSSProperties}
              >
                {w.text}
              </span>
              {i < list.length - 1 ? " " : null}
            </Fragment>
          );
        })}
      </span>
    </>
  );
}
