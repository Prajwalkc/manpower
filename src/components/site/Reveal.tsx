"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Wraps each word of a heading so it can slide up from a mask. */
function split(el: HTMLElement) {
  let i = 0;
  const walk = (node: Node) => {
    for (const child of Array.from(node.childNodes)) {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        for (const part of (child.textContent ?? "").split(/(\s+)/)) {
          if (!part) continue;
          if (/^\s+$/.test(part)) { frag.append(part); continue; }
          const w = document.createElement("span");
          w.className = "w";
          const wi = document.createElement("span");
          wi.className = "wi";
          wi.style.setProperty("--i", String(i++));
          wi.textContent = part;
          w.append(wi);
          frag.append(w);
        }
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE && (child as Element).tagName !== "BR") {
        walk(child);
      }
    }
  };
  walk(el);
  el.classList.add("hsplit");
}

/**
 * Adds `in` to [data-rv] (fade up) and [data-watch] (trigger only) elements
 * once their top edge comes into view, including anything already scrolled
 * past, so a fast fling never leaves content hidden. Without JavaScript, or
 * with reduced motion, everything is simply shown.
 */
export default function Reveal() {
  const pathname = usePathname();
  useEffect(() => {
    const pending = () => document.querySelectorAll<HTMLElement>("[data-rv]:not(.in), [data-watch]:not(.in), .hsplit:not(.in)");
    const heads = document.querySelectorAll<HTMLElement>("main h1:not(.hsplit), main h2:not(.hsplit)");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      heads.forEach((el) => el.classList.add("hsplit"));
      pending().forEach((el) => el.classList.add("in"));
      return;
    }
    heads.forEach(split);
    let raf = 0;
    const check = () => {
      raf = 0;
      const line = window.innerHeight * 0.88;
      pending().forEach((el) => {
        if (el.getBoundingClientRect().top < line) el.classList.add("in");
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);
  return null;
}
