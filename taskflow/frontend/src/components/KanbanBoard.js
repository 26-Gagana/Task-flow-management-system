// src/components/KanbanBoard.js
import React, { useState, useEffect } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import "../styles.css";

const API_URL = "http://127.0.0.1:8000/api/tasks/"; // Django API

// 🚀 Initial demo tasks
const initialTasks = {
  todo: [
    { id: "1", title: "Engage Jupiter Express for outer solar system travel", tag: "Space Travel Partners" },
    { id: "2", title: "Create 90 day plans for Mars Office", tag: "Local Mars Office" },
    { id: "3", title: "Engage Saturn's Rings Resort as provider", tag: "Space Travel Partners" },
  ],
  inprogress: [
    { id: "4", title: "Requesting available flights is now taking > 5s", tag: "SeeSpaceEZ Plus" },
    { id: "5", title: "Engage Saturn Shuttle Lines for group tours", tag: "Space Travel Partners" },
  ],
  codereview: [
    { id: "6", title: "Register with Mars Ministry of Revenue", tag: "Local Mars Office" },
    { id: "7", title: "Draft network plan for Mars Office", tag: "Local Mars Office" },
  ],
  done: [
    { id: "8", title: "Homepage footer uses inline style", tag: "Large Team Support" },
    { id: "9", title: "Engage JetShuttle SpaceWays for travel", tag: "Space Travel Partners" },
  ],
};

export default function KanbanBoard() {
  const [columns, setColumns] = useState(initialTasks);
  const [search, setSearch] = useState("");
  const [filterTag, setFilterTag] = useState("");

  // ✅ Fetch backend tasks and merge with initial ones
 // ✅ Fetch backend tasks and merge with initial demo
useEffect(() => {
  fetch(API_URL, {
    headers: {
      "Authorization": "Bearer " + localStorage.getItem("access"), // if JWT
      "Content-Type": "application/json",
    },
  })
    .then(res => res.json())
    .then(data => {
      setColumns(prev => {
        const merged = { ...prev }; // start with whatever is in state (demo already loaded)

        data.forEach(task => {
          const status = task.status?.toLowerCase() || "todo";
          if (!merged[status]) merged[status] = [];

          // avoid duplicates
          if (!merged[status].some(t => t.id === `db-${task.id}`)) {
            merged[status].push({
              id: `db-${task.id}`,
              title: task.title,
              tag: task.tag || "",
            });
          }
        });

        return merged;
      });
    })
    .catch(err => console.error("Failed to fetch tasks:", err));
}, []);


  // ✅ Drag & Drop
  const onDragEnd = (result) => {
    const { source, destination } = result;
    if (!destination) return;
    if (source.droppableId === destination.droppableId && source.index === destination.index) return;

    const newColumns = { ...columns };
    const sourceList = Array.from(newColumns[source.droppableId]);
    const [moved] = sourceList.splice(source.index, 1);
    newColumns[source.droppableId] = sourceList;

    const destList = Array.from(newColumns[destination.droppableId]);
    destList.splice(destination.index, 0, moved);
    newColumns[destination.droppableId] = destList;

    setColumns(newColumns);

    // 🔄 Update backend if it’s a DB task
    if (moved.id.startsWith("db-")) {
      const realId = moved.id.replace("db-", "");
      fetch(`${API_URL}${realId}/move/`, {
        method: "POST",
        headers: {
          "Authorization": "Bearer " + localStorage.getItem("access"),
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: destination.droppableId }),
      }).catch(err => console.error("Failed to update backend:", err));
    }
  };

  // ✅ Add task (with backend + local fallback)
