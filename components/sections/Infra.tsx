import Image from "next/image";
import { PARTNERS, PILLARS } from "@/lib/content";

/* Small technical diagrams, one per pillar. Decorative: the text carries the facts. */

function TenantViz() {
  return (
    <svg viewBox="0 0 200 96" className="viz" aria-hidden="true">
      <rect x="6" y="6" width="188" height="84" rx="8" className="viz__frame" />
      <text x="16" y="22" className="viz__label">
        node · single tenant
      </text>
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i} className="viz__cell" style={{ ["--i" as string]: i }}>
          <rect x={16 + (i % 4) * 44} y={32 + Math.floor(i / 4) * 26} width="36" height="20" rx="3" />
          <text x={34 + (i % 4) * 44} y={46 + Math.floor(i / 4) * 26} textAnchor="middle">
            yours
          </text>
        </g>
      ))}
    </svg>
  );
}

function TierViz() {
  return (
    <svg viewBox="0 0 200 96" className="viz" aria-hidden="true">
      <text x="10" y="18" className="viz__label">
        feed A
      </text>
      <text x="10" y="86" className="viz__label">
        feed B
      </text>
      <path d="M48 14 H120 V34" className="viz__line viz__line--a" />
      <path d="M48 82 H120 V62" className="viz__line viz__line--b" />
      <rect x="100" y="34" width="40" height="28" rx="4" className="viz__frame" />
      <text x="120" y="52" textAnchor="middle" className="viz__label viz__label--hi">
        rack
      </text>
      {[0, 1, 2].map((i) => (
        <rect key={i} x={156} y={26 + i * 16} width="34" height="10" rx="2" className={`viz__psu ${i === 2 ? "viz__psu--spare" : ""}`} />
      ))}
      <text x="173" y="88" textAnchor="middle" className="viz__label">
        N+1
      </text>
    </svg>
  );
}

function StorageViz() {
  const bars = [0.35, 0.55, 0.42, 0.7, 0.62, 0.85, 0.78, 1];
  return (
    <svg viewBox="0 0 200 96" className="viz" aria-hidden="true">
      <text x="10" y="16" className="viz__label">
        aggregate throughput
      </text>
      <text x="190" y="16" textAnchor="end" className="viz__label viz__label--hi">
        1.4 TB/s
      </text>
      <line x1="10" y1="86" x2="190" y2="86" className="viz__axis" />
      {bars.map((h, i) => (
        <rect
          key={i}
          x={14 + i * 22}
          y={86 - h * 58}
          width="14"
          height={h * 58}
          rx="2"
          className="viz__bar"
          style={{ ["--i" as string]: i }}
        />
      ))}
    </svg>
  );
}

function PueViz() {
  // Gauge from PUE 1.0 (left) to 2.0 (right); needle just under 1.3.
  const angle = -90 + ((1.28 - 1) / 1) * 180;
  return (
    <svg viewBox="0 0 200 96" className="viz" aria-hidden="true">
      <path d="M40 86 A60 60 0 0 1 160 86" className="viz__track" />
      <path d="M40 86 A60 60 0 0 1 160 86" className="viz__arc" pathLength="100" />
      <g className="viz__needle" style={{ ["--a" as string]: `${angle}deg` }}>
        <line x1="100" y1="86" x2="100" y2="38" />
        <circle cx="100" cy="86" r="4" />
      </g>
      <text x="24" y="90" textAnchor="middle" className="viz__label">
        1.0
      </text>
      <text x="176" y="90" textAnchor="middle" className="viz__label">
        2.0
      </text>
      <text x="100" y="20" textAnchor="middle" className="viz__label viz__label--hi">
        target PUE &lt;1.3
      </text>
    </svg>
  );
}

const VIZ = [TenantViz, TierViz, StorageViz, PueViz];

export function Infra() {
  return (
    <section className="section infra" id="infrastructure" aria-labelledby="infra-title">
      <div className="infra__glow" aria-hidden="true" />
      <div className="container">
        <div className="section-head section-head--split">
          <div>
            <p className="eyebrow eyebrow--prompt" data-reveal>
              Infrastructure
            </p>
            <h2 id="infra-title" className="h2" data-split>
              Infrastructure you can <span>put in production.</span>
            </h2>
          </div>
          <p className="section-head__lead" data-reveal>
            U.S.-owned, single-tenant and SOC 2 Type I compliant, from the power feed to the parallel filesystem.
          </p>
        </div>

        <ul className="pillars" data-reveal-stagger>
          {PILLARS.map((p, i) => {
            const Viz = VIZ[i];
            return (
              <li key={p.title} className="pillar" data-spotlight data-inview>
                <div className="pillar__viz">
                  <Viz />
                </div>
                <div className="pillar__readout">
                  <span>
                    {String(i + 1).padStart(2, "0")} · {p.k}
                  </span>
                  <b>{p.v}</b>
                </div>
                <h3 className="pillar__title">{p.title}</h3>
                <p className="pillar__body">{p.body}</p>
              </li>
            );
          })}
        </ul>

        <div className="partners" data-reveal>
          <p className="partners__label">Infrastructure partners</p>
          <ul className="partners__grid">
            {PARTNERS.map((p) => (
              <li key={p.name} className="partners__tile" title={p.name}>
                <Image src={p.src} alt={p.name} width={p.w} height={p.h} sizes="140px" />
              </li>
            ))}
            <li className="partners__tile" title="WEKA">
              <span className="partners__wordmark">WEKA</span>
            </li>
            <li className="partners__tile" title="Tier III certified data center">
              <Image src="/partners/tier3.svg" alt="Tier III certified data center" width={76} height={75} unoptimized className="partners__badge" />
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
