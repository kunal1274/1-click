import { useFlowMetaStore } from "../../store/flowMetaStore";
import "./dashboard.css";

export function FlowTimelineView() {
  const { nodeMeta } = useFlowMetaStore();
  const entries = Object.entries(nodeMeta);

  if (entries.length === 0) {
    return (
      <div className="timeline">
        <h3>Execution Timeline</h3>
        <div className="timeline-item">No steps executed yet.</div>
      </div>
    );
  }

  return (
    <div className="timeline">
      <h3>Execution Timeline</h3>
      {entries.map(([id, meta]) => (
        <div key={id} className="timeline-item">
          <span>{id}</span>
          <span>→</span>
          <span>{meta.status}</span>
          {meta.duration && <span>({(meta.duration / 1000).toFixed(2)}s)</span>}
        </div>
      ))}
    </div>
  );
}
