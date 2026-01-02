import { useState } from "react";
import { useFlowMetaStore } from "../../store/flowMetaStore";
import "../dashboard/dashboard.css";

export function NodeDetailsPanel() {
  const { nodeMeta } = useFlowMetaStore();
  const ids = Object.keys(nodeMeta);
  const [selected, setSelected] = useState<string>(ids[0] || "");
  const meta = selected ? nodeMeta[selected] : undefined;

  return (
    <div className="card">
      <h3>Node Details</h3>
      {ids.length === 0 && <div>No nodes executed yet.</div>}
      {ids.length > 0 && (
        <>
          <select
            className="input"
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
            aria-label="Select node"
          >
            {ids.map((id) => (
              <option key={id} value={id}>
                {id}
              </option>
            ))}
          </select>
          {meta && (
            <div className="meta-line meta-column">
              <span>Status: {meta.status}</span>
              {meta.startedAt && <span>Started: {new Date(meta.startedAt).toLocaleString()}</span>}
              {meta.finishedAt && <span>Finished: {new Date(meta.finishedAt).toLocaleString()}</span>}
              {meta.duration && <span>Duration: {(meta.duration / 1000).toFixed(2)}s</span>}
            </div>
          )}
        </>
      )}
    </div>
  );
}
