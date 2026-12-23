"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Diagram } from "@/content/site";

export function ArchitectureDiagram({ diagram, label }: { diagram: Diagram; label: string }) {
  const graph = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [selected, setSelected] = useState(diagram.run[0]);
  const [step, setStep] = useState(-1);
  const [running, setRunning] = useState(false);
  const runToken = useRef(0);

  useEffect(() => {
    const el = graph.current!;
    const token = runToken;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => {
      ro.disconnect();
      token.current++;
    };
  }, []);

  const play = useCallback(async () => {
    const my = ++runToken.current;
    setRunning(true);
    for (let i = 0; i < diagram.run.length; i++) {
      if (my !== runToken.current) return;
      setStep(i);
      setSelected(diagram.run[i]);
      await new Promise((r) => setTimeout(r, 1100));
    }
    if (my === runToken.current) setRunning(false);
  }, [diagram.run]);

  const visited = new Set(step >= 0 ? diagram.run.slice(0, step) : []);
  const activeId = step >= 0 ? diagram.run[step] : null;
  const byId = Object.fromEntries(diagram.nodes.map((n) => [n.id, n]));
  const current = byId[selected];

  return (
    <figure className="console" aria-label={label}>
      <div className="console-bar">
        <span className="truncate text-ink">&gt; {diagram.query}</span>
        <button
          type="button"
          onClick={play}
          disabled={running}
          className="pill shrink-0 !text-ink transition hover:border-accent disabled:opacity-60"
        >
          {running ? "running…" : step >= 0 ? "Replay run" : "Run request"}
        </button>
      </div>
      <div className="overflow-x-auto">
      <div ref={graph} className="graph h-[300px] min-w-[640px] md:h-[360px]">
        <svg viewBox={`0 0 ${size.w || 1} ${size.h || 1}`} aria-hidden>
          {size.w > 0 &&
            diagram.edges.map(([a, b]) => {
              const A = byId[a];
              const B = byId[b];
              const x1 = (A.x * size.w) / 100, y1 = (A.y * size.h) / 100, x2 = (B.x * size.w) / 100, y2 = (B.y * size.h) / 100;
              const m = (x1 + x2) / 2;
              const done = visited.has(a) && (visited.has(b) || b === activeId);
              const hot = b === activeId && visited.has(a);
              return (
                <path
                  key={`${a}-${b}`}
                  d={`M${x1} ${y1} C${m} ${y1}, ${m} ${y2}, ${x2} ${y2}`}
                  className={`edge ${hot ? "hot" : done ? "done" : ""}`}
                />
              );
            })}
        </svg>
        {diagram.nodes.map((n) => (
          <button
            key={n.id}
            type="button"
            onClick={() => {
              runToken.current++;
              setRunning(false);
              setSelected(n.id);
            }}
            aria-pressed={selected === n.id}
            className={`node ${n.kind === "gate" ? "gate" : ""} ${activeId === n.id || (step < 0 && selected === n.id) ? "active" : ""} ${visited.has(n.id) ? "done" : ""} ${step >= 0 && selected === n.id && activeId !== n.id ? "!border-accent" : ""}`}
            style={{ left: `${n.x}%`, top: `${n.y}%` }}
          >
            {n.label}
            <small>{n.sub}</small>
          </button>
        ))}
      </div>
      </div>
      <figcaption className="grid gap-1 border-t border-line px-4 py-3.5 md:min-h-[88px]" aria-live="polite">
        <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
          {current.label} · {current.sub}
        </span>
        <span className="text-[15px] leading-relaxed text-muted">{current.detail}</span>
      </figcaption>
    </figure>
  );
}
