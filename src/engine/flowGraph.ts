export type FlowNodeMeta = {
  id: string;
  status: "IDLE" | "RUNNING" | "SUCCESS" | "FAILED";
  startedAt?: number;
  finishedAt?: number;
  duration?: number;
};

export function buildFlowTimeline(nodes: FlowNodeMeta[]): FlowNodeMeta[] {
  return nodes.sort((a, b) => (a.startedAt || 0) - (b.startedAt || 0));
}

export function calculateDuration(meta: FlowNodeMeta): number {
  if (meta.startedAt && meta.finishedAt) {
    return meta.finishedAt - meta.startedAt;
  }
  return 0;
}

export function getFlowStats(nodes: FlowNodeMeta[]) {
  const total = nodes.length;
  const success = nodes.filter((n) => n.status === "SUCCESS").length;
  const failed = nodes.filter((n) => n.status === "FAILED").length;
  const running = nodes.filter((n) => n.status === "RUNNING").length;
  const idle = nodes.filter((n) => n.status === "IDLE").length;
  return { total, success, failed, running, idle };
}
