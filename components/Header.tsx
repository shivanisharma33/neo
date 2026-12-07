"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CONSOLE_SIGNIN, CONSOLE_SIGNUP, SECTIONS, SITE_URL } from "@/lib/content";
import { ArrowRight } from "./Icons";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    const els = ["#top", ...SECTIONS.map((s) => s.href)]
      .map((h) => document.querySelector<HTMLElement>(h))
      .filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        // Back in the hero → no section highlighted.
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id === "top" ? null : `#${e.target.id}`));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Close the mobile menu on Escape or when resizing up.
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(false);
        btnRef.current?.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = () => mq.matches && setMenu(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [menu]);

  return (
    <>
      <div className="topbar">
        <a href={CONSOLE_SIGNUP} className="topbar__link">
          <span className="topbar__dot" aria-hidden="true" />
          Spend $500,&nbsp;<b>get $500 in <span className="hide-xs">Blackwell </span>credits</b>
          <ArrowRight width={14} height={14} />
        </a>
      </div>

      <header className={`header ${scrolled || menu ? "is-solid" : ""}`}>
        <div className="container header__inner">
          <a href={SITE_URL} className="header__logo" aria-label="NeoCloudz home">
            <Image src="/brand/neocloudz-logo.png" alt="NeoCloudz" width={640} height={131} priority />
          </a>

          <nav className="nav" aria-label="Page sections">
            {SECTIONS.map((s) => (
              <a key={s.href} href={s.href} className={`nav__link ${active === s.href ? "is-active" : ""}`} aria-current={active === s.href ? "true" : undefined}>
                {s.label}
              </a>
            ))}
          </nav>

          <div className="header__actions">
            <a className="header__signin" href={CONSOLE_SIGNIN}>
              Sign In
            </a>
            <a className="btn btn--primary btn--sm" href={CONSOLE_SIGNUP}>
              Sign Up
            </a>
            <button
              ref={btnRef}
              type="button"
              className={`menu-btn ${menu ? "is-open" : ""}`}
              aria-label={menu ? "Close menu" : "Open menu"}
              aria-expanded={menu}
              aria-controls="mobile-menu"
              onClick={() => setMenu((m) => !m)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>

        <div id="mobile-menu" className={`mmenu ${menu ? "is-open" : ""}`} hidden={!menu}>
          <nav className="container" aria-label="Mobile">
            {SECTIONS.map((s) => (
              <a key={s.href} href={s.href} onClick={() => setMenu(false)}>
                {s.label}
                <ArrowRight width={16} height={16} />
              </a>
            ))}
            <a href={CONSOLE_SIGNIN} onClick={() => setMenu(false)}>
              Sign In
              <ArrowRight width={16} height={16} />
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}
