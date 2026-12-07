"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Mode = "node" | "rack";
type GpuState = "queued" | "booting" | "online";

const SCRIPTS: Record<Mode, { cmd: string; lines: { tag: "info" | "ok"; text: string }[] }> = {
  node: {
    cmd: "neo deploy --gpu b200 --count 8",
    lines: [
      { tag: "info", text: "allocating 8× NVIDIA B200 · 180 GB SXM" },
      { tag: "info", text: "attaching InfiniBand 400G fabric" },
      { tag: "info", text: "mounting WEKA volume → /mnt/data" },
      { tag: "ok", text: "node ready · root access granted" },
    ],
  },
  rack: {
    cmd: "neo cluster create --rack gb200-nvl72",
    lines: [
      { tag: "info", text: "reserving 72× GB200 · 36× Grace CPU" },
      { tag: "info", text: "NVLink domain · 13.8 TB unified memory" },
      { tag: "info", text: "NVLink-C2C 900 GB/s · InfiniBand NDR 400G" },
      { tag: "ok", text: "dedicated bare-metal rack ready" },
    ],
  },
};

const COUNT: Record<Mode, number> = { node: 8, rack: 72 };
const BOOT_MS = 650;

function describe(mode: Mode, i: number) {
  if (mode === "node")
    return { id: `GPU ${String(i).padStart(2, "0")}`, chip: "NVIDIA B200", mem: "180 GB SXM", link: "NVLink · IB 400G" };
  return {
    id: `Tray ${String(Math.floor(i / 4) + 1).padStart(2, "0")} · GPU ${(i % 4) + 1}`,
    chip: "NVIDIA GB200",
    mem: "192 GB HBM3e",
    link: "NVLink-C2C 900 GB/s",
  };
}

const STATE_LABEL: Record<GpuState, string> = { queued: "Queued", booting: "Booting", online: "Online" };

