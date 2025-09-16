import React from "react";

const TaskItem = ({ text, completed }) => (
  <li className={`task-item${completed ? " completed" : ""}`}>
    <input type="checkbox" defaultChecked={completed} />
    <span>{text}</span>
    <button className="delete-btn">🗑</button>
  </li>
);

export default TaskItem;
