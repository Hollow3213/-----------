import { useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import MainLayout from "./components/MainLayout.jsx";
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
