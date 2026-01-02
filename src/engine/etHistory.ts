type ETRecord = {
  nodeId: string;
  durationMs: number;
};

const KEY = "eta-history";

export function recordET(nodeId: string, durationMs: number) {
  try {
    const history: ETRecord[] = JSON.parse(localStorage.getItem(KEY) || "[]");
    history.push({ nodeId, durationMs });
    // Keep only last 10 records per node
    const filtered = history.filter((h) => h.nodeId !== nodeId).slice(-90);
    filtered.push(...history.slice(-10).filter((h) => h.nodeId === nodeId));
    localStorage.setItem(KEY, JSON.stringify(filtered));
  } catch (e) {
    console.warn("Failed to record ET", e);
  }
}

export function estimateET(nodeId: string): number | null {
  try {
    const history: ETRecord[] = JSON.parse(localStorage.getItem(KEY) || "[]");
    const samples = history.filter((h) => h.nodeId === nodeId);
    if (samples.length === 0) return null;
    const avg = samples.reduce((s, h) => s + h.durationMs, 0) / samples.length;
    return Math.round(avg / 1000); // seconds
  } catch (e) {
    console.warn("Failed to estimate ET", e);
    return null;
  }
}
