import { Fragment } from "react";
import { CONSOLE_SIGNIN, CONSOLE_SIGNUP } from "@/lib/content";
import { HeroVisual } from "../HeroVisual";
import { ArrowRight } from "../Icons";

/** Headline words animate in one after another (pure CSS, so no flash before hydration). */
function Words({ text, offset = 0 }: { text: string; offset?: number }) {
  return (
    <>
      {text.split(" ").map((w, i, all) => (
        <Fragment key={i}>
          <span className="hw" style={{ ["--i" as string]: i + offset }}>
            <span>{w}</span>
          </span>
          {i < all.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true" />
      <div className="hero__spot" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="eyebrow eyebrow--prompt" data-hero>
            NVIDIA Blackwell · GPU Cloud
          </p>
          <h1 id="hero-title" className="hero__title">
            <span className="hero__line">
              <Words text="Build on Blackwell." />
            </span>
            <span className="hero__line hero__line--accent">
              <Words text="Spend $500." offset={3} />{" "}
              <span className="hero__mark">
                <Words text="Get $500." offset={5} />
                <svg className="hero__underline" viewBox="0 0 300 18" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M4 12 C 70 4, 150 4, 296 10" pathLength={1} />
                </svg>
              </span>
            </span>
          </h1>
          <p className="hero__lead" data-hero>
            NVIDIA Blackwell GPUs and managed AI inference on one platform. Spend $500 on NeoCloudz and we add $500
            in credits to your account.
          </p>

          <div className="hero__cta" id="signup" data-hero>
            <a className="btn btn--primary btn--lg btn--glow" href={CONSOLE_SIGNUP}>
              Get started
              <ArrowRight />
            </a>
            <a className="btn btn--ghost-line btn--lg" href="#models">
              Explore models
            </a>
          </div>
          <p className="hero__fine" data-hero>
            Already have an account? <a href={CONSOLE_SIGNIN}>Sign In</a>
          </p>
        </div>

        <div className="hero__side" data-hero-visual>
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
