"use client";

import { useEffect, useState } from "react";

// motion's own useReducedMotion() reads window.matchMedia synchronously during
// render instead of inside an effect, so when the OS actually has reduced motion
// on, the client's first render already reports `true` while SSR always reports
// `null` — a real hydration mismatch. Deferring the read to an effect keeps the
// server and first client render in agreement (both start `false`, then update).
export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);

    const listener = () => setReduced(query.matches);
    query.addEventListener("change", listener);
    return () => query.removeEventListener("change", listener);
  }, []);

  return reduced;
}
