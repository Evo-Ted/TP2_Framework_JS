import { useState } from 'react'
import './App.css'

const task = {
  id: "",
  title: "",
  description: "",
  dueDate: "",
  done: false,
  createdAt: new Date().getDate(),
};

function App() {

  const [tasks, setTasks] = useState([task]);

  return (
    <>
      <div>
        <h1>To-Do List</h1>
        <div>
          <p> {tasks[0].title}</p>
          <p> {tasks[0].description}</p>
          <p> {tasks[0].dueDate}</p>
          <p> {tasks[0].done ? "Tâche terminée" : "Tâche en cours"}</p>
          <p> Créer le : {tasks[0].createdAt.toString()}</p>
        </div>
        <div>
          <input type="text" />
          <button>Ajouter une tâche</button>
        </div>
      </div>
    </>
  )
}

export default App
