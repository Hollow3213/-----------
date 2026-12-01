import { useState } from "react";
import Header from "./Header/Header.jsx";
import CreateTaskModal from "./CreateTaskModal/CreateTaskModal.jsx";
import HomePage from "./Pages/HomePage/HomePage.jsx";
import TasksPage from "./Pages/TasksPage/TaskPage.jsx";
function MainLayout({ activeLink }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  function handleOpenModal() {
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    setIsModalOpen(false);
  }

  return (
    <main className="main">
      <Header />
      {activeLink === "home" && <HomePage onOpenModal={handleOpenModal} />}
      {isModalOpen && <CreateTaskModal onClose={handleCloseModal} />}
      {activeLink === "tasks" && <TasksPage onOpenModal={handleOpenModal} />}
    </main>
  );
}

export default MainLayout;
