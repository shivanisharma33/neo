"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/** Holographic "compute pass" that visualises the $500 sign-up credit. */
export function CreditPass() {
  const ref = useRef<HTMLDivElement>(null);
  const [amount, setAmount] = useState(500);
  const [hours, setHours] = useState(125);

  // Count up on load.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setAmount(0);
    setHours(0);
    const start = performance.now() + 500;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.max(0, Math.min(1, (now - start) / 1400));
      const e = 1 - Math.pow(1 - p, 3);
      setAmount(Math.round(500 * e));
      setHours(Math.round(125 * e));
      if (p < 1) raf = requestAnimationFrame(tick);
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
      <div className="pass" ref={ref} role="img" aria-label="NeoCloudz compute pass: $500 in free credits, about 125 B200 hours, valid 30 days">
        <div className="pass__sheen" aria-hidden="true" />
        <div className="pass__grid" aria-hidden="true" />
        <div className="pass__top">
          <span className="pass__brand">
            <Image src="/brand/mark.png" alt="" width={28} height={28} />
            Compute Pass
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
            B200
          </span>
        </div>

        <div className="pass__amount">
          <span className="pass__currency">$</span>
          {amount}
          <span className="pass__cents">.00</span>
        </div>
        <p className="pass__label">free credits after verification</p>

        <div className="pass__meter">
          <div className="pass__meter-head">
            <span>NVIDIA B200 time</span>
            <span>≈{hours} h</span>
          </div>
          <div className="pass__bar">
            <span style={{ width: `${(hours / 125) * 100}%` }} />
          </div>
        </div>

        <dl className="pass__foot">
          <div>
            <dt>Valid</dt>
            <dd>30 days</dd>
          </div>
          <div>
            <dt>Card</dt>
            <dd>Not required</dd>
          </div>
          <div>
            <dt>Access</dt>
            <dd>B200 · B300</dd>
          </div>
        </dl>
      </div>
      <div className="pass-shadow" aria-hidden="true" />
    </div>
  );
}
