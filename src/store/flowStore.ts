import { create } from "zustand";
import type { ExecutionStatus } from "../engine/executionStatus";

type FlowState = {
  capabilities: string[];
  completed: string[];
  execution: Record<string, ExecutionStatus>;

  addCapability: (cap: string) => void;
  markCompleted: (id: string) => void;

  setExecution: (id: string, status: ExecutionStatus) => void;
};

export const useFlowStore = create<FlowState>((set) => ({
  capabilities: [],
  completed: [],
  execution: {},

  addCapability: (cap) =>
    set((s) => ({ capabilities: [...s.capabilities, cap] })),

  markCompleted: (id) =>
    set((s) => ({ completed: [...s.completed, id] })),

  setExecution: (id, status) =>
    set((s) => ({
      execution: { ...s.execution, [id]: status },
    })),
}));