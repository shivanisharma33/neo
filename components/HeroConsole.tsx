"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Mode = "node" | "rack";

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

const GPU_COUNT: Record<Mode, number> = { node: 8, rack: 72 };

function describe(mode: Mode, i: number) {
  if (mode === "node") return { id: `GPU ${String(i).padStart(2, "0")}`, chip: "NVIDIA B200", mem: "180 GB SXM", link: "NVLink · IB 400G" };
  const tray = Math.floor(i / 4) + 1;
  return { id: `Tray ${String(tray).padStart(2, "0")} · GPU ${(i % 4) + 1}`, chip: "NVIDIA GB200", mem: "192 GB HBM3e", link: "NVLink-C2C 900 GB/s" };
}

export function HeroConsole() {
  const [mode, setMode] = useState<Mode>("node");
  const [run, setRun] = useState(0);
  const [typed, setTyped] = useState(0);
  const [shown, setShown] = useState(0);
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  const script = SCRIPTS[mode];
  const total = GPU_COUNT[mode];

  // Sequenced boot animation: type the command, print log lines, light up GPUs.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setSelected(null);
    if (reduce) {
      setTyped(script.cmd.length);
      setShown(script.lines.length);
      setActive(total);
      return;
    }
    setTyped(0);
    setShown(0);
    setActive(0);
    const timers: number[] = [];
    let t = 350;
    for (let c = 1; c <= script.cmd.length; c++) {
      timers.push(window.setTimeout(() => setTyped(c), t));
      t += 26;
    }
    t += 260;
    script.lines.forEach((_, i) => {
      timers.push(window.setTimeout(() => setShown(i + 1), t));
      t += 420;
    });
    const step = mode === "node" ? 110 : 18;
    for (let g = 1; g <= total; g++) {
      timers.push(window.setTimeout(() => setActive(g), t - 1200 + g * step));
    }
    return () => timers.forEach(clearTimeout);
  }, [mode, run, script, total]);

  // Subtle pointer tilt (desktop pointers only, respects reduced motion).
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const fine = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!fine.matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--rx", `${(-y * 4).toFixed(2)}deg`);
        el.style.setProperty("--ry", `${(x * 5).toFixed(2)}deg`);
      });
    };
    const onLeave = () => {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  const cells = useMemo(() => Array.from({ length: total }, (_, i) => i), [total]);
  const done = active >= total;
  const detail = selected !== null ? describe(mode, selected) : null;

  return (
    <div className="console-wrap" ref={frameRef}>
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
                onClick={() => {
                  if (m === mode) setRun((r) => r + 1);
                  else setMode(m);
                }}
              >
                {m === "node" ? "B200 ×8" : "GB200 NVL72"}
              </button>
            ))}
          </div>
        </div>

        <div className="console__body">
          <pre className="console__log" aria-live="polite">
            <span className="console__prompt">$ </span>
            {script.cmd.slice(0, typed)}
            {typed < script.cmd.length && <span className="console__caret" aria-hidden="true" />}
            {script.lines.slice(0, shown).map((l) => (
              <span key={l.text} className="console__line">
                {"\n"}
                <span className={`console__tag console__tag--${l.tag}`}>[{l.tag}]</span> {l.text}
              </span>
            ))}
          </pre>

          <div className={`gpu-grid gpu-grid--${mode}`} onMouseLeave={() => setSelected(null)}>
            {cells.map((i) => (
              <button
                key={`${mode}-${i}`}
                type="button"
                className={`gpu ${i < active ? "is-on" : ""} ${selected === i ? "is-selected" : ""}`}
                style={{ ["--d" as string]: `${(i % 9) * 0.35}s` }}
                aria-label={`${describe(mode, i).id}, ${i < active ? "online" : "provisioning"}`}
                onMouseEnter={() => setSelected(i)}
                onFocus={() => setSelected(i)}
                onClick={() => setSelected(i)}
              >
                {mode === "node" && (
                  <>
                    <span className="gpu__id">{String(i).padStart(2, "0")}</span>
                    <span className="gpu__bar" />
                  </>
                )}
              </button>
            ))}
          </div>

          <div className="console__status">
            {detail ? (
              <span>
                <b>{detail.id}</b> · {detail.chip} · {detail.mem} · {detail.link}
              </span>
            ) : (
              <span>
                <b className={done ? "txt-green" : ""}>{done ? "● online" : "○ provisioning"}</b> · {active}/{total} GPUs ·{" "}
                {mode === "node" ? "1 node" : "18 compute trays"}
              </span>
            )}
            <button type="button" className="console__replay" onClick={() => setRun((r) => r + 1)}>
              Replay
            </button>
          </div>
        </div>
      </div>
      <p className="console__note">Illustrative provisioning flow. Hover or tap a GPU to inspect it.</p>
    </div>
  );
}
