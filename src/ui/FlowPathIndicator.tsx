import { detectOS } from "../engine/osDetector";
import "./FlowPathIndicator.css";

export function FlowPathIndicator() {
  const os = detectOS();
  const isElectron = !!(window as any).electronAPI;

  let path = "";
  let className = "";
  if (!isElectron) {
    path = "BROWSER_SIMULATION (no real execution)";
    className = "path-sim";
  } else if (os === "macos") {
    path = "DISABLED_OS (macOS blocked for safety)";
    className = "path-disabled";
  } else if (os === "ubuntu") {
    path = "LOCAL_ELECTRON (real execution)";
    className = "path-local";
  } else {
    path = "UNKNOWN_OS";
    className = "path-unknown";
  }

  return (
    <div className="flow-path-indicator">
      <strong>Flow Path:</strong>{" "}
      <span className={className}>{path}</span>
    </div>
  );
}
