"use client";

import { clearHistory, useHistory } from "@/lib/history";

export function HistoryList({ onSelect }: { onSelect: (message: string) => void }) {
  const history = useHistory();

  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold">Recent checks</h2>
        {history.length > 0 && (
          <button onClick={clearHistory} className="text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100">
            Clear
          </button>
        )}
      </div>
      {history.length === 0 ? (
        <p className="mt-3 text-sm text-zinc-500">Messages you check will appear here.</p>
      ) : (
        <ul className="mt-3 space-y-1" data-testid="history-list">
          {history.map((h) => (
            <li key={h.id}>
              <button
                onClick={() => onSelect(h.message)}
                title="Load this message"
                className="flex w-full items-center gap-3 rounded-lg px-2 py-1.5 text-left text-sm hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                <span
                  className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase ${
                    h.prediction === "spam"
                      ? "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300"
                      : "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                  }`}
                >
                  {h.prediction}
                </span>
                <span className="truncate text-zinc-700 dark:text-zinc-300">{h.message}</span>
                <span className="ml-auto shrink-0 font-mono text-xs text-zinc-400">{h.confidence.toFixed(1)}%</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
