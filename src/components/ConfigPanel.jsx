import { useWorkflowStore } from "../store/workflowStore";
import "../styles/config.css";

const ConfigPanel = () => {
  const selectedNode =
    useWorkflowStore((s) => s.selectedNode);

  return (
    <div className="config">
      <h2>Configuration</h2>

      {selectedNode ? (
        <>
          <p>ID: {selectedNode.id}</p>
          <p>Type: {selectedNode.type}</p>
          <p>Label: {selectedNode.label}</p>
        </>
      ) : (
        <p>Select a node to configure</p>
      )}
    </div>
  );
};

export default ConfigPanel;