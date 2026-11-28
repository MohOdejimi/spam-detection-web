import type { PredictResponse } from "@/lib/types";

export function ResultCard({ result }: { result: PredictResponse }) {
  const isSpam = result.prediction === "spam";
  const confidence = Math.min(Math.max(result.confidence, 0), 100);

  return (
    <section
      aria-live="polite"
      data-testid="result-card"
      className={`rounded-2xl border p-6 ${
        isSpam
          ? "border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950/40"
          : "border-emerald-200 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/40"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">Verdict</p>
          <p className={`mt-1 text-3xl font-semibold ${isSpam ? "text-red-700 dark:text-red-300" : "text-emerald-700 dark:text-emerald-300"}`}>
            {isSpam ? "Spam" : "Not spam"}
          </p>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            {isSpam ? "This message looks like spam. Be careful with links and phone numbers." : "This message looks legitimate (ham)."}
          </p>
        </div>
        <span className="text-4xl" aria-hidden>
          {isSpam ? "⚠️" : "✅"}
        </span>
      </div>

      <div className="mt-6">
        <div className="flex justify-between text-sm">
          <span className="text-zinc-600 dark:text-zinc-400">Confidence</span>
          <span className="font-mono font-medium">{confidence.toFixed(2)}%</span>
        </div>
        <div
          className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/70 dark:bg-zinc-800"
          role="progressbar"
          aria-valuenow={Math.round(confidence)}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className={`h-full rounded-full transition-all duration-500 ${isSpam ? "bg-red-500" : "bg-emerald-500"}`}
            style={{ width: `${confidence}%` }}
          />
        </div>
      </div>
    </section>
  );
}
