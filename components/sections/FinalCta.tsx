import Image from "next/image";
import { CONSOLE_SIGNUP } from "@/lib/content";
import { ArrowRight } from "../Icons";

export function FinalCta() {
  return (
    <section className="final" aria-labelledby="final-title">
      <div className="final__rings" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="final__floor" aria-hidden="true" />
      <div className="container final__inner">
        <div className="final__mark" data-reveal>
          <Image src="/brand/mark.png" alt="" width={72} height={72} />
        </div>
        <h2 id="final-title" className="final__title" data-split>
          Your next build <span>starts here.</span>
        </h2>
        <div className="ticket" data-reveal aria-label="Offer: spend $500, get $500 in credits">
          <div className="ticket__side">
            <span>You spend</span>
            <b>$500</b>
          </div>
          <span className="ticket__op" aria-hidden="true">
            →
          </span>
          <div className="ticket__side ticket__side--hi">
            <span>We add</span>
            <b>+$500</b>
          </div>
          <span className="ticket__total">= $1,000 of Blackwell compute</span>
        </div>
        <p className="final__lead" data-reveal>
          Blackwell in under a minute, billed per minute, on single-tenant U.S. infrastructure.
        </p>
        <div data-reveal>
          <a className="btn btn--primary btn--xl btn--glow" href={CONSOLE_SIGNUP}>
            Claim your $500 credit
            <ArrowRight />
          </a>
        </div>
        <p className="final__prompt" data-reveal>
          <span>neo@cluster:~$</span> sign up with Google, Microsoft or email<i aria-hidden="true" />
        </p>
      </div>
    </section>
  );
}
