import { FAQ, SALES_URL } from "@/lib/content";
import { Plus } from "../Icons";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export function Faq() {
  return (
    <section className="section faq" id="faq" aria-labelledby="faq-title">
      <div className="container faq__layout">
        <div className="faq__head">
          <p className="eyebrow eyebrow--prompt" data-reveal>
            FAQ
          </p>
          <h2 id="faq-title" className="h2" data-split>
            Questions before <span>you sign up.</span>
          </h2>
          <p className="section-head__lead" data-reveal>
            Planning something bigger?{" "}
            <a className="text-link" href={SALES_URL}>
              Talk to sales
            </a>{" "}
            about dedicated Grace Blackwell clusters.
          </p>
        </div>
        <div className="faq__list" data-reveal>
          {FAQ.map((f, i) => (
            <details key={f.q} className="faq__item" open={i === 0}>
              <summary>
                <span>{f.q}</span>
                <Plus className="faq__icon" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </section>
  );
}
