import { useState } from "react";
import { useLogStore, type LogLevel } from "../store/logStore";
import { LogActions } from "./LogActions";
import { VerboseLogModal } from "./VerboseLogModal";
import "./LogPanel.css";

export function LogPanel() {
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

  const levelClass = (l: LogLevel) => `log-level-${l}`;

  return (
    <div className="log-panel">
      <h2>📜 System Logs</h2>
      <LogActions />
      <div className="log-viewer">
        {logs.length === 0 && <div className="log-empty">No logs yet.</div>}
        {logs.map((log, i) => (
          <div key={i} className="log-entry">
            <div>
              <span className="log-timestamp">{log.timestamp}</span>{" "}
              <span className={levelClass(log.level)}>[{log.level.toUpperCase()}]</span>
              {log.nodeId && <span className="log-node"> [{log.nodeId}]</span>}{" "}
              <span className="log-message">{log.message}</span>
              {log.eta && <span className="log-eta"> (ETA: {log.eta})</span>}
              {log.details && (
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  className="log-toggle-btn"
                >
                  {expanded.has(i) ? "Hide" : "View"} details
                </button>
              )}
              <VerboseLogModal log={log} />
            </div>
            {log.details && expanded.has(i) && (
              <div className="log-details">{log.details}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