export function HeroConsole() {
  const [mode, setMode] = useState<Mode>("node");
  const [run, setRun] = useState(0);
  const [typed, setTyped] = useState(0);
  const [shown, setShown] = useState(0);
  const [booted, setBooted] = useState(0); // GPUs that have started booting
  const [online, setOnline] = useState(0); // GPUs fully online
  const [selected, setSelected] = useState<number | null>(null);
  const [started, setStarted] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const script = SCRIPTS[mode];
  const total = COUNT[mode];

  // Start the boot sequence only once the console is on screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setStarted(true), io.disconnect()), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Sequence: type command → print log → boot GPUs in waves → online.
  useEffect(() => {
    if (!started) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setSelected(null);
    if (reduce) {
      setTyped(script.cmd.length);
      setShown(script.lines.length);
      setBooted(total);
      setOnline(total);
      return;
    }
    setTyped(0);
    setShown(0);
    setBooted(0);
    setOnline(0);
    const timers: number[] = [];
    const at = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));
    let t = 250;
    for (let c = 1; c <= script.cmd.length; c++) at((t += 24), () => setTyped(c));
    t += 250;
    const bootStart = t + 300;
    script.lines.forEach((_, i) => at(t + i * 420, () => setShown(i + 1)));
    const step = mode === "node" ? 120 : 22;
    for (let g = 1; g <= total; g++) {
      at(bootStart + g * step, () => setBooted(g));
      at(bootStart + g * step + BOOT_MS, () => setOnline(g));
    }
    return () => timers.forEach(clearTimeout);
  }, [mode, run, started, script, total]);

  const cells = useMemo(() => Array.from({ length: total }, (_, i) => i), [total]);
  const stateOf = (i: number): GpuState => (i < online ? "online" : i < booted ? "booting" : "queued");
  const done = online >= total;
  const detail = selected !== null ? describe(mode, selected) : null;
  const elapsed = (ms: number) => `${(ms / 1000).toFixed(2).padStart(5, "0")}s`;

  const cell = (i: number) => {
    const st = stateOf(i);
    return (
      <button
        key={`${mode}-${i}`}
        type="button"
        className={`gpu gpu--${st} ${selected === i ? "is-selected" : ""}`}
        aria-label={`${describe(mode, i).id}, ${STATE_LABEL[st]}`}
        aria-pressed={selected === i}
        onMouseEnter={() => setSelected(i)}
        onFocus={() => setSelected(i)}
        onClick={() => setSelected(i)}
      >
        {mode === "node" && (
          <>
            <span className="gpu__head">
              <span className="gpu__id">
                <span className="hide-sm">GPU </span>
                {String(i).padStart(2, "0")}
              </span>
              <span className="gpu__led" aria-hidden="true" />
            </span>
            <span className="gpu__mem">180 GB</span>
            <span className="gpu__bar" aria-hidden="true" />
          </>
        )}
      </button>
    );
  };

  return (
    <div className="console-wrap" ref={rootRef}>
      <div className="console" role="group" aria-label="Interactive provisioning preview">
        <div className="console__bar">
          <span className="console__dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="console__title">neo@cluster:~</span>
          <div className="console__tabs" role="tablist" aria-label="Configuration">
            {(["node", "rack"] as Mode[]).map((m) => (
              <button
                key={m}
                role="tab"
                type="button"
                aria-selected={mode === m}
                className={`console__tab ${mode === m ? "is-active" : ""}`}
                onClick={() => (m === mode ? setRun((r) => r + 1) : setMode(m))}
              >
                {m === "node" ? "B200 ×8" : "GB200 NVL72"}
              </button>
            ))}
          </div>
        </div>

        <div className="console__body">
          <pre className="console__log" aria-live="polite">
            <span className="console__ts">{elapsed(0)}</span>
            <span className="console__prompt">$ </span>
            {script.cmd.slice(0, typed)}
            {typed < script.cmd.length && <span className="console__caret" aria-hidden="true" />}
            {script.lines.slice(0, shown).map((l, i) => (
              <span key={l.text} className="console__line">
                {"\n"}
                <span className="console__ts">{elapsed(1100 + i * 420)}</span>
                <span className={`console__tag console__tag--${l.tag}`}>[{l.tag}]</span> {l.text}
              </span>
            ))}
          </pre>

          <div className="console__viz">
            <div className="console__viz-head">
              <span>{mode === "node" ? "1 node · 8 GPUs" : "NVL72 · 18 compute trays · 72 GPUs"}</span>
              <ul className="legend" aria-label="GPU states">
                <li className="legend--queued">Queued</li>
                <li className="legend--booting">Booting</li>
                <li className="legend--online">Online</li>
              </ul>
            </div>

            <div key={mode} className={`gpu-grid gpu-grid--${mode}`} onMouseLeave={() => setSelected(null)}>
              {mode === "node"
                ? cells.map(cell)
                : Array.from({ length: 18 }, (_, tray) => (
                    <div key={tray} className="tray" aria-label={`Compute tray ${tray + 1}`}>
                      {cells.slice(tray * 4, tray * 4 + 4).map(cell)}
                    </div>
                  ))}
            </div>
          </div>

          <div className="console__status" aria-live="polite">
            {detail && selected !== null ? (
              <dl className="inspector">
                <div>
                  <dt>Unit</dt>
                  <dd>{detail.id}</dd>
                </div>
                <div>
                  <dt>Chip</dt>
                  <dd>{detail.chip}</dd>
                </div>
                <div>
                  <dt>Memory</dt>
                  <dd>{detail.mem}</dd>
                </div>
                <div>
                  <dt>State</dt>
                  <dd className={`state state--${stateOf(selected)}`}>{STATE_LABEL[stateOf(selected)]}</dd>
                </div>
              </dl>
            ) : (
              <span className="console__summary">
                <b className={done ? "txt-green" : "txt-amber"}>{done ? "● online" : "◌ provisioning"}</b>
                <span>
                  {online}/{total} GPUs online
                </span>
                <span className="console__progress" aria-hidden="true">
                  <i style={{ width: `${(online / total) * 100}%` }} />
                </span>
              </span>
            )}
            <button type="button" className="console__replay" onClick={() => setRun((r) => r + 1)}>
              ↻ Replay
            </button>
          </div>
        </div>
      </div>
      <p className="console__note">Illustrative provisioning preview. Hover or tap a GPU to inspect it.</p>
    </div>
  );
}
