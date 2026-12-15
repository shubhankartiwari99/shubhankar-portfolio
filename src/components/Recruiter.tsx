"use client";

import { createContext, useCallback, useContext, useSyncExternalStore, type ReactNode } from "react";

// Recruiter mode swaps the animated hero for a one-screen summary.
// The choice is kept in localStorage so it survives page changes.
const KEY = "recruiter-mode";
const listeners = new Set<() => void>();

function subscribe(fn: () => void) {
  listeners.add(fn);
  window.addEventListener("storage", fn);
  return () => {
    listeners.delete(fn);
    window.removeEventListener("storage", fn);
  };
}

function read() {
  try {
    return localStorage.getItem(KEY) === "on";
  } catch {
    return false;
  }
}

type Ctx = { on: boolean; toggle: () => void };
const RecruiterContext = createContext<Ctx>({ on: false, toggle: () => {} });

export function useRecruiter() {
  return useContext(RecruiterContext);
}

export function RecruiterProvider({ children }: { children: ReactNode }) {
  const on = useSyncExternalStore(subscribe, read, () => false);
  const toggle = useCallback(() => {
    try {
      localStorage.setItem(KEY, read() ? "off" : "on");
    } catch {}
    listeners.forEach((fn) => fn());
  }, []);
  return <RecruiterContext.Provider value={{ on, toggle }}>{children}</RecruiterContext.Provider>;
}

export function RecruiterOnly({ children }: { children: ReactNode }) {
  return useRecruiter().on ? <>{children}</> : null;
}
