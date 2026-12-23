"use client";

import { useEffect, useRef } from "react";

/** Counts from 0 to `to` once on load. Renders the final value for no-JS and reduced motion. */
export default function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fmt = (v: number) => v.toLocaleString("en-US");
    const t0 = performance.now() + 500;
    const d = 1400;
    let raf = 0;
    el.textContent = fmt(0);
    const tick = (now: number) => {
      const p = Math.min(1, Math.max(0, (now - t0) / d));
      el.textContent = fmt(Math.round(to * (1 - Math.pow(1 - p, 4))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return <span ref={ref}>{to.toLocaleString("en-US")}</span>;
}
