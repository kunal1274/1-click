import "./dashboard.css";

export function RunSelector() {
  return (
    <div className="run-selector">
      <label>
        Flow Run:
        <select>
          <option>Current</option>
          {/* future runs */}
        </select>
      </label>
    </div>
  );
}
