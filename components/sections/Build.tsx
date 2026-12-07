"use client";

import { useState } from "react";
import { CONSOLE_SIGNUP } from "@/lib/content";
import { HeroConsole } from "../HeroConsole";
import { ArrowRight, Check } from "../Icons";

const SNIPPETS = {
  python: `from openai import OpenAI
import os

# Same OpenAI SDK, new base URL
client = OpenAI(
    base_url=os.environ["NEOCLOUDZ_BASE_URL"],
    api_key=os.environ["NEOCLOUDZ_API_KEY"],
)

resp = client.chat.completions.create(
    model="<model-id-from-console>",
    messages=[{"role": "user", "content": "Hello, Blackwell"}],
    stream=True,
)`,
  node: `import OpenAI from "openai";

// Same OpenAI SDK, new base URL
const client = new OpenAI({
  baseURL: process.env.NEOCLOUDZ_BASE_URL,
  apiKey: process.env.NEOCLOUDZ_API_KEY,
});

const stream = await client.chat.completions.create({
  model: "<model-id-from-console>",
  messages: [{ role: "user", content: "Hello, Blackwell" }],
  stream: true,
});`,
  curl: `curl "$NEOCLOUDZ_BASE_URL/chat/completions" \\
  -H "Authorization: Bearer $NEOCLOUDZ_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "<model-id-from-console>",
    "messages": [{"role": "user", "content": "Hello, Blackwell"}],
    "stream": true
  }'`,
} as const;
type Lang = keyof typeof SNIPPETS;
const LABELS: Record<Lang, string> = { python: "Python", node: "Node.js", curl: "cURL" };

/** Minimal highlighter: comments, strings and keywords. Enough for these snippets. */
const KEYWORDS = /\b(from|import|const|await|new|true|True)\b/;
function highlight(code: string) {
  return code.split("\n").map((line, i) => {
    const trimmed = line.trimStart();
    const content =
      trimmed.startsWith("#") || trimmed.startsWith("//") ? (
        <span className="tok-c">{line}</span>
      ) : (
        line.split(/("[^"]*"|'[^']*'|\$[A-Z_]+)/g).map((part, j) => {
          if (/^["']/.test(part)) return <span key={j} className="tok-s">{part}</span>;
          if (/^\$[A-Z_]+$/.test(part)) return <span key={j} className="tok-v">{part}</span>;
          return part.split(KEYWORDS).map((w, k) => (KEYWORDS.test(w) ? <span key={`${j}-${k}`} className="tok-k">{w}</span> : w));
        })
      );
    return (
      <span key={i} className="code__line">
        {content}
        {"\n"}
      </span>
    );
  });
}

export function Build() {
  const [lang, setLang] = useState<Lang>("python");
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SNIPPETS[lang]);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="section build" id="build" aria-labelledby="build-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow eyebrow--prompt" data-reveal>
            One account, two ways to build
          </p>
          <h2 id="build-title" className="h2" data-split>
            Raw GPUs or managed tokens. <span>Your call.</span>
          </h2>
        </div>

        <div className="build__grid">
          <article className="panel" data-reveal data-spotlight>
            <header className="panel__head">
              <p className="mono-label">GPU as a Service</p>
              <h3 className="panel__title">On-demand Blackwell GPUs</h3>
              <p className="panel__body">
                Single GPUs, full nodes or bare-metal clusters with root access and no shared tenancy. PyTorch, NCCL and
                MPI work out of the box.
              </p>
            </header>
            <HeroConsole />
            <ul className="spec-pills">
              <li>
                <b>B200 · B300</b>
                <span>180 GB per GPU · 9 PFLOPs FP8</span>
              </li>
              <li>
                <b>GB200 · GB300 NVL72</b>
                <span>13.8 TB unified memory per rack</span>
              </li>
            </ul>
            <a className="panel__cta" href={CONSOLE_SIGNUP}>
              Launch a B200 <ArrowRight />
            </a>
          </article>

          <article className="panel panel--accent" data-reveal data-spotlight>
            <header className="panel__head">
              <p className="mono-label">
                Token Factory <span className="badge">Beta</span>
              </p>
              <h3 className="panel__title">Managed inference API</h3>
              <p className="panel__body">
                Six open models served on dedicated Blackwell. OpenAI-compatible, with streaming and tool calling. No
                GPU operations.
              </p>
            </header>

            <div className="code">
              <div className="code__bar">
                <div className="code__tabs" role="tablist" aria-label="Code language">
                  {(Object.keys(SNIPPETS) as Lang[]).map((l) => (
                    <button
                      key={l}
                      role="tab"
                      type="button"
                      aria-selected={lang === l}
                      className={`code__tab ${lang === l ? "is-active" : ""}`}
                      onClick={() => setLang(l)}
                    >
                      {LABELS[l]}
                    </button>
                  ))}
                </div>
                <button type="button" className="code__copy" onClick={copy} aria-live="polite">
                  {copied ? (
                    <>
                      <Check width={13} height={13} /> Copied
                    </>
                  ) : (
                    "Copy"
                  )}
                </button>
              </div>
              <pre className="code__body" tabIndex={0} aria-label={`${LABELS[lang]} example`}>
                <code key={lang}>{highlight(SNIPPETS[lang])}</code>
              </pre>
            </div>

            <ul className="ticks">
              <li>Zero data retention</li>
              <li>Streaming + tool calling</li>
              <li>Custom LoRA on dedicated endpoints</li>
            </ul>
            <a className="panel__cta" href={CONSOLE_SIGNUP}>
              Get an API key <ArrowRight />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
