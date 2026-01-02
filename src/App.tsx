import { loadNodes } from "./engine/loadNodes";
import { normalizeNode } from "./engine/normalizeNode";
import { validateNode } from "./engine/validateNode";
import { NodeCheckbox } from "./ui/NodeCheckbox";
import "./App.css";

export default function App() {
  const rawNodes = loadNodes();
  const nodes = rawNodes.map((n) => {
    validateNode(n);
    return normalizeNode(n);
  });

  return (
    <div className="app">
      <h1>Unified Deployment</h1>
      {nodes.map((node) => (
        <NodeCheckbox key={node.id} node={node} />
      ))}
    </div>
  );
}