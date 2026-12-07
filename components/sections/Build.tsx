"use client";

import { useRef, useState } from "react";
import { CONSOLE_SIGNUP, MODELS } from "@/lib/content";
import { HeroConsole } from "../HeroConsole";
import { ArrowRight, Check } from "../Icons";

const SNIPPETS = {
  python: {
    file: "main.py",
    label: "Python",
    code: `from openai import OpenAI
import os

# Same OpenAI SDK, new base URL
client = OpenAI(
    base_url=os.environ["NEOCLOUDZ_BASE_URL"],
    api_key=os.environ["NEOCLOUDZ_API_KEY"],
)

stream = client.chat.completions.create(
    model="<model-id-from-console>",
    messages=[{"role": "user", "content": "Hello, Blackwell"}],
    stream=True,
)

for chunk in stream:
    print(chunk.choices[0].delta.content or "", end="")`,
  },
  node: {
    file: "index.mjs",
    label: "Node.js",
    code: `import OpenAI from "openai";

// Same OpenAI SDK, new base URL
const client = new OpenAI({
  baseURL: process.env.NEOCLOUDZ_BASE_URL,
  apiKey: process.env.NEOCLOUDZ_API_KEY,
});

const stream = await client.chat.completions.create({
  model: "<model-id-from-console>",
  messages: [{ role: "user", content: "Hello, Blackwell" }],
  stream: true,
});

for await (const chunk of stream) {
  process.stdout.write(chunk.choices[0]?.delta?.content ?? "");
}`,
  },
  curl: {
    file: "request.sh",
    label: "cURL",
    code: `curl "$NEOCLOUDZ_BASE_URL/chat/completions" \\
  -H "Authorization: Bearer $NEOCLOUDZ_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "<model-id-from-console>",
    "messages": [{"role": "user", "content": "Hello, Blackwell"}],
    "stream": true
  }'`,
  },
} as const;
type Lang = keyof typeof SNIPPETS;
const LANGS = Object.keys(SNIPPETS) as Lang[];

/* ---------- Tiny tokenizer: comments, strings, env vars, keywords, calls, numbers ---------- */
const TOKEN =
  /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\$[A-Z_]+|\b(?:from|import|const|await|new|for|of|in|async|true|false|True|False|None)\b|\b[A-Za-z_][\w]*(?=\()|\b\d+\b|-[A-Za-z]\b)/g;

