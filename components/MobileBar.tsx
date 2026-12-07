"use client";

import { useEffect, useState } from "react";
import { CONSOLE_SIGNUP } from "@/lib/content";

/** Sticky sign-up bar on small screens; appears once the hero CTA scrolls away. */
export function MobileBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const target = document.getElementById("signup");
    if (!target) return;
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 });
    io.observe(target);
    return () => io.disconnect();
  }, []);

  return (
    <div className={`mbar ${show ? "is-visible" : ""}`} aria-hidden={!show} inert={!show}>
      <p>
        <b>Spend $500</b>
        <span>Get $500 in credits</span>
      </p>
      <a className="btn btn--primary" href={CONSOLE_SIGNUP}>
        Sign Up
      </a>
    </div>
  );
}
