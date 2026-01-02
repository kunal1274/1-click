import { useLogStore, type LogEntry } from "../store/logStore";
import { estimateETA, recordStepDuration } from "./etaEstimator";

export type FlowPath = "LOCAL_ELECTRON" | "SSH_UBUNTU" | "BROWSER_SIMULATION" | "DISABLED_OS";

type FlowStep = Omit<LogEntry, "timestamp">;

function add(entry: FlowStep) {
  useLogStore.getState().addLog(entry);
}

export function logFlowStart(nodeId: string, stepName: string, flowPath: FlowPath, eta?: string) {
  const stepKey = `${nodeId}-${stepName}`;
  const etaStr = eta || estimateETA(stepKey);
  add({ nodeId, stepName, flowPath, level: "info", message: "▶ START", eta: etaStr });
}

export function logFlowSuccess(nodeId: string, stepName: string, flowPath: FlowPath, details?: string) {
  add({ nodeId, stepName, flowPath, level: "info", message: "✅ SUCCESS", details });
}

export function logFlowWarn(nodeId: string, stepName: string, flowPath: FlowPath, message: string, details?: string) {
  add({ nodeId, stepName, flowPath, level: "warn", message: `⚠ ${message}`, details });
}

export function logFlowError(nodeId: string, stepName: string, flowPath: FlowPath, message: string, details?: string) {
  add({ nodeId, stepName, flowPath, level: "error", message: `❌ ${message}`, details });
}

export function logFlowCommand(nodeId: string, stepName: string, flowPath: FlowPath, cmd: string) {
  add({ nodeId, stepName, flowPath, level: "info", message: "→ CMD", details: cmd });
}

export function logFlowStepComplete(nodeId: string, stepName: string, flowPath: FlowPath, startMs: number) {
  const duration = Date.now() - startMs;
  const stepKey = `${nodeId}-${stepName}`;
  recordStepDuration(stepKey, duration);
  add({ nodeId, stepName, flowPath, level: "info", message: `⏱ STEP DONE`, details: `Duration: ${duration}ms` });
}
