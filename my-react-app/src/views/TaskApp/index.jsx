import React from "react";
import TaskInput from "../../components/TaskInput";
import TaskList from "../../components/TaskList";

const TaskApp = () => (
  <div className="app-container">
    <h1 className="title">LISTA DE TAREAS DE GERMÁN</h1>
    <TaskInput />
    <TaskList />
  </div>
);

export default TaskApp;
