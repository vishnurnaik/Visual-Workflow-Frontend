import { useWorkflowStore } from "../store/workflowStore";
import WorkflowNode from "./WorkflowNode";
import ConnectionLines from "./ConnectionLines";
import "../styles/canvas.css";

const CanvasPanel = () => {
  const nodes = useWorkflowStore((s) => s.nodes);

  return (
    <div className="canvas">
      <h2>Workflow Canvas</h2>

      <ConnectionLines />

      {nodes.length === 0 && (
        <p>Drag nodes here (add from sidebar)</p>
      )}

      {nodes.map((node) => (
        <WorkflowNode key={node.id} node={node} />
      ))}
    </div>
  );
};

export default CanvasPanel;