import "./dashboard.css";
import { FlowSummaryCard } from "./FlowSummaryCard";
import { FlowTimelineView } from "./FlowTimelineView";
import { StepExecutionList } from "./StepExecutionList";
import { RunSelector } from "./RunSelector";
import { OneClickPanel } from "./OneClickPanel";
import { DiagnosticsPanel } from "./DiagnosticsPanel";
import { FlowCanvas } from "../flow/FlowCanvas";
import { SummaryPanel } from "../panels/SummaryPanel";
import { NodeDetailsPanel } from "../panels/NodeDetailsPanel";
import { LogsPanel } from "../panels/LogsPanel";

export function Dashboard() {
  return (
    <div className="dash-root">
      <h1 className="dash-title">Unified Deployment Dashboard</h1>

      <RunSelector />

      <FlowSummaryCard />

      <FlowCanvas />

      <div className="dash-row">
        <OneClickPanel />
        <SummaryPanel />
      </div>

      <div className="dash-row">
        <FlowTimelineView />
        <DiagnosticsPanel />
      </div>

      <div className="dash-row">
        <StepExecutionList />
        <NodeDetailsPanel />
      </div>

      <div className="dash-row">
        <LogsPanel />
      </div>
    </div>
  );
}
