import { useSSHStore } from "../store/sshStore";
import { logFlowStart, logFlowSuccess, logFlowError, logFlowCommand, logFlowWarn, type FlowPath } from "./flowLogger";

export async function executeSSHCommand(
  cmd: string,
  nodeId?: string,
  stepName?: string
): Promise<string> {
  const flowPath: FlowPath = "SSH_UBUNTU";
  const nid = nodeId || "UNKNOWN";
  const step = stepName || "sshCommand";

  logFlowStart(nid, step, flowPath);

  const config = useSSHStore.getState().config;
  if (!config.host || !config.user || !config.port) {
    const err = "SSH configuration incomplete";
    logFlowError(nid, step, flowPath, err);
    throw new Error(err);
  }

  logFlowCommand(nid, step, flowPath, cmd);

  // In Electron, we'll use node-ssh; for now, simulate
  if ((window as any).electronAPI?.sshExec) {
    try {
      const output = await (window as any).electronAPI.sshExec({
        host: config.host,
        port: config.port,
        user: config.user,
        key: config.privateKey,
        cmd,
      });
      logFlowSuccess(nid, step, flowPath, output);
      return output;
    } catch (err: any) {
      logFlowError(nid, step, flowPath, "SSH command failed", err.toString());
      throw err;
    }
  } else {
    logFlowWarn(nid, step, flowPath, "SSH mode simulated", "No Electron SSH bridge");
    return `[SIMULATED] Would run on ${config.user}@${config.host}:${config.port}: ${cmd}`;
  }
}
