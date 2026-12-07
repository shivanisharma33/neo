import Image from "next/image";
import { CAPABILITIES, PARTNERS, STATS } from "@/lib/content";
import { ArrowUpRight } from "../Icons";

export function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container">
        <div className="about__intro" data-reveal>
          <p className="eyebrow eyebrow--prompt">About NeoCloudz</p>
          <h2 id="about-title" className="h2">
            AI infrastructure, <span>without the overhead.</span>
          </h2>
          <p className="about__lead">
            NeoCloudz is a U.S.-owned AI compute platform from DigiPowerX. We run NVIDIA Blackwell hardware in Tier III
            U.S. facilities, so teams can train, fine-tune and serve models on fast, reliable infrastructure.
          </p>
        </div>

        <ul className="caps" data-reveal-group>
          {CAPABILITIES.map((c, i) => (
            <li key={c.title} className="cap" data-reveal>
              <span className="cap__num" aria-hidden="true">
                0{i + 1}
              </span>
              <p className="cap__label">{c.label}</p>
              <h3 className="cap__title">{c.title}</h3>
              <p className="cap__body">{c.body}</p>
              <a className="cap__link" href={c.href}>
                Learn more <ArrowUpRight width={14} height={14} />
              </a>
            </li>
          ))}
        </ul>

        <div className="about__bottom" data-reveal>
          <dl className="stats">
            {STATS.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
          <ul className="logos" aria-label="Infrastructure partners">
            {PARTNERS.map((p) => (
              <li key={p.name}>
                <Image src={p.src} alt={p.name} width={p.w} height={p.h} sizes="120px" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
