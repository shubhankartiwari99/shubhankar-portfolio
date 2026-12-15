"use client";

import { Children, Fragment, isValidElement, useEffect, useRef, type CSSProperties, type ReactElement, type ReactNode } from "react";

// Section headings come in word by word. Each word starts slightly lower,
// transparent and soft, and settles into place. The rest of the section waits
// for its heading and comes in as the last word lands, so the two stay in step.
// Plays once, when the heading scrolls into view. Word styles live in
// globals.css (.word-wrap), including the reduced-motion fallback.
const START_MS = 80;
const STEP_MS = 85;
const BODY_GAP_MS = 250; // after the last word starts
const BODY_MS = 450;
const BODY_STAGGER_MS = 60;
const BODY_STAGGER_MAX = 4;

// Everything in the section that comes after the heading: later siblings of the
// heading and of each of its wrappers, up to the <section>.
function sectionBody(heading: HTMLElement): HTMLElement[] {
  const out: HTMLElement[] = [];
  let node: HTMLElement | null = heading;
  while (node && node.tagName !== "SECTION" && node.parentElement) {
    let sib = node.nextElementSibling;
    while (sib) {
      if (sib instanceof HTMLElement) out.push(sib);
      sib = sib.nextElementSibling;
    }
    node = node.parentElement;
  }
  return out;
}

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
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const body = reduced ? [] : sectionBody(heading);
    body.forEach((el) => el.classList.add("word-body-wait"));
    const bodyDelay = START_MS + (list.length - 1) * STEP_MS + BODY_GAP_MS;

    const io = new IntersectionObserver(
      (entries) => {
        // Also play if the heading is already above the screen (page opened
        // scrolled down), so the section never stays hidden.
        if (!entries.some((e) => e.isIntersecting || e.boundingClientRect.top < 0)) return;
        wrap.classList.add("is-in");
        body.forEach((el, i) => {
          el.classList.remove("word-body-wait");
          el.animate(
            [
              { filter: "opacity(0)", translate: "0 14px" },
              { filter: "opacity(1)", translate: "0 0" },
            ],
            {
              duration: BODY_MS,
              delay: bodyDelay + Math.min(i, BODY_STAGGER_MAX) * BODY_STAGGER_MS,
              easing: "cubic-bezier(0.2, 0.7, 0.2, 1)",
              fill: "backwards",
            }
          );
        });
        io.disconnect();
      },
      { rootMargin: "0px 0px -60px 0px" }
    );
    io.observe(heading);
    return () => {
      io.disconnect();
      body.forEach((el) => el.classList.remove("word-body-wait"));
    };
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
