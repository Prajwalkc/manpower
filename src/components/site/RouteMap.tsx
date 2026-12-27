"use client";

import { useEffect, useRef, useState } from "react";
import { LICENCE } from "@/config/site";

/**
 * Schematic route map: Nepal to the Gulf, Japan and Europe.
 *
 * Not drawn to geography. The Gulf capitals sit within a few hundred
 * kilometres of each other, so on a true map their labels collide; a fan of
 * equal-length routes reads cleanly on a phone.
 *
 * Plays once: routes draw in, then one route at a time glows as a moving
 * dotted line with a small plane flying along it. With reduced motion the
 * map is drawn complete and stays still.
 */

const K = { x: 800, y: 330 };
const R = 560;

/** Top to bottom on screen. */
const MARKETS = ["Kuwait", "Bahrain", "Saudi Arabia", "Qatar", "UAE", "Oman"];
/** Order the spotlight visits them in. */
const ORDER = ["UAE", "Saudi Arabia", "Qatar", "Kuwait", "Oman", "Bahrain", "Japan", "Europe"];

type Route = { name: string; d: string; x: number; y: number; lx: number; ly: number; anchor: "end" };

const ROUTES: Route[] = MARKETS.map((name, k) => {
  const th = ((152 + k * 11.2) * Math.PI) / 180;
  const x = Math.round(K.x + R * Math.cos(th));
  const y = Math.round(K.y - R * Math.sin(th));
  const mx = Math.round((K.x + x) / 2);
  const my = Math.round((K.y + y) / 2 - 45);
  return { name, d: `M${K.x} ${K.y} Q${mx} ${my} ${x} ${y}`, x, y, lx: x - 18, ly: y + 6, anchor: "end" };
});
const JAPAN = { name: "Japan", d: `M${K.x} ${K.y} Q${K.x + 60} ${K.y - 170} 1000 140`, x: 1000, y: 140 };

const EUROPE = { name: "Europe", d: `M${K.x} ${K.y} Q660 125 535 65`, x: 535, y: 65 };

const ALL = [...ROUTES, JAPAN, EUROPE];
const indexOf = (name: string) => ALL.findIndex((r) => r.name === name);
const PLANE =
  "M-9 -1.2 L3 -1.2 L9 0 L3 1.2 L-9 1.2 Z M-2 -1 L2 -1 L-1 -7 L-4 -7 Z M-2 1 L2 1 L-1 7 L-4 7 Z M-9 -1 L-7 -1 L-9 -4 L-10.5 -4 Z M-9 1 L-7 1 L-9 4 L-10.5 4 Z";

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export default function RouteMap() {
  const [intro, setIntro] = useState(true);
  const [active, setActive] = useState<number | null>(null);
  const paths = useRef<(SVGPathElement | null)[]>([]);
  const plane = useRef<SVGGElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Reduced motion: CSS shows the fully drawn map and nothing moves.
    if (reduce) return;
    let step = 0;
    let timer: number | undefined;
    const next = () => {
      setActive(indexOf(ORDER[step % ORDER.length]));
      step += 1;
    };
    const start = window.setTimeout(() => {
      setIntro(false);
      next();
      timer = window.setInterval(next, 2400);
    }, 3600);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    const p = active === null ? null : paths.current[active];
    const g = plane.current;
    if (!p || !g) return;
    const L = p.getTotalLength();
    const t0 = performance.now();
    const dur = 1900;
    let raf = 0;
    const frame = (now: number) => {
      const t = Math.min(1, (now - t0) / dur);
      const at = ease(t) * L;
      const a = p.getPointAtLength(at);
      const b = p.getPointAtLength(Math.min(L, at + 1));
      const c = p.getPointAtLength(Math.max(0, at - 1));
      const ang = (Math.atan2(b.y - c.y, b.x - c.x) * 180) / Math.PI;
      g.setAttribute("transform", `translate(${a.x},${a.y}) rotate(${ang})`);
      g.setAttribute("opacity", String(t < 0.08 ? t / 0.08 : t > 0.9 ? (1 - t) / 0.1 : 1));
      if (t < 1) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [active]);

  const on = (i: number) => (active === i ? " on" : "");
  const delay = (i: number, base: number) => ({ animationDelay: `${(base + i * 0.18).toFixed(2)}s` });

  return (
    <svg
      className={`routes${intro ? " intro" : ""}`}
      viewBox="-60 0 1080 640"
      role="img"
      aria-label="Routes from Nepal to the United Arab Emirates, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain, Japan and Europe"
    >
      <mask id="route-mask" maskUnits="userSpaceOnUse" x="-60" y="0" width="1080" height="640">
        {ALL.map((r, i) => (
          <path key={r.name} className="md" pathLength={1} style={delay(i, 0.5)} d={r.d} />
        ))}
      </mask>
      <g mask="url(#route-mask)">
        {ALL.map((r, i) => (
          <path key={r.name} ref={(el) => { paths.current[i] = el; }} className={`arc${on(i)}`} d={r.d} />
        ))}
      </g>
      {ROUTES.map((r, i) => (
        <g key={r.name}>
          <circle className={`city${on(i)}`} cx={r.x} cy={r.y} r={6} style={delay(i, 1.4)} />
          <text className={on(i).trim()} x={r.lx} y={r.ly} textAnchor={r.anchor} style={delay(i, 1.5)}>
            {r.name}
          </text>
        </g>
      ))}
      <circle className={`city${on(6)}`} cx={JAPAN.x} cy={JAPAN.y} r={6} style={{ animationDelay: "2.5s" }} />
      <text className={on(6).trim()} x={1000} y={112} textAnchor="end" style={{ animationDelay: "2.6s" }}>
        Japan · SSW
      </text>
      <circle className={`city${on(7)}`} cx={EUROPE.x} cy={EUROPE.y} r={6} style={{ animationDelay: "2.7s" }} />
      <text className={on(7).trim()} x={EUROPE.x} y={EUROPE.y - 20} textAnchor="middle" style={{ animationDelay: "2.8s" }}>
        Europe
      </text>
      <g ref={plane} className="plane" opacity={0}>
        <g className="pl-in"><path d={PLANE} /></g>
      </g>
      <circle className="ktm-ring" cx={K.x} cy={K.y} r={22} />
      <circle className="ktm" cx={K.x} cy={K.y} r={10} />
      <text className="ktm-l" x={K.x} y={K.y + 48} textAnchor="middle">Nepal</text>
      <text className="ktm-s" x={K.x} y={K.y + 72} textAnchor="middle">Licence {LICENCE.number}</text>
    </svg>
  );
}
