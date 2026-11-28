"use client";

import { useRef, useState, type KeyboardEvent, type SubmitEvent } from "react";
import { predict } from "@/lib/client";
import { addToHistory } from "@/lib/history";
import type { PredictResponse } from "@/lib/types";
import { HistoryList } from "./HistoryList";
import { ModelInfoPanel } from "./ModelInfoPanel";
import { ResultCard } from "./ResultCard";

const MAX_LENGTH = 5000;

const SAMPLES = [
  {
    label: "Prize scam",
    text: "Congratulations! You have won a free prize. Click here to claim it.",
  },
  {
    label: "Competition",
    text: "Free entry in 2 a wkly comp to win FA Cup final tkts 21st May 2005. Text FA to 87121 to receive entry question(std txt rate)T&C's apply 08452810075over18's",
  },
  {
    label: "Friendly chat",
    text: "Hey, are we still on for dinner tonight? I can pick you up around 7.",
  },
  {
    label: "Work update",
    text: "I've sent you the report. Let me know if you have any questions before the meeting tomorrow.",
  },
];

export function SpamChecker() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<PredictResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const trimmed = text.trim();
  const canSubmit = trimmed.length > 0 && !loading;

  async function check() {
    if (!canSubmit) return;
    setLoading(true);
    setError(null);
    try {
      const data = await predict(trimmed);
      setResult(data);
      addToHistory(data);
    } catch (e) {
      setResult(null);
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    void check();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      void check();
    }
  }

  function loadMessage(message: string) {
    setText(message);
    setResult(null);
    setError(null);
    textareaRef.current?.focus();
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div className="space-y-6">
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
        >
          <label htmlFor="message" className="text-sm font-semibold">
            Message
          </label>
          <textarea
            ref={textareaRef}
            id="message"
            name="message"
            rows={6}
            maxLength={MAX_LENGTH}
            placeholder="Paste an SMS or short message here…"
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setResult(null);
              setError(null);
            }}
            onKeyDown={handleKeyDown}
            className="mt-2 block w-full resize-y rounded-xl border border-zinc-300 bg-zinc-50 p-3 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/15 dark:border-zinc-700 dark:bg-zinc-950 dark:focus:bg-zinc-950"
          />
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="text-xs text-zinc-500">Try:</span>
            {SAMPLES.map((s) => (
              <button
                key={s.label}
                type="button"
                onClick={() => loadMessage(s.text)}
                className="rounded-full border border-zinc-200 px-2.5 py-0.5 text-xs text-zinc-600 hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                {s.label}
              </button>
            ))}
          </div>
          <div className="mt-5 flex items-center justify-between gap-4">
            <span className="text-xs text-zinc-500">
              {text.length.toLocaleString()} / {MAX_LENGTH.toLocaleString()} ·{" "}
              <kbd className="font-sans">Ctrl</kbd>+<kbd className="font-sans">Enter</kbd> to check
            </span>
            <div className="flex gap-2">
              {text && (
                <button
                  type="button"
                  onClick={() => loadMessage("")}
                  className="rounded-lg px-4 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                  Clear
                </button>
              )}
              <button
                type="submit"
                disabled={!canSubmit}
                className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading && <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" />}
                {loading ? "Checking…" : "Check message"}
              </button>
            </div>
          </div>
        </form>

        {error && (
          <div
            role="alert"
            className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"
          >
            {error}
          </div>
        )}
        {result && <ResultCard result={result} />}
      </div>

      <aside className="space-y-6">
        <ModelInfoPanel />
        <HistoryList onSelect={loadMessage} />
      </aside>
    </div>
  );
}
