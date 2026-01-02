import type { ExecutionStatus } from "../engine/executionStatus";
import "./ExecutionBadge.css";

export function ExecutionBadge({ status }: { status: ExecutionStatus }) {
  return (
    <span className={`execution-badge execution-badge-${status.toLowerCase()}`}>
      {status}
    </span>
  );
}
