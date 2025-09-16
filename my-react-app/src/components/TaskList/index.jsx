import React from "react";
import TaskItem from "../TaskItem";

const TaskList = () => (
  <ul className="task-list">
    <TaskItem text="Task N" />
    <TaskItem text="Task N-1" />
    <TaskItem text="Completed Task N-2" completed />
  </ul>
);

export default TaskList;
