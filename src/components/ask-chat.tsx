"use client";

import { useEffect, useRef, useState } from "react";

type Msg = { role: "user" | "assistant"; content: string };

const suggestions = [
  "What kind of agent systems has Tarun built?",
  "How does his Text-to-SQL engine stay accurate?",
  "Is he open to full-time roles?",
  "How would he start an engagement with my team?",
];

export function AskChat({ email }: { email: string }) {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "nearest" });
  }, [messages]);

  useEffect(() => () => abortRef.current?.abort(), []);

  async function send(text: string) {
    const q = text.trim();
    if (!q || busy) return;
    setError(null);
    setInput("");
    const history: Msg[] = [...messages, { role: "user", content: q }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setBusy(true);
    const ctrl = new AbortController();
    abortRef.current = ctrl;

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
        signal: ctrl.signal,
      });
      if (!res.ok || !res.body) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "Something went wrong.");
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let answer = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        setMessages([...history, { role: "assistant", content: answer }]);
      }
      if (!answer.trim()) throw new Error("No answer came back. Try rephrasing.");
    } catch (e) {
      if (ctrl.signal.aborted) return;
      setMessages(history.slice(0, -1));
      setInput(q);
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      if (abortRef.current === ctrl) setBusy(false);
    }
  }

  return (
    <div className="console">
      <div className="console-bar">
        <span>
          <span className="status-dot mr-2" aria-hidden />
          ask-tarun · grounded in this site
        </span>
        {messages.length > 0 && (
          <button
            type="button"
            onClick={() => {
              abortRef.current?.abort();
              setBusy(false);
              setMessages([]);
              setError(null);
            }}
            className="hover:text-ink"
          >
            clear
          </button>
        )}
      </div>

      <div className="max-h-[56vh] min-h-[280px] overflow-y-auto px-4 py-5 md:px-6" aria-live="polite">
        {messages.length === 0 ? (
          <div>
            <p className="text-muted">
              Ask about my work, how I build agent systems, or whether I&apos;m a fit for your team. Try one of these:
            </p>
            <div className="mt-5 grid gap-2 sm:grid-cols-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => send(s)}
                  className="rounded-[10px] border border-line px-4 py-3 text-left text-[15px] transition hover:border-accent"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid gap-5">
            {messages.map((m, i) => (
              <div key={i} className={m.role === "user" ? "justify-self-end" : ""}>
                {m.role === "user" ? (
                  <p className="max-w-[560px] rounded-[12px] bg-accent px-4 py-2.5 text-[15px] text-white">{m.content}</p>
                ) : (
                  <div className="max-w-[680px]">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-accent">agent</span>
                    <p className="mt-1 whitespace-pre-wrap leading-relaxed">
                      {m.content || <span className="blink text-muted">thinking</span>}
                    </p>
                  </div>
                )}
              </div>
            ))}
            <div ref={endRef} />
          </div>
        )}
      </div>

      {error && (
        <p role="alert" className="border-t border-line px-4 py-3 text-[15px] text-[var(--hot)] md:px-6">
          {error} You can also email me at{" "}
          <a className="link" href={`mailto:${email}`}>
            {email}
          </a>
          .
        </p>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="flex gap-2 border-t border-line p-3"
      >
        <label htmlFor="ask-input" className="sr-only">
          Your question
        </label>
        <input
          id="ask-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={1200}
          placeholder="Ask a question…"
          autoComplete="off"
          className="min-w-0 flex-1 rounded-[10px] border border-line bg-transparent px-4 py-2.5 text-[15px] outline-none focus:border-accent"
        />
        <button type="submit" disabled={busy || !input.trim()} className="btn btn-primary disabled:opacity-50">
          {busy ? "…" : "Ask"}
        </button>
      </form>
    </div>
  );
}
