import { useState } from "react";
import { usePortStore } from "../../store/portStore";
import { useSSHStore } from "../../store/sshStore";
import "./dashboard.css";

type DeployState = "idle" | "running" | "done" | "error";

declare global {
  interface Window {
    electronAPI?: any;
  }
}

export function OneClickPanel() {
  const { ports } = usePortStore();
  const { config, enabled } = useSSHStore();
  const [repoName, setRepoName] = useState("unified-deployment");
  const [projectDir, setProjectDir] = useState("/home/ubuntu/app");
  const [status, setStatus] = useState<DeployState>("idle");
  const [error, setError] = useState<string | null>(null);

  const canRun = enabled && !!config.host && !!config.user && !!config.privateKey;

  const triggerDeploy = async () => {
    if (!window.electronAPI?.oneClickDeploy) {
      setError("Electron bridge not available");
      return;
    }
    if (!canRun) {
      setError("SSH not configured or disabled");
      return;
    }
    setError(null);
    setStatus("running");
    try {
      await window.electronAPI.oneClickDeploy({
        ssh: config,
        projectDir,
        ports,
        repo: { name: repoName, private: true },
      });
      setStatus("done");
    } catch (err: any) {
      setStatus("error");
      setError(String(err));
    }
  };

  return (
    <div className="card">
      <h3>One-Click Deploy</h3>
      <div className="meta-line">
        <label className="field-label">Repo Name</label>
        <input
          className="input"
          value={repoName}
          onChange={(e) => setRepoName(e.target.value)}
          aria-label="Repository name"
        />
      </div>
      <div className="meta-line">
        <label className="field-label">Project Dir</label>
        <input
          className="input"
          value={projectDir}
          onChange={(e) => setProjectDir(e.target.value)}
          aria-label="Project directory"
        />
      </div>
      <div className="meta-line">
        <span>SSH: {enabled ? "enabled" : "disabled"}</span>
        <span>Host: {config.host || "n/a"}</span>
      </div>
      <div className="meta-line">
        <span>Ports → FE:{ports.frontend} / BE:{ports.backend} / DB:{ports.database}</span>
      </div>
      <button className="btn primary" onClick={triggerDeploy} disabled={!canRun || status === "running"}>
        {status === "running" ? "Deploying..." : "Run One-Click Deploy"}
      </button>
      {status === "done" && <div className="success-text">✅ Flow completed</div>}
      {status === "error" && <div className="error-text">❌ {error}</div>}
    </div>
  );
}
