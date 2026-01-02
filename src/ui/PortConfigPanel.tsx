import { usePortStore } from "../store/portStore";
import "./PortConfigPanel.css";

export function PortConfigPanel() {
  const { ports, setPort, error } = usePortStore();

  return (
    <div className="port-config-panel">
      <h2>Port Configuration</h2>

      {Object.entries(ports).map(([key, value]) => (
        <div key={key}>
          <label>
            {key.toUpperCase()} PORT:
            <input
              type="number"
              value={value}
              onChange={(e) =>
                setPort(key as any, Number(e.target.value))
              }
            />
          </label>
        </div>
      ))}

      {error && (
        <div className="error">
          ⚠ {error}
        </div>
      )}
    </div>
  );
}
