"use client";

import { motion, useScroll, useSpring } from "framer-motion";

// A hairline at the very top that fills as you scroll down the page.
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-px origin-left z-[60] bg-gradient-to-r from-[rgba(127,227,185,0.15)] via-[rgba(127,227,185,0.6)] to-[rgba(127,227,185,0.9)] pointer-events-none"
    />
  );
}
