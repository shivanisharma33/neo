"use client";

import { useEffect } from "react";

/**
 * Lightweight scroll reveal (no animation library).
 * `[data-reveal]` elements fade/slide in once when they enter the viewport;
 * children of `[data-reveal-group]` are staggered. Content is visible without JS,
 * because the hidden state is only applied once `html.js-reveal` is set here.
 */
export function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Deep links (e.g. /#models): jump to the target after hydration.
    const id = decodeURIComponent(window.location.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: "instant" as ScrollBehavior, block: "start" }));

    // Process section: progress line fills with scroll; steps light up as it passes them.
    const wrap = document.querySelector<HTMLElement>("[data-steps]");
    const fill = wrap?.querySelector<HTMLElement>("[data-steps-fill]");
    const steps = wrap ? [...wrap.querySelectorAll<HTMLElement>("[data-step]")] : [];
    let raf = 0;
    const updateSteps = () => {
      if (!wrap || !fill) return;
      const r = wrap.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.75; // section top at 75% of viewport → 0
      const end = vh * 0.55; // section bottom at 55% → 1
      const p = Math.min(1, Math.max(0, (start - r.top) / (r.height + start - end)));
      fill.style.setProperty("--p", p.toFixed(3));
      steps.forEach((s, i) => s.classList.toggle("is-active", p >= i / steps.length + 0.02));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(updateSteps);
    };

    if (reduce) {
      fill?.style.setProperty("--p", "1");
      steps.forEach((s) => s.classList.add("is-active"));
      return;
    }
    updateSteps();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    document.querySelectorAll<HTMLElement>("[data-reveal-group]").forEach((group) => {
      group.querySelectorAll<HTMLElement>(":scope > [data-reveal]").forEach((el, i) => el.style.setProperty("--d", `${i * 70}ms`));
    });

    const els = [...document.querySelectorAll<HTMLElement>("[data-reveal]")];
    // Anything already on screen is shown immediately (no flash).
    const vh = window.innerHeight;
    els.forEach((el) => el.getBoundingClientRect().top < vh * 0.92 && el.classList.add("is-in"));
    root.classList.add("js-reveal");

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    els.filter((el) => !el.classList.contains("is-in")).forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
