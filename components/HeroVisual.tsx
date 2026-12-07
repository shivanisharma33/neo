"use client";

import { useEffect, useRef } from "react";
import { CreditPass } from "./CreditPass";

/** Stylised B200-class GPU package rendered in SVG: substrate, twin dies, HBM stacks, traces. */
function GpuChip() {
  const hbm = [0, 1, 2, 3];
  return (
    <svg className="gpu-pkg" viewBox="0 0 420 420" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="chip-sub" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#121a13" />
          <stop offset="100%" stopColor="#070b07" />
        </linearGradient>
        <linearGradient id="chip-die" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1b2a1e" />
          <stop offset="55%" stopColor="#0d150f" />
          <stop offset="100%" stopColor="#16241a" />
        </linearGradient>
        <pattern id="chip-cells" width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="8" height="8" fill="none" stroke="rgba(45,255,122,.10)" strokeWidth=".6" />
        </pattern>
        <radialGradient id="chip-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgb(45,255,122)" stopOpacity=".35" />
          <stop offset="100%" stopColor="rgb(45,255,122)" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="210" cy="210" r="210" fill="url(#chip-glow)" />

      {/* edge pins */}
      {Array.from({ length: 24 }, (_, i) => (
        <g key={i} className="chip__pins">
          <rect x={46 + i * 13.6} y="22" width="5" height="12" rx="1" />
          <rect x={46 + i * 13.6} y="386" width="5" height="12" rx="1" />
          <rect x="22" y={46 + i * 13.6} width="12" height="5" rx="1" />
          <rect x="386" y={46 + i * 13.6} width="12" height="5" rx="1" />
        </g>
      ))}

      {/* substrate */}
      <rect x="38" y="38" width="344" height="344" rx="18" fill="url(#chip-sub)" className="chip__substrate" />

      {/* traces */}
      {[
        "M60 120 H110 V150",
        "M60 300 H110 V270",
        "M360 120 H310 V150",
        "M360 300 H310 V270",
        "M150 60 V100",
        "M270 60 V100",
        "M150 360 V320",
        "M270 360 V320",
      ].map((d, i) => (
        <path key={i} d={d} pathLength={1} className="chip__trace" style={{ ["--i" as string]: i }} />
      ))}

      {/* HBM stacks */}
      {hbm.map((i) => (
        <g key={`l${i}`}>
          <rect x="70" y={128 + i * 42} width="34" height="34" rx="4" className="chip__hbm" />
          <rect x="316" y={128 + i * 42} width="34" height="34" rx="4" className="chip__hbm" />
        </g>
      ))}

      {/* twin compute dies */}
      <g className="chip__dies">
        <rect x="118" y="112" width="88" height="196" rx="6" fill="url(#chip-die)" />
        <rect x="214" y="112" width="88" height="196" rx="6" fill="url(#chip-die)" />
        <rect x="118" y="112" width="88" height="196" rx="6" fill="url(#chip-cells)" />
        <rect x="214" y="112" width="88" height="196" rx="6" fill="url(#chip-cells)" />
        <rect x="205" y="140" width="10" height="140" rx="2" className="chip__bridge" />
      </g>
      <text x="210" y="344" textAnchor="middle" className="chip__label">
        B200
      </text>
    </svg>
  );
}

/**
 * Hero visual: GPU package behind the offer card, with pointer parallax for depth.
 * Disabled for touch devices and reduced motion.
 */
export function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const hero = el?.closest<HTMLElement>(".hero");
    if (!el || !hero) return;
    if (!window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--parx", x.toFixed(3));
        el.style.setProperty("--pary", y.toFixed(3));
        hero.style.setProperty("--spot-x", `${e.clientX - r.left}px`);
        hero.style.setProperty("--spot-y", `${e.clientY - r.top}px`);
        hero.classList.add("has-spot");
      });
    };
    const leave = () => {
      el.style.setProperty("--parx", "0");
      el.style.setProperty("--pary", "0");
      hero.classList.remove("has-spot");
    };
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", leave);
    return () => {
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="hv" ref={ref}>
      <div className="hv__chip">
        <GpuChip />
      </div>
      <div className="hv__card">
        <div className="hv__border" aria-hidden="true" />
        <CreditPass />
      </div>
    </div>
  );
}
