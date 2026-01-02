import { useState } from "react";
import { useSSHStore, type SSHConfig } from "../store/sshStore";
import { FlowPathIndicator } from "./FlowPathIndicator";
import "./SSHConfigPanel.css";

export function SSHConfigPanel() {
  const { enabled, config, setConfig, toggleEnabled, testConnection } = useSSHStore();
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<boolean | null>(null);

  const handleTest = async () => {
    setTesting(true);
    setTestResult(null);
    const result = await testConnection();
    setTestResult(result);
    setTesting(false);
  };

  const updateField = (field: keyof SSHConfig, value: string | number) => {
    setConfig({ [field]: value });
  };

  return (
    <div className="ssh-config-panel">
      <h2>🔐 SSH Configuration</h2>
      
      <div className="ssh-mode-toggle">
        <label>
          <input
            type="checkbox"
            checked={enabled}
            onChange={toggleEnabled}
          />
          Enable SSH Mode (Remote Ubuntu)
        </label>
        {enabled && <FlowPathIndicator />}
      </div>

      {enabled && (
        <div className="ssh-fields">
          <div className="field">
            <label>Host:</label>
            <input
              type="text"
              value={config.host || ""}
              onChange={(e) => updateField("host", e.target.value)}
              placeholder="192.168.1.100"
            />
          </div>

          <div className="field">
            <label>Port:</label>
            <input
              type="number"
              value={config.port || 22}
              onChange={(e) => updateField("port", parseInt(e.target.value) || 22)}
              aria-label="SSH port"
            />
          </div>

          <div className="field">
            <label>User:</label>
            <input
              type="text"
              value={config.user || ""}
              onChange={(e) => updateField("user", e.target.value)}
              placeholder="ubuntu"
            />
          </div>

          <div className="field">
            <label>Private Key:</label>
            <textarea
              value={config.privateKey || ""}
              onChange={(e) => updateField("privateKey", e.target.value)}
              placeholder="-----BEGIN OPENSSH PRIVATE KEY-----"
              rows={6}
              aria-label="SSH private key"
            />
          </div>

          <div className="ssh-actions">
            <button onClick={handleTest} disabled={testing}>
              {testing ? "Testing..." : "Test Connection"}
            </button>
            {testResult !== null && (
              <span className={`test-result ${testResult ? "success" : "error"}`}>
                {testResult ? "✅ Connected" : "❌ Failed"}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
