// src/components/AddItemModal.js
import React, { useState } from "react";

function AddItemModal({ onClose, onAdd }) {
  const [title, setTitle] = useState("");
  const [tag, setTag] = useState("");
  const [column, setColumn] = useState("todo");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim()) {
      onAdd(column, title, tag);
      onClose();
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-box">
        <h4>Add Task</h4>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Tag"
            value={tag}
            onChange={(e) => setTag(e.target.value)}
          />
          <select value={column} onChange={(e) => setColumn(e.target.value)}>
            <option value="todo">To Do</option>
            <option value="inprogress">In Progress</option>
            <option value="codereview">Code Review</option>
            <option value="done">Done</option>
          </select>
          <div className="modal-actions">
            <button type="submit" className="btn btn-primary">Add</button>
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddItemModal;
