// src/components/HeaderBar.js
import React from "react";

function HeaderBar() {
  return (
    <div className="header-bar">
      <h3>Board</h3>
      <div className="header-actions">
        <input
          type="text"
         className="search-box"
         placeholder="Quick Filters"
        />
        <button className="btn btn-light">Release</button>
      </div>
    </div>
  );
}

export default HeaderBar;
