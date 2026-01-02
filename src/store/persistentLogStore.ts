import { create } from "zustand";
import { saveToDisk, loadFromDisk } from "../engine/persistence";

export type LogLevel = "info" | "warn" | "error";

export interface LogEntry {
  timestamp: string;
  level: LogLevel;
  nodeId?: string;
  stepName?: string;
  flowPath?: string;
  message: string;
  details?: string;
  eta?: string;
}

const STORAGE_KEY = "unified-deployment-logs";

type PersistentLogState = {
  logs: LogEntry[];
  addLog: (log: Omit<LogEntry, "timestamp">) => void;
  clear: () => void;
};

export const usePersistentLogStore = create<PersistentLogState>((set) => ({
  logs: loadFromDisk<LogEntry[]>(STORAGE_KEY, []),

  addLog: (log) =>
    set((s) => {
      const timestamp = new Date().toISOString().replace("T", " ").slice(0, 19);
      const updated = [...s.logs, { ...log, timestamp }];
      saveToDisk(STORAGE_KEY, updated);
      return { logs: updated };
    }),

  clear: () => {
    saveToDisk(STORAGE_KEY, []);
    set({ logs: [] });
  },
}));
