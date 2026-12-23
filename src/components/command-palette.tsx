"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toggleTheme } from "./theme";

export type PaletteItem = { label: string; hint?: string; group: string; href?: string; action?: "theme" | "email" };

export function openPalette() {
  window.dispatchEvent(new Event("open-palette"));
}

export function PaletteButton({ className = "" }: { className?: string }) {
  return (
    <button type="button" className={`pill hover:text-ink ${className}`} onClick={openPalette} aria-label="Open menu and command palette">
      <span className="font-mono lg:hidden">Menu</span>
      <kbd className="hidden font-mono lg:inline">Ctrl K</kbd>
    </button>
  );
}

export function CommandPalette({ items, email }: { items: PaletteItem[]; email: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const [toast, setToast] = useState("");
  const input = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return items;
    return items.filter((i) => `${i.label} ${i.hint ?? ""} ${i.group}`.toLowerCase().includes(s));
  }, [items, q]);

  const close = useCallback(() => {
    setOpen(false);
    setQ("");
    setSel(0);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-palette", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) requestAnimationFrame(() => input.current?.focus());
  }, [open]);

  const run = (item: PaletteItem) => {
    close();
    if (item.action === "theme") toggleTheme();
    else if (item.action === "email") {
      navigator.clipboard?.writeText(email).then(() => {
        setToast(`Copied ${email}`);
        setTimeout(() => setToast(""), 2000);
      });
    } else if (item.href?.startsWith("http") || item.href?.startsWith("mailto:")) window.open(item.href, "_blank", "noopener");
    else if (item.href) router.push(item.href);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") close();
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      setSel((s) => Math.min(s + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSel((s) => Math.max(s - 1, 0));
    } else if (e.key === "Enter" && results[sel]) run(results[sel]);
  };

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/30 px-4 pt-[14vh] backdrop-blur-sm" onClick={close}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="card w-full max-w-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={onKeyDown}
          >
            <div className="flex items-center gap-3 border-b border-line px-4 py-3 font-mono text-sm">
              <span className="text-accent">&gt;</span>
              <input
                ref={input}
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setSel(0);
                }}
                placeholder="Jump to a page, case study or action..."
                className="w-full bg-transparent outline-none placeholder:text-muted"
                aria-label="Search commands"
                role="combobox"
                aria-expanded="true"
                aria-controls="palette-list"
              />
              <kbd className="pill !px-1.5 !py-0.5 text-[10px]">esc</kbd>
            </div>
            <ul id="palette-list" role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
              {results.length === 0 && <li className="px-3 py-6 text-center font-mono text-sm text-muted">No matches</li>}
              {results.map((item, i) => {
                const header = i === 0 || results[i - 1].group !== item.group ? item.group : null;
                return (
                  <li key={`${item.group}-${item.label}`} role="presentation">
                    {header && <div className="px-3 pb-1 pt-3 font-mono text-[11px] uppercase tracking-wider text-muted">{header}</div>}
                    <button
                      type="button"
                      role="option"
                      aria-selected={i === sel}
                      onMouseEnter={() => setSel(i)}
                      onClick={() => run(item)}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm ${i === sel ? "bg-bg text-ink" : "text-ink/80"}`}
                    >
                      <span>{item.label}</span>
                      {item.hint && <span className="font-mono text-[11px] text-muted">{item.hint}</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
      {toast && (
        <div role="status" className="pill fixed bottom-5 left-1/2 z-50 -translate-x-1/2 !text-ink">
          {toast}
        </div>
      )}
    </>
  );
}
