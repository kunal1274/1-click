import { isExecutionAllowed, type OSSafetyRule } from "./safetyGuard";
import { executeSSHCommand } from "./sshExecutor";
import { logFlowStart, logFlowSuccess, logFlowError, logFlowCommand, logFlowWarn, logFlowStepComplete, type FlowPath } from "./flowLogger";
import { useSSHStore } from "../store/sshStore";

function detectFlowPath(): FlowPath {
  const sshMode = useSSHStore.getState().enabled;
  if (sshMode) return "SSH_UBUNTU";
  if (!(window as any).electronAPI) return "BROWSER_SIMULATION";
  if (navigator.platform.toLowerCase().includes("mac")) return "DISABLED_OS";
  return "LOCAL_ELECTRON";
}

export async function executeCommand(
  cmd: string,
  osRule?: OSSafetyRule,
  nodeId?: string,
  stepName?: string
): Promise<void> {
  const flowPath = detectFlowPath();
  const nid = nodeId || "UNKNOWN";
  const step = stepName || "executeCommand";
  const startMs = Date.now();

  logFlowStart(nid, step, flowPath);

  const safety = isExecutionAllowed(osRule);
  if (!safety.allowed) {
    logFlowError(nid, step, flowPath, "Blocked by OS policy", safety.reason);
    throw new Error(safety.reason);
  }

  logFlowCommand(nid, step, flowPath, cmd);

  if (flowPath === "SSH_UBUNTU") {
    try {
      const output = await executeSSHCommand(cmd, nid, step);
      logFlowSuccess(nid, step, flowPath, output);
      logFlowStepComplete(nid, step, flowPath, startMs);
    } catch (err: any) {
      logFlowError(nid, step, flowPath, "SSH execution failed", err.toString());
      logFlowStepComplete(nid, step, flowPath, startMs);
      throw err;
    }
  } else if ((window as any).electronAPI?.exec) {
    try {
      const output = await (window as any).electronAPI.exec(cmd);
      logFlowSuccess(nid, step, flowPath, output);
      logFlowStepComplete(nid, step, flowPath, startMs);
    } catch (err: any) {
      logFlowError(nid, step, flowPath, "Command execution failed", err.toString());
      logFlowStepComplete(nid, step, flowPath, startMs);
      throw err;
    }
  } else {
    logFlowWarn(nid, step, flowPath, "Skipped in browser mode", "No real execution");
    logFlowStepComplete(nid, step, flowPath, startMs);
  }
}
