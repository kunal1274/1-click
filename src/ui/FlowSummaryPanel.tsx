import { useFlowMetaStore } from "../store/flowMetaStore";
import { getFlowStats } from "../engine/flowGraph";
import { useLogStore } from "../store/logStore";
import "./FlowSummaryPanel.css";

export function FlowSummaryPanel() {
  const { nodeMeta } = useFlowMetaStore();
  const { logs } = useLogStore();

  const stats = getFlowStats(Object.values(nodeMeta));
  const errors = logs.filter((l) => l.level === "error").length;
  const warnings = logs.filter((l) => l.level === "warn").length;

  return (
    <div className="flow-summary">
      <h2>📊 Flow Summary</h2>
      <div className="summary-grid">
        <div className="summary-item">
          <div className="summary-label">Total Nodes</div>
          <div className="summary-value">{stats.total}</div>
        </div>
        <div className="summary-item success">
          <div className="summary-label">Success</div>
          <div className="summary-value">{stats.success}</div>
        </div>
        <div className="summary-item failed">
          <div className="summary-label">Failed</div>
          <div className="summary-value">{stats.failed}</div>
        </div>
        <div className="summary-item running">
          <div className="summary-label">Running</div>
          <div className="summary-value">{stats.running}</div>
        </div>
        <div className="summary-item idle">
          <div className="summary-label">Idle</div>
          <div className="summary-value">{stats.idle}</div>
        </div>
        <div className="summary-item errors">
          <div className="summary-label">Log Errors</div>
          <div className="summary-value">{errors}</div>
        </div>
        <div className="summary-item warnings">
          <div className="summary-label">Warnings</div>
          <div className="summary-value">{warnings}</div>
        </div>
        <div className="summary-item logs">
          <div className="summary-label">Total Logs</div>
          <div className="summary-value">{logs.length}</div>
        </div>
      </div>
    </div>
  );
}
