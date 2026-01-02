import { downloadLogs, saveLogsToStorage, loadLogsFromStorage } from "../engine/logPersist";
import { useLogStore } from "../store/logStore";
import { useEffect } from "react";
import "./LogActions.css";

export function LogActions() {
  const { logs } = useLogStore();

  useEffect(() => {
    loadLogsFromStorage();
  }, []);

  useEffect(() => {
    saveLogsToStorage();
  }, [logs]);

  return (
    <div className="log-actions">
      <button onClick={downloadLogs} disabled={logs.length === 0}>
        📥 Download Logs
      </button>
      <span className="log-count">{logs.length} entries</span>
    </div>
  );
}
