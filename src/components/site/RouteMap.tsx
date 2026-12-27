"use client";

import { useEffect, useRef, useState } from "react";
import { LICENCE } from "@/config/site";
import { REGIONS } from "@/config/regions";

const K = { x: 800, y: 330 };
const POSITIONS: Record<(typeof REGIONS)[number]["slug"], { x: number; y: number; lx: number; ly: number; anchor: "start" | "middle" | "end" }> = {
  gcc: { x: 285, y: 300, lx: 265, ly: 306, anchor: "end" },
  europe: { x: 510, y: 75, lx: 510, ly: 48, anchor: "middle" },
  apac: { x: 965, y: 205, lx: 960, ly: 241, anchor: "end" },
  "east-asia": { x: 870, y: 75, lx: 870, ly: 47, anchor: "middle" },
  latam: { x: 95, y: 535, lx: 105, ly: 580, anchor: "start" },
  "australia-new-zealand": { x: 930, y: 550, lx: 930, ly: 591, anchor: "end" },
};

const ROUTES = REGIONS.map((region) => {
  const p = POSITIONS[region.slug];
  const mx = Math.round((K.x + p.x) / 2);
  const my = Math.round((K.y + p.y) / 2 - 60);
  return { ...region, ...p, d: `M${K.x} ${K.y} Q${mx} ${my} ${p.x} ${p.y}` };
});

const PLANE =
  "M-9-1.2 L3-1.2 L9 0 L3 1.2 L-9 1.2 Z M-2-1 L2-1 L-1-7 L-4-7 Z M-2 1 L2 1 L-1 7 L-4 7 Z M-9-1 L-7-1 L-7-4 L-10.5-4 Z M-9 1 L-7 1 L-7 4 L-10.5 4 Z";

export default function RouteMap() {
  const [intro, setIntro] = useState(true);
  const [active, setActive] = useState<number | null>(null);
  const paths = useRef<(SVGPathElement | null)[]>([]);
  const plane = useRef<SVGGElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let step = 0;
    const next = () => { setActive(step % ROUTES.length); step += 1; };
    let timer: number | undefined;
    const start = window.setTimeout(() => {
      setIntro(false);
      next();
      timer = window.setInterval(next, 2400);
    }, 3600);
    return () => { window.clearTimeout(start); window.clearInterval(timer); };
  }, []);

  useEffect(() => {
    const path = active === null ? null : paths.current[active];
    const marker = plane.current;
    if (!path || !marker) return;
    const length = path.getTotalLength();
    const start = performance.now();
    let frame = 0;
    const move = (now: number) => {
      const t = Math.min(1, (now - start) / 1900);
      const distance = t * length;
      const a = path.getPointAtLength(distance);
      const b = path.getPointAtLength(Math.min(length, distance + 1));
      const c = path.getPointAtLength(Math.max(0, distance - 1));
      const angle = Math.atan2(b.y - c.y, b.x - c.x) * 180 / Math.PI;
      marker.setAttribute("transform", `translate(${a.x},${a.y}) rotate(${angle})`);
      marker.setAttribute("opacity", String(Math.min(1, t * 12, (1 - t) * 10)));
      if (t < 1) frame = requestAnimationFrame(move);
    };
    frame = requestAnimationFrame(move);
    return () => cancelAnimationFrame(frame);
  }, [active]);

  return (
    <svg className={`routes${intro ? " intro" : ""}`} viewBox="-60 0 1080 640" role="img"
      aria-label="Routes from Nepal to the GCC, Europe, Asia Pacific, East Asia, Latin America, Australia and New Zealand">
      <mask id="route-mask" maskUnits="userSpaceOnUse" x="-60" y="0" width="1080" height="640">
        {ROUTES.map((r, i) => <path key={r.slug} className="md" pathLength={1} style={{ animationDelay: `${0.5 + i * 0.18}s` }} d={r.d} />)}
      </mask>
      <g mask="url(#route-mask)">
        {ROUTES.map((r, i) => (
          <path key={r.slug} ref={(el) => { paths.current[i] = el; }} className={`arc${active === i ? " on" : ""}`} d={r.d} />
        ))}
      </g>
      {ROUTES.map((r, i) => (
        <g key={r.slug}>
          <circle className={`city${active === i ? " on" : ""}`} cx={r.x} cy={r.y} r={6} style={{ animationDelay: `${1.4 + i * 0.18}s` }} />
          <text className={active === i ? "on" : ""} x={r.lx} y={r.ly} textAnchor={r.anchor}
            style={{ animationDelay: `${1.5 + i * 0.18}s` }}>{r.name}</text>
        </g>
      ))}
      <g ref={plane} className="plane" opacity={0}><g className="pl-in"><path d={PLANE} /></g></g>
      <circle className="ktm-ring" cx={K.x} cy={K.y} r={22} />
      <circle className="ktm" cx={K.x} cy={K.y} r={10} />
      <text className="ktm-l" x={K.x} y={K.y + 48} textAnchor="middle">Nepal</text>
      <text className="ktm-s" x={K.x} y={K.y + 72} textAnchor="middle">Licence {LICENCE.number}</text>
    </svg>
  );
}
