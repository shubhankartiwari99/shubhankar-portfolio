"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import Navigation from "./Navigation";
import ScrollProgress from "./ScrollProgress";

const RecruiterContext = createContext(false);
export const useRecruiterMode = () => useContext(RecruiterContext);

export default function Providers({ children }: { children: ReactNode }) {
  const [recruiterMode, setRecruiterMode] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
    <RecruiterContext.Provider value={recruiterMode}>
      <ScrollProgress />
      <Navigation
        recruiterMode={recruiterMode}
        setRecruiterMode={setRecruiterMode}
      />
      {children}
    </RecruiterContext.Provider>
    </MotionConfig>
  );
}
