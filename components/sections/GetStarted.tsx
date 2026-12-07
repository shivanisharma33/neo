"use client";

import { useEffect, useRef } from "react";
import { CONSOLE_SIGNIN, CONSOLE_SIGNUP, SALES_URL, SIGNUP_POINTS } from "@/lib/content";
import { ArrowRight, ArrowUpRight, Check } from "../Icons";

export function GetStarted() {
  const shellRef = useRef<HTMLDivElement>(null);

  // Cursor-following emerald spotlight inside the CTA shell (fine pointers only).
  useEffect(() => {
    const el = shellRef.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--cx", `${e.clientX - r.left}px`);
      el.style.setProperty("--cy", `${e.clientY - r.top}px`);
      el.classList.add("has-spot");
    };
    const leave = () => el.classList.remove("has-spot");
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <section className="section start" id="get-started" aria-labelledby="start-title">
      <div className="container">
        <div data-reveal>
          <div ref={shellRef} className="start__shell">
            {/* Atmospheric layers */}
            <div className="start__aurora" aria-hidden="true" />
            <div className="start__beam" aria-hidden="true" />
            <div className="start__spot" aria-hidden="true" />
            <div className="start__grid" aria-hidden="true" />

            {/* Subtle symmetrical hardware circuit traces framing the stage */}
            <svg className="start__traces start__traces--l" viewBox="0 0 220 320" fill="none" aria-hidden="true">
              <path d="M0 64 H72 L108 100 H176" />
              <path d="M0 160 H136 L160 184 H206" />
              <path d="M0 256 H84 L116 224 H168" />
              <circle cx="176" cy="100" r="3" />
              <circle cx="206" cy="184" r="3" />
              <circle cx="168" cy="224" r="3" />
            </svg>
            <svg className="start__traces start__traces--r" viewBox="0 0 220 320" fill="none" aria-hidden="true">
              <path d="M220 64 H148 L112 100 H44" />
              <path d="M220 160 H84 L60 184 H14" />
              <path d="M220 256 H136 L104 224 H52" />
              <circle cx="44" cy="100" r="3" />
              <circle cx="14" cy="184" r="3" />
              <circle cx="52" cy="224" r="3" />
            </svg>

            {/* Architectural corner reticles */}
            <span className="start__corner start__corner--tl" aria-hidden="true" />
            <span className="start__corner start__corner--tr" aria-hidden="true" />
            <span className="start__corner start__corner--bl" aria-hidden="true" />
            <span className="start__corner start__corner--br" aria-hidden="true" />

            <div className="start__copy">
              <div className="start__badge">
                <span className="start__pulse" aria-hidden="true" />
                <span>1 : 1 Compute Match · +$500 Credits</span>
              </div>

              <h2 id="start-title" className="start__title">
                Double your compute <span>from day one.</span>
              </h2>

              <p className="start__lead">
                Spend $500 on NeoCloudz and we add $500 in credits to your account — about 125 more hours of NVIDIA B200 time.
              </p>

              <div className="start__cta">
                <a className="btn btn--primary btn--lg btn--glow start__primary" href={CONSOLE_SIGNUP}>
                  Create your account
                  <ArrowRight />
                </a>
                <a className="btn btn--ghost-line btn--lg start__secondary" href={CONSOLE_SIGNIN}>
                  Sign In
                </a>
              </div>

              <ul className="start__points">
                {SIGNUP_POINTS.map((p, idx) => (
                  <li key={p}>
                    <span className="start__check" aria-hidden="true">
                      <Check width={12} height={12} />
                    </span>
                    <div className="start__point-body">
                      <span className="start__point-idx">0{idx + 1}</span>
                      <span>{p}</span>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="start__foot">
                <div className="start__specs">
                  <span>&lt;60s provisioning</span>
                  <i aria-hidden="true" />
                  <span>99.99% Uptime SLA</span>
                  <i aria-hidden="true" />
                  <span>Tier III U.S. data centers</span>
                </div>
                <p className="start__enterprise">
                  Need dedicated GB200 NVL72 racks?{" "}
                  <a href={SALES_URL}>
                    Talk to sales
                    <ArrowUpRight width={14} height={14} />
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
