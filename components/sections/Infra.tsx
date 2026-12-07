import Image from "next/image";
import { PARTNERS, PILLARS } from "@/lib/content";

export function Infra() {
  return (
    <section className="section infra" id="infrastructure" aria-labelledby="infra-title">
      <div className="infra__glow" aria-hidden="true" data-parallax />
      <div className="container">
        <div className="section-head">
          <p className="eyebrow eyebrow--prompt" data-reveal>
            Infrastructure
          </p>
          <h2 id="infra-title" className="h2" data-split>
            Infrastructure you can <span>put in production.</span>
          </h2>
        </div>

        <ul className="pillars" data-reveal-stagger>
          {PILLARS.map((p, i) => (
            <li key={p.title} className="pillar" data-spotlight>
              <div className="pillar__readout" aria-hidden="true">
                <span>
                  {String(i + 1).padStart(2, "0")} · {p.k}
                </span>
                <b>{p.v}</b>
              </div>
              <h3 className="pillar__title">{p.title}</h3>
              <p className="pillar__body">{p.body}</p>
            </li>
          ))}
        </ul>

        <div className="partners" data-reveal>
          <span className="partners__label">Infrastructure partners</span>
          <ul className="partners__logos">
            {PARTNERS.map((p) => (
              <li key={p.name}>
                <Image src={p.src} alt={p.name} width={p.w} height={p.h} sizes="160px" />
              </li>
            ))}
            <li>
              <span className="partners__wordmark">WEKA</span>
            </li>
            <li>
              <Image src="/partners/tier3.svg" alt="Tier III certified data center" width={76} height={75} unoptimized className="partners__badge" />
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
