import { estimateET } from "../engine/etHistory";
import "./ETAView.css";

export function ETAView({ nodeId }: { nodeId: string }) {
  const et = estimateET(nodeId);

  if (!et) return <span className="eta eta-unknown">ETA: —</span>;
  return <span className="eta eta-known">ETA: ~{et}s</span>;
}
