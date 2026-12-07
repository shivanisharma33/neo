"use client";

import { useEffect, useRef, useState } from "react";
import { STATS } from "@/lib/content";

type Stat = (typeof STATS)[number];

function format(s: Stat, p: number) {
  if ("text" in s) return s.text;
  const d = "decimals" in s ? s.decimals : 0;
  const n = (s.value * p).toFixed(d);
  return `${"prefix" in s ? s.prefix : ""}${n}${s.suffix ?? ""}`;
}

export function Stats() {
  const ref = useRef<HTMLElement>(null);
  const [p, setP] = useState(1);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    setP(0);
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / 1300);
          setP(1 - Math.pow(1 - t, 3));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="stats" aria-label="Platform facts" ref={ref}>
      <dl className="container stats__grid">
        {STATS.map((s) => (
          <div key={s.label} className="stats__item">
            <dt>{s.label}</dt>
            <dd>{format(s, p)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
