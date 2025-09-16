import React from "react";
import TaskItem from "../TaskItem";

const TaskList = ({ tasks, onDelete, onToggle }) => (
  <ul className="task-list">
    {tasks.map((task) => (
      <TaskItem
        key={task.id}
        text={task.text}
        completed={task.completed}
        onDelete={() => onDelete(task.id)}
        onToggle={() => onToggle(task.id)}
      />
    ))}
  </ul>
);

export default TaskList;
