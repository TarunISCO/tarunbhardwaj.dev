"use client";

import { useEffect, useRef } from "react";

type NodeDef = { x: number; y: number; l: string; s: string; gate?: boolean };
const N: Record<string, NodeDef> = {
  planner: { x: 12, y: 50, l: "Planner", s: "decompose" },
  data: { x: 38, y: 17, l: "Data agent", s: "text-to-sql" },
  research: { x: 38, y: 50, l: "Research", s: "rag" },
  analyst: { x: 38, y: 83, l: "Analyst", s: "decide" },
  verifier: { x: 63, y: 50, l: "Verifier", s: "evals" },
  gate: { x: 87, y: 50, l: "Human gate", s: "approve", gate: true },
};
const E: [string, string][] = [
  ["planner", "data"], ["planner", "research"], ["planner", "analyst"],
  ["data", "verifier"], ["research", "verifier"], ["analyst", "verifier"], ["verifier", "gate"],
];

const demoQs = [
  "why did Q3 revenue dip in APAC?",
  "which install-base accounts are due for upgrade?",
  "summarise open escalations for top 20 accounts",
];
const demo: [string, string[], string][] = [
  ["planner", [], "planner → split into 3 sub-tasks"],
  ["data", ["planner-data"], "data → SELECT region, SUM(rev)… <span class='ok'>validated</span>"],
  ["research", ["planner-research"], "research → 4 docs retrieved, 3 cited"],
  ["analyst", ["planner-analyst"], "analyst → 2 hypotheses ranked"],
  ["verifier", ["data-verifier", "research-verifier", "analyst-verifier"], "verifier → evidence consistent, conf 0.84"],
  ["gate", ["verifier-gate"], "<span class='hot'>gate → report ready for approval</span>"],
];

type Stage = { active: string[]; done: string[]; hot: string[]; log: string; t: number; tok: number; ev?: string };
const story: (Stage | null)[] = [
  null,
  { active: ["planner"], done: [], hot: ["planner-data", "planner-research", "planner-analyst"], log: "<b>planner</b> → 5 sub-tasks: role, data, knowledge, decisions, trust", t: 0.6, tok: 820 },
  { active: ["data"], done: ["planner"], hot: ["planner-data"], log: "<b>data</b> → SELECT impact FROM clue → <span class='hot'>€10.2B</span>", t: 1.4, tok: 2140 },
  { active: ["research"], done: ["planner", "data"], hot: ["planner-research"], log: "<b>research</b> → 5 platforms retrieved, all cited", t: 2.1, tok: 3460 },
  { active: ["analyst"], done: ["planner", "data", "research"], hot: ["planner-analyst"], log: "<b>analyst</b> → 3 decision systems ranked", t: 2.9, tok: 4510 },
  { active: ["verifier"], done: ["planner", "data", "research", "analyst"], hot: ["data-verifier", "research-verifier", "analyst-verifier"], log: "<b>verifier</b> → 2 testimonials, 9 awards: <span class='ok'>consistent</span>", t: 3.5, tok: 5320, ev: "0.94" },
  { active: ["gate"], done: ["planner", "data", "research", "analyst", "verifier"], hot: ["verifier-gate"], log: "<span class='hot'>gate → awaiting your approval</span>", t: 3.8, tok: 5480, ev: "0.94" },
];

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

