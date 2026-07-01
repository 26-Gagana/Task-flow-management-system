import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import HeaderBar from "./components/HeaderBar";
import KanbanBoard from "./components/KanbanBoard";
import AddItemModal from "./components/AddItemModal";
import AnalyticsPage from "./components/AnalyticsPage"; // ✅ Import Analytics page
import "./styles.css";

function App() {
  const [showModal, setShowModal] = useState(false);
  const [page, setPage] = useState("board"); // ✅ Track current page

  const [tasks, setTasks] = useState({
    todo: [
      { id: "1", title: "Engage Jupiter Express", tag: "Space Travel Partners" },
      { id: "2", title: "Create 90 day plans", tag: "Local Mars Office" },
    ],
    inprogress: [
      { id: "3", title: "Requesting available flights", tag: "SeeSpaceEZ Plus" },
    ],
    codereview: [
      { id: "4", title: "Register with Mars Ministry", tag: "Local Mars Office" },
    ],
    done: [
      { id: "5", title: "Homepage footer fix", tag: "Large Team Support" },
    ],
  });

  // Add new task
  const addTask = (column, title, tag) => {
    const newTask = { id: Date.now().toString(), title, tag };
    setTasks((prev) => ({
      ...prev,
      [column]: [...prev[column], newTask],
    }));
  };

  // Edit task
  const editTask = (id, column, newTitle, newTag) => {
    setTasks((prev) => ({
      ...prev,
      [column]: prev[column].map((task) =>
        task.id === id ? { ...task, title: newTitle, tag: newTag } : task
      ),
    }));
  };

  // Delete task
  const deleteTask = (id, column) => {
    setTasks((prev) => ({
      ...prev,
      [column]: prev[column].filter((task) => task.id !== id),
    }));
  };

  return (
    <div className="app-layout">
      {/* Sidebar handles navigation */}
      <Sidebar onAddItem={() => setShowModal(true)} onSelectPage={setPage} />

      <div className="main-content">
        <HeaderBar />

        {/* ✅ Render based on selected page */}
        {page === "board" && (
          <KanbanBoard
            tasks={tasks}
            setTasks={setTasks}
            editTask={editTask}
            deleteTask={deleteTask}
          />
        )}

        {page === "analytics" && <AnalyticsPage />}
      </div>

      {/* Modal for adding tasks */}
      {showModal && (
        <AddItemModal
          onClose={() => setShowModal(false)}
          onAdd={addTask}
        />
      )}
    </div>
  );
}

export default App;
