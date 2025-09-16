import React, { useState } from "react";
import TaskInput from "../../components/TaskInput";
import TaskList from "../../components/TaskList";

const TaskApp = () => {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  const handleInputChange = (e) => setInput(e.target.value);

  const handleAddTask = () => {
    if (input.trim() === "") return;
    setTasks([{ text: input, completed: false, id: Date.now() }, ...tasks]);
    setInput("");
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const handleToggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <div className="app-container">
      <h1 className="title">LISTA DE TAREAS DE GERMÁN</h1>
      <TaskInput
        value={input}
        onChange={handleInputChange}
        onAdd={handleAddTask}
      />
      <TaskList
        tasks={tasks}
        onDelete={handleDeleteTask}
        onToggle={handleToggleTask}
      />
      {tasks.length === 0 && (
        <p className="no-tasks">No hay tareas en la lista.</p>
      )}
    </div>
  );
};

export default TaskApp;
