import { useWorkflowStore } from "../store/workflowStore";
import "../styles/sidebar.css";

const Sidebar = () => {
  const addNode = useWorkflowStore((s) => s.addNode);

  return (
    <div className="sidebar">
      <h2>Node Library</h2>

      <button onClick={() => addNode("Trigger")}>
        Trigger Node
      </button>

      <button onClick={() => addNode("Action")}>
        Action Node
      </button>

      <button onClick={() => addNode("Condition")}>
        Condition Node
      </button>
    </div>
  );
};

export default Sidebar;