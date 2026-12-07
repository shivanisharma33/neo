"use client";

import { useMemo, useState } from "react";
import { CONSOLE_SIGNUP, MODELS, type Model } from "@/lib/content";
import { ArrowRight } from "../Icons";

const FILTERS = ["All", "Reasoning", "General", "Coding", "Vision", "Agents", "Small"] as const;
type Filter = (typeof FILTERS)[number];

const SORTS = {
  input: { label: "Input price", fn: (a: Model, b: Model) => a.input - b.input },
  output: { label: "Output price", fn: (a: Model, b: Model) => a.output - b.output },
  ttft: { label: "Fastest TTFT", fn: (a: Model, b: Model) => a.ttft - b.ttft },
  ctx: { label: "Longest context", fn: (a: Model, b: Model) => parseInt(b.ctx) - parseInt(a.ctx) },
} as const;
type SortKey = keyof typeof SORTS | "default";

const usd = (n: number) => `$${n.toFixed(2)}`;
const MAX_OUT = Math.max(...MODELS.map((m) => m.output));

export function Pricing() {
  const [filter, setFilter] = useState<Filter>("All");
  const [sort, setSort] = useState<SortKey>("default");

  const rows = useMemo(() => {
    const list = MODELS.filter((m) => filter === "All" || m.tag === filter);
    return sort === "default" ? list : [...list].sort(SORTS[sort].fn);
  }, [filter, sort]);

  return (
    <section className="section pricing" id="pricing" aria-labelledby="pricing-title">
      <div className="container">
        <div className="section-head section-head--split">
          <div>
            <p className="eyebrow eyebrow--prompt" data-reveal>
              Token Factory pricing
            </p>
            <h2 id="pricing-title" className="h2" data-split>
              Published prices. <span>Pick the model that fits.</span>
            </h2>
          </div>
          <p className="section-head__lead" data-reveal>
            List prices in USD per 1M tokens. TTFT is median time to first token.
          </p>
        </div>

        <div className="pricing__controls" data-reveal>
          <div className="chips-filter" role="group" aria-label="Filter models by use">
            {FILTERS.map((f) => (
              <button key={f} type="button" aria-pressed={filter === f} className={`chip ${filter === f ? "is-active" : ""}`} onClick={() => setFilter(f)}>
                {f}
              </button>
            ))}
          </div>
          <label className="sort">
            <span>Sort</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
              <option value="default">Featured</option>
              {(Object.keys(SORTS) as (keyof typeof SORTS)[]).map((k) => (
                <option key={k} value={k}>
                  {SORTS[k].label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="ptable" data-reveal data-spotlight>
          <table>
            <caption className="sr-only">Token Factory model list prices</caption>
            <thead>
              <tr>
                <th scope="col">Model</th>
                <th scope="col">Best for</th>
                <th scope="col">Context</th>
                <th scope="col">TTFT</th>
                <th scope="col">Input / Output</th>
                <th scope="col">Cached</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((m) => (
                <tr key={m.name}>
                  <th scope="row">
                    <span className="ptable__name">{m.name}</span>
                    <span className="ptable__vendor">{m.vendor}</span>
                  </th>
                  <td data-label="Best for">{m.use}</td>
                  <td data-label="Context" className="mono">
                    {m.ctx}
                  </td>
                  <td data-label="TTFT" className="mono">
                    {m.ttft} ms
                  </td>
                  <td data-label="Input / Output" className="mono ptable__price">
                    <span className="meter-cell">
                      {usd(m.input)} / {usd(m.output)}
                      <i style={{ ["--w" as string]: `${(m.output / MAX_OUT) * 100}%` }} aria-hidden="true" />
                    </span>
                  </td>
                  <td data-label="Cached" className="mono">
                    {usd(m.cached)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {rows.length === 0 && <p className="ptable__empty">No models in this category.</p>}
        </div>

        <div className="pricing__cta" data-reveal>
          <p>
            <b>Every account starts with $500 in credits.</b> No credit card to sign up.
          </p>
          <a className="btn btn--primary" href={CONSOLE_SIGNUP}>
            Create free account <ArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
}
