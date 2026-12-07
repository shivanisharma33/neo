import Image from "next/image";
import { LEGAL, NAV, SALES_URL, SITE_URL, SOCIALS } from "@/lib/content";
import { SocialIcon } from "../Icons";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a href={SITE_URL} aria-label="NeoCloudz home">
              <Image src="/brand/neocloudz-logo.png" alt="NeoCloudz" width={640} height={131} className="footer__logo" />
            </a>
            <p>The future of AI compute starts here.</p>
            <p className="footer__meta">Powered by DigiPowerX · U.S. Tier III data centers · TIA-942 Rated 3 · SOC 2 Type I</p>
          </div>

          <nav className="footer__cols" aria-label="Footer">
            {NAV.map((g) => (
              <div key={g.label}>
                <h2 className="footer__title">
                  <a href={g.href}>{g.label}</a>
                </h2>
                {g.children ? (
                  <ul>
                    {g.children.map((c) => (
                      <li key={c.label}>
                        <a href={c.href}>{c.label}</a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="footer__note">
                    <p>Dedicated clusters, private networking and SLA-backed uptime.</p>
                    <a href={SALES_URL}>Talk to sales →</a>
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} NeoCloudz Inc. · U.S.-owned, U.S.-based infrastructure</p>
          <ul className="footer__legal">
            {LEGAL.map((l) => (
              <li key={l.label}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
          <ul className="footer__social" aria-label="Social media">
            {SOCIALS.map((s) => (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`NeoCloudz on ${s.name} (opens in new tab)`}>
                  <SocialIcon name={s.name} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="footer__wordmark" aria-hidden="true">
        NeoCloudz
      </div>
    </footer>
  );
}
