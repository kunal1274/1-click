import { useLogStore } from "../../store/logStore";
import { useFlowMetaStore } from "../../store/flowMetaStore";
import "../dashboard/dashboard.css";

export function SummaryPanel() {
  const { logs } = useLogStore();
  const { nodeMeta } = useFlowMetaStore();

  const total = Object.keys(nodeMeta).length;
  const success = Object.values(nodeMeta).filter((m) => m.status === "SUCCESS").length;
  const running = Object.values(nodeMeta).filter((m) => m.status === "RUNNING").length;
  const failed = Object.values(nodeMeta).filter((m) => m.status === "FAILED").length;
  const errors = logs.filter((l) => l.level === "error").length;
  const warnings = logs.filter((l) => l.level === "warn").length;

  return (
    <div className="card">
      <h3>Summary</h3>
      <p>Total Steps: {total}</p>
      <p>Success: {success}</p>
      <p>Running: {running}</p>
      <p>Failed: {failed}</p>
      <p>Warnings: {warnings}</p>
      <p>Errors: {errors}</p>
    </div>
  );
}
