import { create } from "zustand";
import { recordET } from "../engine/etHistory";

type FlowNodeMeta = {
  id: string;
  status: "IDLE" | "RUNNING" | "SUCCESS" | "FAILED";
  startedAt?: number;
  finishedAt?: number;
  duration?: number;
};

type FlowMeta = {
  nodeMeta: Record<string, FlowNodeMeta>;
  markStart: (id: string) => void;
  markEnd: (id: string, status: "SUCCESS" | "FAILED") => void;
  reset: () => void;
};

export const useFlowMetaStore = create<FlowMeta>((set) => ({
  nodeMeta: {},

  markStart: (id) =>
    set((s) => ({
      nodeMeta: {
        ...s.nodeMeta,
        [id]: { id, status: "RUNNING", startedAt: Date.now() },
      },
    })),

  markEnd: (id, status) =>
    set((s) => {
      const existing = s.nodeMeta[id] || { id, status: "IDLE" };
      const finishedAt = Date.now();
      const startedAt = existing.startedAt || finishedAt;
      const duration = finishedAt - startedAt;

      // Record ETA for future predictions
      if (startedAt) {
        recordET(id, duration);
      }

      return {
        nodeMeta: {
          ...s.nodeMeta,
          [id]: {
            ...existing,
            status,
            startedAt,
            finishedAt,
            duration,
          },
        },
      };
    }),

  reset: () => set({ nodeMeta: {} }),
}));

export type { FlowNodeMeta };