function tokenClass(tok: string) {
  if (/^["']/.test(tok)) return "tok-s";
  if (/^\$[A-Z_]+$/.test(tok)) return "tok-v";
  if (/^\d+$/.test(tok)) return "tok-n";
  if (/^-[A-Za-z]$/.test(tok)) return "tok-f";
  if (/^(from|import|const|await|new|for|of|in|async|true|false|True|False|None)$/.test(tok)) return "tok-k";
  return "tok-fn";
}

function highlightLine(line: string) {
  const t = line.trimStart();
  if (t.startsWith("#") || t.startsWith("//")) return <span className="tok-c">{line}</span>;
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of line.matchAll(TOKEN)) {
    if (m.index! > last) out.push(line.slice(last, m.index));
    out.push(
      <span key={m.index} className={tokenClass(m[0])}>
        {m[0]}
      </span>,
    );
    last = m.index! + m[0].length;
  }
  out.push(line.slice(last));
  return out;
}

export function Build() {
  const [lang, setLang] = useState<Lang>("python");
  const [copied, setCopied] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const snippet = SNIPPETS[lang];
  const lines = snippet.code.split("\n");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(snippet.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const onTabKey = (e: React.KeyboardEvent) => {
    const i = LANGS.indexOf(lang);
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = LANGS[(i + d + LANGS.length) % LANGS.length];
    setLang(next);
    tabs.current[LANGS.indexOf(next)]?.focus();
  };

  return (
    <section className="section build" id="build" aria-labelledby="build-title">
      <div className="container">
        <div className="section-head section-head--split">
          <div>
            <p className="eyebrow eyebrow--prompt" data-reveal>
              One account, two ways to build
            </p>
            <h2 id="build-title" className="h2" data-split>
              Raw GPUs or managed tokens. <span>Your call.</span>
            </h2>
          </div>
          <p className="section-head__lead" data-reveal>
            Rent dedicated Blackwell hardware with root access, or skip GPU operations entirely and call open models
            through an OpenAI-compatible API.
          </p>
        </div>

        <div className="build__grid">
          {/* ---------- GPU as a Service ---------- */}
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
            <ul className="ticks">
              <li>Full root access</li>
              <li>Billed per minute</li>
              <li>InfiniBand 400G + WEKA storage</li>
            </ul>
            <a className="panel__cta" href={CONSOLE_SIGNUP}>
              Launch a B200 <ArrowRight />
            </a>
          </article>

          {/* ---------- Token Factory ---------- */}
          <article className="panel panel--accent" data-reveal data-spotlight>
            <header className="panel__head">
              <p className="mono-label">
                Token Factory <span className="badge">Beta</span>
              </p>
              <h3 className="panel__title">Managed inference API</h3>
              <p className="panel__body">
                Six open models served on dedicated Blackwell. OpenAI-compatible, with streaming and tool calling. No GPU
                operations.
              </p>
            </header>

            <div className="endpoint" aria-label="Endpoint">
              <span className="endpoint__method">POST</span>
              <code className="endpoint__path">
                <span>$NEOCLOUDZ_BASE_URL</span>/chat/completions
              </code>
              <span className="endpoint__tag">OpenAI-compatible</span>
            </div>

            <div className="editor">
              <div className="editor__bar">
                <div className="editor__tabs" role="tablist" aria-label="Code language" onKeyDown={onTabKey}>
                  {LANGS.map((l, i) => (
                    <button
                      key={l}
                      ref={(el) => {
                        tabs.current[i] = el;
                      }}
                      role="tab"
                      type="button"
                      id={`code-tab-${l}`}
                      aria-selected={lang === l}
                      aria-controls="code-panel"
                      tabIndex={lang === l ? 0 : -1}
                      className={`editor__tab ${lang === l ? "is-active" : ""}`}
                      onClick={() => setLang(l)}
                    >
                      <span className={`editor__dot editor__dot--${l}`} aria-hidden="true" />
                      {SNIPPETS[l].file}
                    </button>
                  ))}
                </div>
                <button type="button" className={`editor__copy ${copied ? "is-copied" : ""}`} onClick={copy} aria-label={copied ? "Copied" : "Copy code"}>
                  <span aria-live="polite">
                    {copied ? (
                      <>
                        <Check width={13} height={13} />
                        <span className="hide-sm">Copied</span>
                      </>
                    ) : (
                      <>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                          <rect x="9" y="9" width="12" height="12" rx="2" />
                          <path d="M5 15V5a2 2 0 0 1 2-2h10" />
                        </svg>
                        <span className="hide-sm">Copy</span>
                      </>
                    )}
                  </span>
                </button>
              </div>

              <div id="code-panel" role="tabpanel" aria-labelledby={`code-tab-${lang}`} className="editor__body" tabIndex={0}>
                <ol key={lang} className="editor__code" aria-label={`${snippet.label} example`}>
                  {lines.map((line, i) => (
                    <li key={i}>
                      <code>{highlightLine(line)}</code>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="editor__status">
                <span>{snippet.label}</span>
                <span>{lines.length} lines</span>
                <span className="editor__live">streaming</span>
              </div>
            </div>

            <div className="models-strip">
              <p className="models-strip__label">{MODELS.length} models available</p>
              <ul>
                {MODELS.map((m) => (
                  <li key={m.name}>
                    <a href="#pricing">
                      {m.name}
                      <span>{m.ctx}</span>
                    </a>
                  </li>
                ))}
              </ul>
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
