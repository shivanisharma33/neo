"use client";

import { useState } from "react";
import { FAQ, SALES_URL } from "@/lib/content";
import { Plus } from "../Icons";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export function Faq() {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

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
          {FAQ.map((f, i) => {
            const isOpen = open.has(i);
            return (
              <div key={f.q} className={`faq__item ${isOpen ? "is-open" : ""}`}>
                <h3 className="faq__q">
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => toggle(i)}
                  >
                    <span className="faq__num" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="faq__text">{f.q}</span>
                    <span className="faq__icon" aria-hidden="true">
                      <Plus />
                    </span>
                  </button>
                </h3>
                <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className="faq__a" inert={!isOpen}>
                  <div>
                    <p>{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </section>
  );
}
