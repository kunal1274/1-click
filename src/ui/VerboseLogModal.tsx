import { useState } from "react";
import { type LogEntry } from "../store/logStore";
import "./VerboseLogModal.css";

export function VerboseLogModal({ log }: { log: LogEntry }) {
  const [open, setOpen] = useState(false);

  if (!open) {
    return (
      <button className="verbose-btn" onClick={() => setOpen(true)}>
        📄 Verbose
      </button>
    );
  }

  return (
    <div className="verbose-modal-backdrop" onClick={() => setOpen(false)}>
      <div className="verbose-modal" onClick={(e) => e.stopPropagation()}>
        <div className="verbose-header">
          <h3>Verbose Log Details</h3>
          <button className="close-btn" onClick={() => setOpen(false)}>
            ✕
          </button>
        </div>
        <div className="verbose-meta">
          <span className={`level-${log.level}`}>[{log.level.toUpperCase()}]</span>
          {log.nodeId && <span className="node-id">[{log.nodeId}]</span>}
          <span className="timestamp">{log.timestamp}</span>
          {log.eta && <span className="eta">ETA: {log.eta}</span>}
        </div>
        <div className="verbose-message">
          <strong>Message:</strong> {log.message}
        </div>
        {log.details && (
          <div className="verbose-details">
            <strong>Details:</strong>
            <pre>{log.details}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
