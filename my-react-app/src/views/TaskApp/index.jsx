import React, { useState, useEffect } from "react";
import TaskInput from "../../components/TaskInput";
import TaskList from "../../components/TaskList";

const TaskApp = () => {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    document.body.classList.remove("theme-dark", "theme-light");
    document.body.classList.add(`theme-${theme}`);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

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
      <button className="add-btn" style={{ position: "absolute", top: 16, right: 16 }} onClick={toggleTheme}>
        {theme === "dark" ? "🌙" : "☀️"}
      </button>
      <h1 className="title">LISTA DE TAREAS DE GERMÁN</h1>
      <div className="divider" />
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
