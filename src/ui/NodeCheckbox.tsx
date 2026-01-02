import { useFlowStore } from "../store/flowStore";
import { useFlowMetaStore } from "../store/flowMetaStore";
import { ExecutionBadge } from "./ExecutionBadge";
import { executeCommand } from "../engine/executeCommand";
import { isExecutionAllowed } from "../engine/safetyGuard";
import { ETAView } from "./ETAView";
import "./NodeCheckbox.css";

export function NodeCheckbox({ node }: { node: any }) {
  const {
    capabilities,
    addCapability,
    markCompleted,
    execution,
    setExecution,
  } = useFlowStore();

  const { markStart, markEnd } = useFlowMetaStore();

  const status = execution[node.id] || "IDLE";

  const osCheck = isExecutionAllowed(node.os);
  const osBlocked = !osCheck.allowed;

  const enabled =
    status === "IDLE" &&
    !osBlocked &&
    (node.requirements.capabilities.length === 0 ||
      node.requirements.capabilities.every((c: string) =>
        capabilities.includes(c)
      ));

  const containerClass = [
    "node-checkbox",
    enabled ? "enabled" : "disabled",
    `status-${status.toLowerCase()}`,
  ]
    .filter(Boolean)
    .join(" ");

  const onSelect = async () => {
    try {
      setExecution(node.id, "RUNNING");
      markStart(node.id);

      for (const step of node.commands || []) {
        await executeCommand(step.cmd, node.os, node.id, step.cmd);
      }

      setExecution(node.id, "SUCCESS");
      markEnd(node.id, "SUCCESS");

      node.provides.capabilities.forEach((cap: string) =>
        addCapability(cap)
      );

      markCompleted(node.id);
    } catch {
      setExecution(node.id, "FAILED");
      markEnd(node.id, "FAILED");
    }
  };

  return (
    <div className={containerClass}>
      <label>
        <input
          type="checkbox"
          disabled={!enabled}
          onChange={onSelect}
        />
        <strong>{node.label}</strong>
        <ETAView nodeId={node.id} />
      </label>

      <ExecutionBadge status={status} />

      <div className="node-description">
        {node.description}
        {osBlocked && (
          <span className="node-warning"> — {osCheck.reason}</span>
        )}
      </div>
    </div>
  );
}
