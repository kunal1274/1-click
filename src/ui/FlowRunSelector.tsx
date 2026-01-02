import "./FlowRunSelector.css";

export function FlowRunSelector() {
  return (
    <div className="flow-run-selector">
      <h3>📋 Flow Runs</h3>
      <select className="run-select" aria-label="Select flow run">
        <option>Current Run</option>
        {/* Future runs will appear here */}
      </select>
      <button className="new-run-btn">+ New Run</button>
    </div>
  );
}
