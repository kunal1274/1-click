import { useLogStore } from "../store/logStore";
import "./DownloadLogsButton.css";

export function DownloadLogsButton() {
  const { logs } = useLogStore();

  const downloadJSON = () => {
    const blob = new Blob([JSON.stringify(logs, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `deployment-logs-${new Date().toISOString().replace(/[:.]/g, "-")}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadTXT = () => {
    const text = logs.map((log) => {
      const parts = [
        `[${log.timestamp}]`,
        `[${log.level.toUpperCase()}]`,
        log.nodeId ? `[${log.nodeId}]` : "",
        log.message,
      ];
      const line = parts.filter(Boolean).join(" ");
      return log.details ? `${line}\n--- DETAILS ---\n${log.details}` : line;
    }).join("\n\n");

    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `deployment-logs-${new Date().toISOString().replace(/[:.]/g, "-")}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="download-logs">
      <button onClick={downloadJSON} disabled={logs.length === 0}>
        📄 Download JSON
      </button>
      <button onClick={downloadTXT} disabled={logs.length === 0}>
        📝 Download TXT
      </button>
      <span className="log-count">{logs.length} entries</span>
    </div>
  );
}
