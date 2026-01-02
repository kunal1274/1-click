import { useFlowMetaStore } from "../../store/flowMetaStore";
import { useLogStore } from "../../store/logStore";
import "./dashboard.css";

type Status = "ok" | "warn" | "err" | "idle";

const checkpoints = [
  { id: "UBUNTU_UFW", label: "Firewall" },
  { id: "UBUNTU_SSH_HARDEN", label: "SSH Harden" },
  { id: "UBUNTU_FAIL2BAN", label: "Fail2Ban" },
  { id: "GITHUB_CREATE_REPO", label: "GitHub Repo" },
  { id: "GITHUB_PUSH_CODE", label: "Git Push" },
  { id: "DOCKER_COMPOSE_GENERATE", label: "Compose" },
  { id: "DOCKER_BUILD", label: "Docker Build" },
  { id: "DOCKER_UP", label: "Docker Up" },
  { id: "DOCKER_HEALTH", label: "Docker Health" },
];

function statusLabel(status: Status) {
  switch (status) {
    case "ok":
      return { cls: "pill ok", text: "OK" };
    case "warn":
      return { cls: "pill warn", text: "WARN" };
    case "err":
      return { cls: "pill err", text: "FAIL" };
    default:
      return { cls: "pill", text: "IDLE" };
  }
}

export function DiagnosticsPanel() {
  const { nodeMeta } = useFlowMetaStore();
  const { logs } = useLogStore();

  const errorCount = logs.filter((l) => l.level === "error").length;
  const warningCount = logs.filter((l) => l.level === "warn").length;

  return (
    <div className="card">
      <h3>Diagnostics</h3>
      <div className="meta-line">
        <span className={statusLabel(errorCount === 0 ? "ok" : "err").cls}>
          Errors: {errorCount}
        </span>
        <span className={statusLabel(warningCount === 0 ? "ok" : "warn").cls}>
          Warnings: {warningCount}
        </span>
      </div>
      <div className="status-grid">
        {checkpoints.map((c) => {
          const meta = nodeMeta[c.id];
          let st: Status = "idle";
          if (meta?.status === "SUCCESS") st = "ok";
          else if (meta?.status === "FAILED") st = "err";
          else if (meta?.status === "RUNNING") st = "warn";
          const { cls, text } = statusLabel(st);
          return (
            <div key={c.id} className="card card-tight diag-item">
              <div className="diag-label">{c.label}</div>
              <div className={cls}>{text}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
