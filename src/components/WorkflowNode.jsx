import { useWorkflowStore } from "../store/workflowStore";
import "../styles/node.css";

const WorkflowNode = ({ node }) => {
  const selectNode = useWorkflowStore((s) => s.selectNode);
  const selectedNode = useWorkflowStore((s) => s.selectedNode);
  const updateNodePosition =
    useWorkflowStore((s) => s.updateNodePosition);

  const isSelected = selectedNode?.id === node.id;

  const handleDragEnd = (e) => {
    updateNodePosition(
      node.id,
      e.clientX - 250,
      e.clientY - 120
    );
  };

  return (
    <div
      draggable
      onDragEnd={handleDragEnd}
      onClick={() => selectNode(node)}
      className="node"
      style={{
        left: node.x,
        top: node.y,
        border: isSelected
          ? "3px solid #22c55e"
          : "none",
      }}
    >
      {node.label}
    </div>
  );
};

export default WorkflowNode;