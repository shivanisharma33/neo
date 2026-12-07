import { CONSOLE_SIGNUP, MODELS } from "@/lib/content";
import { ArrowRight } from "../Icons";

const usd = (n: number) => `$${n.toFixed(2)}`;

export function Models() {
  return (
    <section className="section models" id="models" aria-labelledby="models-title">
      <div className="container">
        <div className="section-head section-head--split" data-reveal>
          <div>
            <p className="eyebrow eyebrow--prompt">Token Factory</p>
            <h2 id="models-title" className="h2">
              Available models. <span>Ready to call.</span>
            </h2>
          </div>
          <p className="section-head__lead">
            Six open models served on dedicated NVIDIA Blackwell, behind an OpenAI-compatible API. List prices in USD per
            1M tokens.
          </p>
        </div>

        <ul className="mgrid" data-reveal-group>
          {MODELS.map((m) => (
            <li key={m.name} className="mcard" data-reveal>
              <div className="mcard__top">
                <span className="mcard__tag">{m.tag}</span>
                <span className="mcard__vendor">{m.vendor}</span>
              </div>
              <h3 className="mcard__name">{m.name}</h3>
              <p className="mcard__use">{m.use}</p>

              <dl className="mcard__price">
                <div>
                  <dt>Input</dt>
                  <dd>{usd(m.input)}</dd>
                </div>
                <div>
                  <dt>Output</dt>
                  <dd>{usd(m.output)}</dd>
                </div>
              </dl>

              <dl className="mcard__meta">
                <div>
                  <dt>Context</dt>
                  <dd>{m.ctx}</dd>
                </div>
                <div>
                  <dt>TTFT</dt>
                  <dd>{m.ttft} ms</dd>
                </div>
                <div>
                  <dt>Cached</dt>
                  <dd>{usd(m.cached)}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>

        <div className="models__foot" data-reveal>
          <p>TTFT is median time to first token. Prices are per 1M tokens.</p>
          <a className="text-cta" href={CONSOLE_SIGNUP}>
            Get an API key <ArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
}
