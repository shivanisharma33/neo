"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/** Holographic "compute match" card: spend $500, get $500 in credits. */
export function CreditPass() {
  const ref = useRef<HTMLDivElement>(null);
  const [credit, setCredit] = useState(500);
  const [spend, setSpend] = useState(500);

  // Count up on load: the spend fills first, then the matched credit.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setCredit(0);
    setSpend(0);
    const start = performance.now() + 500;
    let raf = 0;
    const ease = (t: number) => 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3);
    const tick = (now: number) => {
      const t = (now - start) / 900;
      setSpend(Math.round(500 * ease(t)));
      setCredit(Math.round(500 * ease(t - 0.7)));
      if (t < 1.7) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Pointer tilt + sheen position (fine pointers only).
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--rx", `${((0.5 - y) * 10).toFixed(2)}deg`);
        el.style.setProperty("--ry", `${((x - 0.5) * 14).toFixed(2)}deg`);
        el.style.setProperty("--px", `${(x * 100).toFixed(1)}%`);
        el.style.setProperty("--py", `${(y * 100).toFixed(1)}%`);
      });
    };
    const leave = () => {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
      el.style.setProperty("--px", "30%");
      el.style.setProperty("--py", "20%");
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="pass-stage">
      <div
        className="pass"
        ref={ref}
        role="img"
        aria-label="NeoCloudz compute match: spend $500 and get $500 in credits, about 125 extra B200 hours"
      >
        <div className="pass__sheen" aria-hidden="true" />
        <div className="pass__grid" aria-hidden="true" />
        <div className="pass__top">
          <span className="pass__brand">
            <Image src="/brand/mark.png" alt="" width={28} height={28} />
            Compute Match
          </span>
          <span className="pass__chip" aria-hidden="true">
            <svg viewBox="0 0 40 30" width="40" height="30">
              <rect x="1" y="1" width="38" height="28" rx="5" fill="none" stroke="currentColor" strokeOpacity=".6" />
              <rect x="11" y="7" width="18" height="16" rx="2" fill="currentColor" fillOpacity=".18" stroke="currentColor" />
              {[0, 1, 2, 3].map((i) => (
                <g key={i}>
                  <path d={`M11 ${9 + i * 4}H4`} stroke="currentColor" strokeOpacity=".7" />
                  <path d={`M29 ${9 + i * 4}H36`} stroke="currentColor" strokeOpacity=".7" />
                </g>
              ))}
            </svg>
            2×
          </span>
        </div>

        <div className="pass__amount">
          <span className="pass__currency">+$</span>
          {credit}
          <span className="pass__cents">.00</span>
        </div>
        <p className="pass__label">in credits when you spend $500</p>

        <div className="pass__meter">
          <div className="pass__meter-head">
            <span>
              You spend <b>${spend}</b>
            </span>
            <span>
              We add <b className="txt-green">${credit}</b>
            </span>
          </div>
          <div className="pass__bar pass__bar--split">
            <span className="pass__bar-spend" style={{ width: `${(spend / 1000) * 100}%` }} />
            <span className="pass__bar-credit" style={{ left: "50%", width: `${(credit / 1000) * 100}%` }} />
          </div>
        </div>
      </div>
      <div className="pass-shadow" aria-hidden="true" />
    </div>
  );
}
