import { useState } from 'react'
import './App.css'

const task = {
  id: "",
  title: "Tâche",
  description: "",
  dueDate: "",
  done: false,
  createdAt: new Date().getDate(),
};

function App() {
  const [tasks, setTasks] = useState([task]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newTask = {
      id: Math.random().toString(36).substr(2, 9), // Génère un ID unique pour chaque tâche
      title,
      description,
      dueDate,
      done: false,
      createdAt: new Date().getDate(),
    };

    setTasks([...tasks, newTask]);
    setTitle("");
    setDescription("");
    setDueDate("");
  };

  const handleDeleteTask = (id: string) => {
    const updatedTasks = tasks.filter(task => task.id !== id);
    setTasks(updatedTasks);
  };

  return (
    <>
      <div>
        <h1>To-Do List</h1>
        <p>Vous avez {tasks.length} tâches à faire</p>
        <div className="main-content">
          <div className="task-list">
            {tasks.map((task) => (
              <div className="task-card" key={task.id}>
                <button className='task-delete-btn' onClick={() => handleDeleteTask(task.id)}>X</button>
                <strong>{task.title}</strong>
                <p>{task.description}</p>
                <p>{task.dueDate === "" ? "" : "A faire pour : " + task.dueDate}</p>
                <p>Status : {task.done ? "Tâche terminée" : "Tâche en cours..."}</p>
                <p>Créer le : {task.createdAt.toString()}</p>
              </div>
            ))}
          </div>
          <div className="task-form">
            <form className="task-add" onSubmit={handleSubmit}>
              <p>Titre</p>
              <input
                type="text"
                placeholder="Titre"
                value={title}
                onChange={e => setTitle(e.target.value)}
                required
              />
              <br />
              <p>Description</p>
              <input
                type="text"
                placeholder="Description"
                value={description}
                onChange={e => setDescription(e.target.value)}
              /> <br />
              <p>Date de début</p>
              <input
                type="date"
                placeholder="Date de début"
                value={dueDate}
                onChange={e => setDueDate(e.target.value)}
              /> <br />
              <button id="submit-button" type="submit" disabled={title.length < 3}>Ajouter une tâche</button>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
