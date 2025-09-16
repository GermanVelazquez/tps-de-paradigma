

import './App.css'

function App() {
  

  return (
    <>
      <div className="app-container">
      <h1 className="title">LISTA DE TAREAS DE GERMÁN</h1>
      
      <div className="input-container">
        <input type="text" placeholder="Nueva tarea..." />
        <button className="add-btn">ADD</button>
      </div>

      <ul className="task-list">
        <li className="task-item">
          <input type="checkbox" />
          <span>Task N</span>
          <button className="delete-btn">🗑</button>
        </li>
        <li className="task-item">
          <input type="checkbox" />
          <span>Task N-1</span>
          <button className="delete-btn">🗑</button>
        </li>
        <li className="task-item completed">
          <input type="checkbox" defaultChecked />
          <span>Completed Task N-2</span>
          <button className="delete-btn">🗑</button>
        </li>
      </ul>
      </div>
    </>
  )
}

export default App
