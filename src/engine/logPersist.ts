import { useLogStore, type LogEntry } from "../store/logStore";

export function downloadLogs() {
  const logs = useLogStore.getState().logs;
  const text = logs.map(formatLog).join("\n\n");
  const blob = new Blob([text], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `deployment-logs-${new Date().toISOString().replace(/[:.]/g, "-")}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

function formatLog(log: LogEntry): string {
  const parts = [
    `[${log.timestamp}]`,
    `[${log.level.toUpperCase()}]`,
    log.nodeId ? `[${log.nodeId}]` : "",
    log.message,
  ];
  const line = parts.filter(Boolean).join(" ");
  if (log.details) return `${line}\n--- DETAILS ---\n${log.details}`;
  return line;
}

// Optional: persist to localStorage for recovery
export function saveLogsToStorage() {
  const logs = useLogStore.getState().logs;
  try {
    localStorage.setItem("deployment-logs", JSON.stringify(logs));
  } catch {}
}

export function loadLogsFromStorage() {
  try {
    const stored = localStorage.getItem("deployment-logs");
    if (stored) {
      const logs = JSON.parse(stored);
      useLogStore.getState().addLog = (entry) => {
        useLogStore.setState((s) => ({ logs: [...s.logs, { ...entry, timestamp: new Date().toISOString().replace("T", " ").slice(0, 19) }] }));
      };
      useLogStore.setState({ logs });
    }
  } catch {}
}
