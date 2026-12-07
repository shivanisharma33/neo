import { CONSOLE_SIGNIN, CONSOLE_SIGNUP, HERO_POINTS, SITE_URL } from "@/lib/content";
import { CreditPass } from "../CreditPass";
import { Decode } from "../Decode";
import { ArrowRight, Check } from "../Icons";

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__floor" />
        <div className="hero__horizon" />
        <div className="hero__beam hero__beam--1" />
        <div className="hero__beam hero__beam--2" />
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="eyebrow eyebrow--prompt" data-hero>
            <Decode text="GPU CLOUD + TOKEN FACTORY · NVIDIA BLACKWELL" />
          </p>
          <h1 id="hero-title" className="hero__title" data-hero>
            Build on Blackwell.
            <span>Start with $500 free.</span>
          </h1>
          <p className="hero__lead" data-hero>
            Sign up in under a minute, verify once, and get $500 in credits: about 125 hours of NVIDIA B200 time on
            single-tenant infrastructure.
          </p>
          <ul className="checks" data-hero>
            {HERO_POINTS.map((p) => (
              <li key={p}>
                <span className="checks__icon" aria-hidden="true">
                  <Check width={13} height={13} />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__side" data-hero-visual>
          <CreditPass />
          <div className="signup" id="signup">
            <a className="btn btn--primary btn--lg btn--block btn--glow" href={CONSOLE_SIGNUP}>
              Create your free account
              <ArrowRight />
            </a>
            <p className="signup__methods">Google, Microsoft or email · takes under a minute</p>
            <p className="signup__fine">
              Already have an account? <a href={CONSOLE_SIGNIN}>Sign In</a>
              <br />
              One-time identity verification unlocks credits. By signing up you accept the{" "}
              <a href={`${SITE_URL}/terms-of-service`}>Terms</a> and <a href={`${SITE_URL}/privacy-policy`}>Privacy Policy</a>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
