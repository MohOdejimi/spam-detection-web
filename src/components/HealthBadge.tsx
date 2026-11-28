"use client";

import { useEffect, useState } from "react";
import { getHealth } from "@/lib/client";

type State = { kind: "checking" } | { kind: "healthy"; algorithm: string | null } | { kind: "down"; reason: string };

const POLL_MS = 30_000;

export function HealthBadge() {
  const [state, setState] = useState<State>({ kind: "checking" });

  useEffect(() => {
    let active = true;
    const check = () =>
      getHealth()
        .then((h) => active && setState({ kind: "healthy", algorithm: h.model_algorithm }))
        .catch((e: Error) => active && setState({ kind: "down", reason: e.message }));
    check();
    const id = setInterval(check, POLL_MS);
    return () => {
      active = false;
      clearInterval(id);
    };
  }, []);

  const styles = {
    checking: "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300",
    healthy: "bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950 dark:text-emerald-300",
    down: "bg-red-50 text-red-700 ring-red-600/20 dark:bg-red-950 dark:text-red-300",
  }[state.kind];
  const dot = { checking: "bg-zinc-400 animate-pulse", healthy: "bg-emerald-500", down: "bg-red-500" }[state.kind];
  const label =
    state.kind === "checking" ? "Checking API…" : state.kind === "healthy" ? "API online" : "API offline";

  return (
    <span
      title={state.kind === "down" ? state.reason : state.kind === "healthy" ? `Model: ${state.algorithm}` : undefined}
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ring-zinc-500/10 ${styles}`}
      data-testid="health-badge"
    >
      <span className={`h-2 w-2 rounded-full ${dot}`} />
      {label}
    </span>
  );
}
