import ReactFlow, { Background, Controls } from "reactflow";
import "reactflow/dist/style.css";
import { useFlowMetaStore } from "../../store/flowMetaStore";
import { buildFlowNodes, buildFlowEdges } from "./FlowEdges";
import "../dashboard/dashboard.css";

export function FlowCanvas() {
  const { nodeMeta } = useFlowMetaStore();
  const nodes = buildFlowNodes(nodeMeta);
  const edges = buildFlowEdges();

  return (
    <div className="flow-canvas">
      <ReactFlow nodes={nodes} edges={edges} fitView>
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}
