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
                <span className="chip__count">{f === "All" ? MODELS.length : MODELS.filter((m) => m.tag === f).length}</span>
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
                <th scope="col" className="num">Context</th>
                <th scope="col" className="num">TTFT</th>
                <th scope="col" className="num">Input</th>
                <th scope="col" className="num">Output</th>
                <th scope="col" className="num">Cached</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((m) => (
                <tr key={m.name}>
                  <th scope="row">
                    <span className="ptable__name">{m.name}</span>
                    <span className="ptable__vendor">{m.vendor}</span>
                  </th>
                  <td data-label="Best for">
                    <span className="tag">{m.tag}</span>
                    <span className="ptable__use">{m.use}</span>
                  </td>
                  <td data-label="Context" className="mono num">
                    {m.ctx}
                  </td>
                  <td data-label="TTFT" className="mono num">
                    {m.ttft} ms
                  </td>
                  <td data-label="Input" className="mono num ptable__in">
                    {usd(m.input)}
                  </td>
                  <td data-label="Output" className="mono num ptable__price">
                    <span className="meter-cell">
                      {usd(m.output)}
                      <i style={{ ["--w" as string]: `${(m.output / MAX_OUT) * 100}%` }} aria-hidden="true" />
                    </span>
                  </td>
                  <td data-label="Cached" className="mono num ptable__cached">
                    {usd(m.cached)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {rows.length === 0 && <p className="ptable__empty">No models in this category.</p>}
          <p className="ptable__foot" aria-live="polite">
            Showing {rows.length} of {MODELS.length} models · USD per 1M tokens · TTFT = median time to first token
          </p>
        </div>

        <div className="pricing__cta" data-reveal>
          <p>
            <b>Spend $500, get $500 in credits.</b> Double your compute on Blackwell.
          </p>
          <a className="btn btn--primary" href={CONSOLE_SIGNUP}>
            Claim the offer <ArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
}
