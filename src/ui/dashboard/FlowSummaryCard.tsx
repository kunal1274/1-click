import { useLogStore } from "../../store/logStore";
import "./dashboard.css";

export function FlowSummaryCard() {
  const { logs } = useLogStore();

  const infos = logs.filter((l) => l.level === "info").length;
  const warns = logs.filter((l) => l.level === "warn").length;
  const errors = logs.filter((l) => l.level === "error").length;

  return (
    <div className="card">
      <h3>Summary</h3>
      <p>Total Actions: {logs.length}</p>
      <p>Info: {infos}</p>
      <p>Warnings: {warns}</p>
      <p>Errors: {errors}</p>
    </div>
  );
}