// Hero autoplays a demo run; once the visitor scrolls into the story, chapters drive the graph.
export function AgentConsole() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    const q = (s: string) => el.querySelector<HTMLElement>(s)!;
    const graph = q("[data-graph]");
    const svg = q("svg");
    const log = q("[data-log]");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const draw = () => {
      const w = graph.clientWidth;
      const h = graph.clientHeight;
      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
      svg.innerHTML = "";
      for (const [a, b] of E) {
        const A = N[a];
        const B = N[b];
        const x1 = (A.x * w) / 100, y1 = (A.y * h) / 100, x2 = (B.x * w) / 100, y2 = (B.y * h) / 100, m = (x1 + x2) / 2;
        const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
        p.setAttribute("d", `M${x1} ${y1} C${m} ${y1}, ${m} ${y2}, ${x2} ${y2}`);
        p.setAttribute("class", "edge");
        p.dataset.edge = `${a}-${b}`;
        svg.appendChild(p);
      }
      if (lastPaint) paint(lastPaint);
    };

    let lastPaint: { active?: string[]; done?: string[]; hot?: string[] } | null = null;
    const paint = (s: { active?: string[]; done?: string[]; hot?: string[] }) => {
      lastPaint = s;
      const { active = [], done = [], hot = [] } = s;
      el.querySelectorAll<HTMLElement>("[data-node]").forEach((n) => {
        n.classList.toggle("active", active.includes(n.dataset.node!));
        n.classList.toggle("done", done.includes(n.dataset.node!));
      });
      el.querySelectorAll<SVGPathElement>("[data-edge]").forEach((e) => {
        const [a, b] = e.dataset.edge!.split("-");
        e.classList.toggle("done", done.includes(a) && done.includes(b));
        e.classList.toggle("hot", hot.includes(e.dataset.edge!));
      });
    };
    const metrics = (t: number, tok: number, ev?: string) => {
      q("[data-m=t]").textContent = `${t.toFixed(1)}s`;
      q("[data-m=tok]").textContent = tok.toLocaleString("en-US");
      q("[data-m=cost]").textContent = `$${(tok * 0.0000025).toFixed(3)}`;
      q("[data-m=ev]").textContent = ev ?? "—";
    };
    const addLog = (html: string) => {
      const d = document.createElement("div");
      d.innerHTML = html;
      log.appendChild(d);
      while (log.children.length > 6) log.firstChild?.remove();
    };
    const setQuery = (text: string, mode: string) => {
      q("[data-q]").textContent = `> ${text}`;
      q("[data-mode]").textContent = mode;
    };

    let runId = 0;
    let qi = 0;
    const autoplay = async () => {
      const my = ++runId;
      if (reduce) {
        setQuery(demoQs[0], "demo run");
        log.innerHTML = "";
        demo.forEach(([, , msg], i) => addLog(`<b>${(0.6 + i * 0.6).toFixed(1)}s</b> ${msg}`));
        paint({ active: ["gate"], done: ["planner", "data", "research", "analyst", "verifier"] });
        metrics(3.6, 4200, "0.91");
        return;
      }
      while (my === runId) {
        setQuery(demoQs[qi++ % demoQs.length], "live demo");
        log.innerHTML = "";
        paint({});
        metrics(0, 0);
        let t = 0, tok = 0;
        const done: string[] = [];
        for (const [n, hot, msg] of demo) {
          if (my !== runId) return;
          paint({ active: [n], done: [...done], hot });
          await sleep(850);
          if (my !== runId) return;
          t += 0.4 + Math.random() * 0.5;
          tok += 300 + Math.floor(Math.random() * 900);
          addLog(`<b>${t.toFixed(1)}s</b> ${msg}`);
          metrics(t, tok);
          if (n !== "gate") done.push(n);
        }
        metrics(t, tok, (0.86 + Math.random() * 0.1).toFixed(2));
        await sleep(2600);
      }
    };

    let current = -1;
    const setStage = (i: number) => {
      if (i === current) return;
      current = i;
      if (i === 0) {
        autoplay();
        return;
      }
      runId++;
      setQuery("who is Tarun, and why should I care?", "profiling tarun");
      const s = story[i]!;
      paint(s);
      log.innerHTML = "";
      story.slice(1, i + 1).forEach((st) => addLog(`<b>${st!.t.toFixed(1)}s</b> ${st!.log}`));
      metrics(s.t, s.tok, s.ev);
    };

    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(graph);

    const chapters = document.querySelectorAll<HTMLElement>("[data-stage]");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          chapters.forEach((c) => c.classList.remove("active"));
          e.target.classList.add("active");
          setStage(Number((e.target as HTMLElement).dataset.stage));
        }),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    chapters.forEach((c) => io.observe(c));
    setStage(0);

    return () => {
      runId++;
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <div ref={root} className="console" role="img" aria-label="Animated visualisation of an agent team: planner, data agent, research, analyst, verifier and human approval gate">
      <div className="console-bar">
        <span data-q className="truncate text-ink">&gt; why did Q3 revenue dip in APAC?</span>
        <span className="inline-flex shrink-0 items-center gap-1.5">
          <i className="blink" />
          <span data-mode>live demo</span>
        </span>
      </div>
      <div data-graph className="graph h-[220px] md:h-[320px]">
        <svg aria-hidden />
        {Object.entries(N).map(([k, n]) => (
          <div key={k} data-node={k} className={`node ${n.gate ? "gate" : ""}`} style={{ left: `${n.x}%`, top: `${n.y}%` }}>
            {n.l}
            <small>{n.s}</small>
          </div>
        ))}
      </div>
      <div data-log className="console-log hidden md:block" aria-live="off" />
      <div className="console-metrics">
        <div><strong data-m="t">0.0s</strong>latency</div>
        <div><strong data-m="tok">0</strong>tokens</div>
        <div><strong data-m="cost">$0.000</strong>cost</div>
        <div><strong data-m="ev">—</strong>eval score</div>
      </div>
    </div>
  );
}
