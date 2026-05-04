import type { ParseHistory, ParseStatus } from "@/types/parse";
import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "parse_agent_history";
const MAX_HISTORY = 10;

function loadHistory(): ParseHistory[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ParseHistory[]) : [];
  } catch {
    return [];
  }
}

function saveHistory(items: ParseHistory[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore quota errors
  }
}

export function useParseHistory() {
  const [history, setHistory] = useState<ParseHistory[]>(loadHistory);

  useEffect(() => {
    saveHistory(history);
  }, [history]);

  const addEntry = useCallback(
    (entry: Omit<ParseHistory, "id" | "timestamp">) => {
      const newEntry: ParseHistory = {
        ...entry,
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        timestamp: Date.now(),
      };
      setHistory((prev) => [newEntry, ...prev].slice(0, MAX_HISTORY));
    },
    [],
  );

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  const removeEntry = useCallback((id: string) => {
    setHistory((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const getStatusCount = useCallback(
    (status: ParseStatus) => history.filter((e) => e.status === status).length,
    [history],
  );

  return { history, addEntry, clearHistory, removeEntry, getStatusCount };
}
