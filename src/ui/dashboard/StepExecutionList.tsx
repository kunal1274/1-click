import { useFlowMetaStore } from "../../store/flowMetaStore";
import { ETAView } from "../ETAView";
import "./dashboard.css";

export function StepExecutionList() {
  const { nodeMeta } = useFlowMetaStore();
  const entries = Object.entries(nodeMeta);

  return (
    <div className="step-list">
      <h3>Steps</h3>
      {entries.length === 0 && <div className="timeline-item">No steps yet.</div>}
      {entries.map(([id, meta]) => (
        <div key={id} className="timeline-item">
          <span><strong>{id}</strong></span>
          <span>— {meta.status}</span>
          <span><ETAView nodeId={id} /></span>
        </div>
      ))}
    </div>
  );
}
