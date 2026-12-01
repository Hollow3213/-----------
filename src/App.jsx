import { useState } from "react";
import Sidebar from "./components/layout/Sidebar.jsx";
import MainLayout from "./components/layout/MainLayout.jsx";
function App() {
  const [activeLink, setActiveLink] = useState("home");
  return (
    <div className="layout">
      <Sidebar activeLink={activeLink} setActiveLink={setActiveLink} />
      <MainLayout activeLink={activeLink} />
    </div>
  );
}

export default App;
