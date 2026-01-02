import { useState } from "react";
import { useLogStore } from "../../store/logStore";
import { DownloadLogsButton } from "../DownloadLogsButton";
import "../dashboard/dashboard.css";

export function LogsPanel() {
  const { logs } = useLogStore();
  const [mode, setMode] = useState<"summary" | "verbose">("summary");

  return (
    <div className="card log-viewer">
      <h3>Logs</h3>
      <div className="log-controls">
        <button
          className={`btn ${mode === "summary" ? "active" : ""}`}
          onClick={() => setMode("summary")}
        >
          Summary
        </button>
        <button
          className={`btn ${mode === "verbose" ? "active" : ""}`}
          onClick={() => setMode("verbose")}
        >
          Verbose
        </button>
        <DownloadLogsButton />
      </div>
      <pre>
        {mode === "summary"
          ? logs.map((l) => `${l.timestamp || ""} [${l.level.toUpperCase()}] ${l.message}`).join("\n")
          : JSON.stringify(logs, null, 2)}
      </pre>
    </div>
  );
}
