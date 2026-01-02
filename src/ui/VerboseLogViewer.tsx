import { useState } from "react";
import { useLogStore } from "../store/logStore";
import { LogActions } from "./LogActions";
import "./VerboseLogViewer.css";

export function VerboseLogViewer() {
  const { logs } = useLogStore();
  const [expanded, setExpanded] = useState<Set<number>>(new Set());

  const toggle = (i: number) => {
    setExpanded((s) => {
      const n = new Set(s);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });
  };

  return (
    <div className="verbose-viewer">
      <h2>📄 Verbose Log Viewer</h2>
      <LogActions />
      <div className="verbose-log-list">
        {logs.length === 0 && <div className="verbose-empty">No logs yet.</div>}
        {logs.map((log, i) => (
          <div key={i} className="verbose-log-item">
            <div className="verbose-log-header">
              <span className="verbose-timestamp">{log.timestamp}</span>{" "}
              <span className={`verbose-level verbose-${log.level}`}>
                [{log.level.toUpperCase()}]
              </span>
              {log.nodeId && <span className="verbose-node">[{log.nodeId}]</span>}{" "}
              <span className="verbose-message">{log.message}</span>
              {log.eta && <span className="verbose-eta">(ETA: {log.eta})</span>}
              {log.details && (
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  className="verbose-toggle"
                >
                  {expanded.has(i) ? "Hide" : "Show"} details
                </button>
              )}
            </div>
            {log.details && expanded.has(i) && (
              <div className="verbose-details">
                <pre>{log.details}</pre>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
