import { useFlowStore } from "../store/flowStore";
import { useLogStore } from "../store/logStore";
import { FlowPathIndicator } from "./FlowPathIndicator";
import "./SummaryDashboard.css";

export function SummaryDashboard() {
  const { capabilities, completed } = useFlowStore();
  const { logs } = useLogStore();

  const errors = logs.filter((l) => l.level === "error").length;
  const warnings = logs.filter((l) => l.level === "warn").length;
  const lastLog = logs[logs.length - 1];

  return (
    <div className="summary-dashboard">
      <h2>📊 Deployment Summary</h2>

      <FlowPathIndicator />

      <div className="summary-cards">
        <div className="card">
          <div className="card-title">Capabilities</div>
          <div className="card-value">{capabilities.length}</div>
        </div>
        <div className="card">
          <div className="card-title">Completed Nodes</div>
          <div className="card-value">{completed.length}</div>
        </div>
        <div className="card error">
          <div className="card-title">Errors</div>
          <div className="card-value">{errors}</div>
        </div>
        <div className="card warning">
          <div className="card-title">Warnings</div>
          <div className="card-value">{warnings}</div>
        </div>
      </div>

      <div className="last-log">
        <strong>Latest Event:</strong>{" "}
        {lastLog ? (
          <>
            <span className={`log-${lastLog.level}`}>[{lastLog.level.toUpperCase()}]</span>{" "}
            {lastLog.nodeId && <span className="log-node">[{lastLog.nodeId}]</span>}{" "}
            {lastLog.message}
          </>
        ) : (
          <span className="no-logs">No activity yet</span>
        )}
      </div>
    </div>
  );
}
