export function validateNode(node: any) {
  if (!node.id) throw new Error("Node missing id");
  if (!node.label) throw new Error(`Node ${node.id} missing label`);
  return true;
}
