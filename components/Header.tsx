"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { CONSOLE_SIGNIN, CONSOLE_SIGNUP, SITE_URL } from "@/lib/content";
import { ArrowRight } from "./Icons";

/** Minimal landing-page header: logo + account actions only, no site navigation. */
export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="topbar">
        <a href={CONSOLE_SIGNUP} className="topbar__link">
          <span className="topbar__dot" aria-hidden="true" />
          <span className="hide-sm">New accounts get&nbsp;</span>
          <b>$500 in Blackwell credits</b>
          <span className="hide-sm">&nbsp;· no credit card</span>
          <ArrowRight width={14} height={14} />
        </a>
      </div>

      <header className={`header ${scrolled ? "is-solid" : ""}`}>
        <div className="container header__inner">
          <a href={SITE_URL} className="header__logo" aria-label="NeoCloudz home">
            <Image src="/brand/neocloudz-logo.png" alt="NeoCloudz" width={640} height={131} priority />
          </a>
          <nav className="header__actions" aria-label="Account">
            <a className="header__signin" href={CONSOLE_SIGNIN}>
              Sign In
            </a>
            <a className="btn btn--primary btn--sm" href={CONSOLE_SIGNUP}>
              Sign Up
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}