const addTask = (colId) => {
  const title = prompt("Enter task title:");
  if (!title) return;
  const tag = prompt("Enter task tag:") || "";

  fetch(API_URL, {
    method: "POST",
    headers: {
      "Authorization": "Bearer " + localStorage.getItem("access"), // JWT
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title, tag, status: colId }),
  })
    .then(res => {
      if (!res.ok) throw new Error("Backend error");
      return res.json();
    })
    .then(newTask => {
      // ✅ Add task from DB
      setColumns(prev => ({
        ...prev,
        [colId]: [
          ...prev[colId],
          { id: `db-${newTask.id}`, title: newTask.title, tag: newTask.tag }
        ],
      }));
    })
    .catch(err => {
      console.warn("Falling back to local task:", err.message);
      // ❌ If backend fails, still add locally
      setColumns(prev => ({
        ...prev,
        [colId]: [
          ...prev[colId],
          { id: `local-${Date.now()}`, title, tag }
        ],
      }));
    });
};

  // ✅ Edit task
  const editTask = (taskId, colId) => {
    const task = columns[colId].find(t => t.id === taskId);
    if (!task) return;

    const newTitle = prompt("Edit task title:", task.title) || task.title;
    const newTag = prompt("Edit task tag:", task.tag) || task.tag;

    if (taskId.startsWith("db-")) {
      const realId = taskId.replace("db-", "");
      fetch(`${API_URL}${realId}/`, {
        method: "PUT",
        headers: {
          "Authorization": "Bearer " + localStorage.getItem("access"),
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title: newTitle, tag: newTag, status: colId }),
      })
        .then(res => res.json())
        .then(updated => {
          setColumns(prev => ({
            ...prev,
            [colId]: prev[colId].map(t =>
              t.id === taskId ? { ...t, title: updated.title, tag: updated.tag || "" } : t
            ),
          }));
        });
    } else {
      // Just update local demo task
      setColumns(prev => ({
        ...prev,
        [colId]: prev[colId].map(t =>
          t.id === taskId ? { ...t, title: newTitle, tag: newTag } : t
        ),
      }));
    }
  };

  // ✅ Delete task
  const deleteTask = (taskId, colId) => {
    if (!window.confirm("Delete this task?")) return;

    if (taskId.startsWith("db-")) {
      const realId = taskId.replace("db-", "");
      fetch(`${API_URL}${realId}/`, {
        method: "DELETE",
        headers: {
          "Authorization": "Bearer " + localStorage.getItem("access"),
        },
      }).then(() => {
        setColumns(prev => ({
          ...prev,
          [colId]: prev[colId].filter(t => t.id !== taskId),
        }));
      });
    } else {
      // Delete local demo task
      setColumns(prev => ({
        ...prev,
        [colId]: prev[colId].filter(t => t.id !== taskId),
      }));
    }
  };

  // ✅ Filter tasks
  const filterTasks = (tasks) =>
    tasks.filter(t => {
      const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase());
      const matchesTag = filterTag ? t.tag.toLowerCase().includes(filterTag.toLowerCase()) : true;
      return matchesSearch && matchesTag;
    });

  return (
    <>
      {/* 🔎 Filter bar */}
      <div className="filter-bar">
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <input
          type="text"
          placeholder="Filter by tag..."
          value={filterTag}
          onChange={(e) => setFilterTag(e.target.value)}
        />
        <button onClick={() => { setSearch(""); setFilterTag(""); }}>Clear</button>
      </div>

      {/* 🗂️ Kanban Board */}
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="kanban-board">
          {Object.entries(columns).map(([colId, tasks]) => (
            <Droppable key={colId} droppableId={colId}>
              {(provided, snapshot) => (
                <div
                  className={`kanban-column ${snapshot.isDraggingOver ? "dragging-over" : ""}`}
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                >
                  <h5>{colId.toUpperCase()} ({filterTasks(tasks).length})</h5>

                  {filterTasks(tasks).map((task, index) => (
                    <Draggable key={task.id} draggableId={task.id} index={index}>
                      {(provided, snapshot) => (
                        <div
                          className={`task-card ${snapshot.isDragging ? "dragging" : ""}`}
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                        >
                          <p>{task.title}</p>
                          {task.tag && <span className="tag">{task.tag}</span>}
                          <div className="task-actions">
                            <button onClick={() => editTask(task.id, colId)}>✏️</button>
                            <button onClick={() => deleteTask(task.id, colId)}>🗑️</button>
                          </div>
                        </div>
                      )}
                    </Draggable>
                  ))}

                  {provided.placeholder}
                  <button className="btn btn-sm btn-primary mt-2" onClick={() => addTask(colId)}>
                    ➕ Add Task
                  </button>
                </div>
              )}
            </Droppable>
          ))}
        </div>
      </DragDropContext>
    </>
  );
}
