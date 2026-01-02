import type { Node, Edge } from "reactflow";
import { estimateET } from "../../engine/etHistory";

export function buildFlowNodes(nodeMeta: Record<string, any>): Node[] {
  return Object.entries(nodeMeta).map(([id, meta], i) => {
    const et = estimateET(id);
    const status = meta.status || "IDLE";
    const bg =
      status === "SUCCESS"
        ? "#d4edda"
        : status === "FAILED"
        ? "#f8d7da"
        : status === "RUNNING"
        ? "#fff3cd"
        : "#e2e3e5";

    return {
      id,
      data: { label: `${id} (${status}${et ? ` ~${et}s` : ""})` },
      position: { x: 120 + i * 180, y: 120 },
      style: {
        background: bg,
        border: "1px solid #d1d5db",
        padding: 6,
        fontSize: 12,
      },
    } satisfies Node;
  });
}

export function buildFlowEdges(): Edge[] {
  // Edges can be added later when dependency graph is defined
  return [];
}
