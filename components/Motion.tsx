"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Wrap each word of a heading (including words inside nested spans) for a masked reveal. */
function splitWords(el: HTMLElement) {
  if (el.dataset.splitDone) return el.querySelectorAll<HTMLElement>(".word__inner");
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  nodes.forEach((node) => {
    const parts = (node.textContent ?? "").split(/(\s+)/);
    const frag = document.createDocumentFragment();
    parts.forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) {
        frag.appendChild(document.createTextNode(" "));
        return;
      }
      const outer = document.createElement("span");
      outer.className = "word";
      const inner = document.createElement("span");
      inner.className = "word__inner";
      inner.textContent = part;
      outer.appendChild(inner);
      frag.appendChild(outer);
    });
    node.parentNode?.replaceChild(frag, node);
  });
  el.dataset.splitDone = "1";
  return el.querySelectorAll<HTMLElement>(".word__inner");
}

export function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const start = "top 86%";

      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
        const words = splitWords(el);
        gsap.from(words, {
          yPercent: 110,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.045,
          scrollTrigger: { trigger: el, start, once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 28,
          autoAlpha: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start, once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal-stagger]").forEach((el) => {
        gsap.from(el.children, {
          y: 32,
          autoAlpha: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: el, start, once: true },
        });
      });

      // Process: progress line follows scroll; steps light up as the line passes them.
      const wrap = document.querySelector<HTMLElement>("[data-steps]");
      const fill = document.querySelector<HTMLElement>("[data-steps-fill]");
      if (wrap && fill) {
        const steps = gsap.utils.toArray<HTMLElement>("[data-step]", wrap);
        gsap.fromTo(
          fill,
          { "--p": 0 },
          {
            "--p": 1,
            ease: "none",
            scrollTrigger: {
              trigger: wrap,
              start: "top 75%",
              end: "bottom 55%",
              scrub: 0.6,
              onUpdate: (self) => {
                steps.forEach((s, i) => s.classList.toggle("is-active", self.progress >= i / steps.length + 0.02));
              },
            },
          },
        );
      }

      // Rack units power on in sequence.
      const units = gsap.utils.toArray<HTMLElement>("[data-ru]");
      if (units.length) {
        gsap.from(units, {
          autoAlpha: 0.15,
          x: -10,
          duration: 0.5,
          ease: "power2.out",
          stagger: 0.035,
          scrollTrigger: { trigger: units[0].parentElement, start: "top 80%", once: true },
        });
      }

      // Elements that run their own CSS animation once they scroll into view.
      gsap.utils.toArray<HTMLElement>("[data-inview]").forEach((el) => {
        ScrollTrigger.create({ trigger: el, start: "top 85%", once: true, onEnter: () => el.classList.add("is-in") });
      });

      // Gentle parallax on decorative glows.
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.to(el, { yPercent: 18, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
      });
    });

    // Without scroll animation, show every step as complete.
    mm.add("(prefers-reduced-motion: reduce)", () => {
      document.querySelectorAll("[data-step]").forEach((s) => s.classList.add("is-active"));
      document.querySelectorAll("[data-inview]").forEach((s) => s.classList.add("is-in"));
    });

    // Cursor spotlight on cards: one delegated listener, cards read --mx/--my in CSS.
    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest<HTMLElement>("[data-spotlight]");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (finePointer) document.addEventListener("pointermove", onMove, { passive: true });

    // Deep links (e.g. /#pricing): the browser's initial hash jump is lost during
    // hydration, so jump to the target ourselves once the layout exists.
    const id = decodeURIComponent(window.location.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    if (target) {
      requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: "instant" as ScrollBehavior, block: "start" });
        ScrollTrigger.refresh();
      });
    }

    // Fonts/images can shift layout after load; keep trigger positions accurate.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      window.removeEventListener("load", refresh);
      document.removeEventListener("pointermove", onMove);
      mm.revert();
    };
  }, []);

  return null;
}
