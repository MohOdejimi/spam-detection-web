"use client";

import { useEffect, useState } from "react";
import { getModelInfo } from "@/lib/client";
import type { ClassMetrics, ModelInfo } from "@/lib/types";

const pct = (n: number) => `${(n * 100).toFixed(1)}%`;

export function ModelInfoPanel() {
  const [info, setInfo] = useState<ModelInfo | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getModelInfo()
      .then(setInfo)
      .catch((e: Error) => setError(e.message));
  }, []);

  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
      <h2 className="text-sm font-semibold">Model</h2>
      {error && <p className="mt-3 text-sm text-red-600 dark:text-red-400">Couldn&apos;t load model info: {error}</p>}
      {!info && !error && <p className="mt-3 text-sm text-zinc-500">Loading…</p>}
      {info && <ModelDetails info={info} />}
    </section>
  );
}

function ModelDetails({ info }: { info: ModelInfo }) {
  const classes = (["ham", "spam"] as const).flatMap((label) => {
    const m = info.classification_report[label];
    return typeof m === "object" ? [[label, m] as [string, ClassMetrics]] : [];
  });

  const stats = [
    ["Algorithm", info.algorithm],
    ["Vectorizer", info.vectorizer],
    ["Accuracy", pct(info.accuracy)],
    ["Vocabulary", info.vocabulary_size.toLocaleString()],
    ["Train / test", `${info.train_samples.toLocaleString()} / ${info.test_samples.toLocaleString()}`],
  ];

  return (
    <>
      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
        {stats.map(([k, v]) => (
          <div key={k}>
            <dt className="text-zinc-500 dark:text-zinc-400">{k}</dt>
            <dd className="font-medium">{v}</dd>
          </div>
        ))}
      </dl>
      {classes.length > 0 && (
        <table className="mt-5 w-full text-sm">
          <thead>
            <tr className="text-left text-zinc-500 dark:text-zinc-400">
              <th className="pb-2 font-normal">Class</th>
              <th className="pb-2 text-right font-normal">Precision</th>
              <th className="pb-2 text-right font-normal">Recall</th>
              <th className="pb-2 text-right font-normal">F1</th>
            </tr>
          </thead>
          <tbody className="font-mono">
            {classes.map(([label, m]) => (
              <tr key={label} className="border-t border-zinc-100 dark:border-zinc-800">
                <td className="py-1.5 font-sans capitalize">{label}</td>
                <td className="py-1.5 text-right">{pct(m.precision)}</td>
                <td className="py-1.5 text-right">{pct(m.recall)}</td>
                <td className="py-1.5 text-right">{pct(m["f1-score"])}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
