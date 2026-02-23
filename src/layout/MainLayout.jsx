import Sidebar from "../components/Sidebar";
import CanvasPanel from "../components/CanvasPanel";
import ConfigPanel from "../components/ConfigPanel";

const MainLayout = () => {
  return (
    <div className="main-layout">
      <Sidebar />
      <CanvasPanel />
      <ConfigPanel />
    </div>
  );
};

export default MainLayout;