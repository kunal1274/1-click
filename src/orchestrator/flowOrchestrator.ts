import { useFlowMetaStore } from "../store/flowMetaStore";
import { logFlowError } from "../engine/flowLogger";
import type { FlowPath } from "../engine/flowLogger";

export type FlowStep = {
  id: string;
  flowPath?: FlowPath;
  run: () => Promise<void>;
};

// Sequential orchestrator: runs steps in order, stops on first failure
export async function runFlow(steps: FlowStep[]) {
  const { markStart, markEnd } = useFlowMetaStore.getState();

  for (const step of steps) {
    const flowPath: FlowPath = step.flowPath || "LOCAL_ELECTRON";
    markStart(step.id);

    try {
      await step.run();
      markEnd(step.id, "SUCCESS");
    } catch (err: any) {
      markEnd(step.id, "FAILED");
      logFlowError(step.id, step.id, flowPath, "Flow halted due to failure", String(err));
      throw err;
    }
  }
}
