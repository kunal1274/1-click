import { useFlowMetaStore } from "../store/flowMetaStore";
import { buildFlowTimeline } from "../engine/flowGraph";
import "./FlowTimeline.css";

const statusIcon = {
  IDLE: "⏸️",
  RUNNING: "⏳",
  SUCCESS: "✅",
  FAILED: "❌",
};

export function FlowTimeline() {
  const { nodeMeta } = useFlowMetaStore();
  const timeline = buildFlowTimeline(Object.values(nodeMeta));

  if (timeline.length === 0) {
    return (
      <div className="flow-timeline">
        <h2>⏱️ Flow Timeline</h2>
        <div className="timeline-empty">No activity yet.</div>
      </div>
    );
  }

  return (
    <div className="flow-timeline">
      <h2>⏱️ Flow Timeline</h2>
      <div className="timeline-list">
        {timeline.map((node) => (
          <div key={node.id} className="timeline-item" data-status={node.status}>
            <span className="timeline-icon">
              {statusIcon[node.status]}
            </span>
            <span className="timeline-id">{node.id}</span>
            <span className="timeline-status">
              {node.status}
            </span>
            {node.duration && (
              <span className="timeline-duration">({(node.duration / 1000).toFixed(2)}s)</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
