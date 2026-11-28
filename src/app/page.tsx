import { HealthBadge } from "@/components/HealthBadge";
import { SpamChecker } from "@/components/SpamChecker";

export default function Home() {
  return (
    <div className="flex-1 bg-zinc-50 dark:bg-black">
      <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-lg text-white" aria-hidden>
              ✉
            </span>
            <div>
              <h1 className="text-base font-semibold leading-tight">Spam Detector</h1>
              <p className="text-xs text-zinc-500">Naive Bayes SMS classifier</p>
            </div>
          </div>
          <HealthBadge />
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-8">
          <h2 className="text-2xl font-semibold tracking-tight">Is this message spam?</h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Paste a message and the model will classify it as spam or ham, with its confidence.
          </p>
        </div>
        <SpamChecker />
      </main>
    </div>
  );
}
