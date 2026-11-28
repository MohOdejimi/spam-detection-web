import { useSyncExternalStore } from "react";
import type { HistoryEntry, PredictResponse } from "./types";

const STORAGE_KEY = "spam-detector:history";
const MAX_ENTRIES = 10;
const CHANGE_EVENT = "spam-detector:history-change";
const EMPTY: HistoryEntry[] = [];

let cachedRaw: string | null = null;
let cachedEntries: HistoryEntry[] = EMPTY;

function getRaw(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function read(): HistoryEntry[] {
  const raw = getRaw();
  if (raw === cachedRaw) return cachedEntries;
  cachedRaw = raw;
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    cachedEntries = Array.isArray(parsed) ? (parsed as HistoryEntry[]) : EMPTY;
  } catch {
    cachedEntries = EMPTY;
  }
  return cachedEntries;
}

function write(entries: HistoryEntry[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    return;
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

export function useHistory() {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function addToHistory(result: PredictResponse) {
  const entry: HistoryEntry = { ...result, id: `${Date.now()}-${Math.random().toString(36).slice(2)}`, checkedAt: Date.now() };
  write([entry, ...read()].slice(0, MAX_ENTRIES));
}

export function clearHistory() {
  write([]);
}
