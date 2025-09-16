import React from "react";

const TaskItem = ({ text, completed, onDelete, onToggle }) => (
  <li className={`task-item${completed ? " completed" : ""}`}>
    <input type="checkbox" checked={completed} onChange={onToggle} />
    <span style={{ textDecoration: completed ? "line-through" : "none" }}>{text}</span>
    <button className="delete-btn" onClick={onDelete}>🗑</button>
  </li>
);

export default TaskItem;
