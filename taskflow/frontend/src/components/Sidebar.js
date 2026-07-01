import React from "react";

export default function Sidebar({ onAddItem, onSelectPage }) {
  return (
    <div className="sidebar">
      <h4 className="sidebar-title">TaskFlow</h4>
      <ul className="sidebar-menu">
        {/* ✅ Board */}
        <li onClick={() => onSelectPage("board")} className="clickable">
          Board
        </li>

        {/* ✅ Add Item */}
        <li>
          <button onClick={() => onAddItem("todo")} className="add-item-btn">
            + Add Item
          </button>
        </li>

        {/* ✅ Analytics */}
        <li onClick={() => onSelectPage("analytics")} className="clickable">
          Analytics
        </li>
      </ul>
    </div>
  );
}
