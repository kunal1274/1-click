// Simple ETA estimator based on historical averages per command pattern
const history: Record<string, number[]> = {};

export function recordStepDuration(stepKey: string, ms: number) {
  if (!history[stepKey]) history[stepKey] = [];
  history[stepKey].push(ms);
  // Keep only last 5 measurements
  if (history[stepKey].length > 5) history[stepKey].shift();
}

export function estimateETA(stepKey: string): string {
  const arr = history[stepKey];
  if (!arr || arr.length === 0) return "";
  const avg = arr.reduce((a, b) => a + b, 0) / arr.length;
  if (avg < 1000) return "< 1s";
  if (avg < 60000) return `~ ${Math.round(avg / 1000)}s`;
  return `~ ${Math.round(avg / 60000)}m`;
}
