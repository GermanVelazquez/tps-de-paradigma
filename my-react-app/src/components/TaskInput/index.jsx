import React from "react";

const TaskInput = ({ value, onChange, onAdd }) => (
  <div className="input-container">
    <input
      type="text"
      placeholder="Nueva tarea..."
      value={value}
      onChange={onChange}
      onKeyDown={e => e.key === 'Enter' && onAdd()}
    />
    <button className="add-btn" onClick={onAdd}>ADD</button>
  </div>
);

export default TaskInput;
