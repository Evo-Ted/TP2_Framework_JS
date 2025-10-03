import { useState , useEffect } from 'react'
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
  }

  return (
    <>
      <div>
        <h1>To-Do List</h1>
        <p>Vous avez {tasks.length} tâches à faire</p>
        <div className="task-card">
          <ul className="task-list">
            {tasks.map((task) => (
              <li key={task.id}>
                <button onClick={() => handleDeleteTask(task.id)}>Supprimer</button>
                <strong>{task.title}</strong>
                <p>{task.description}</p>
                <p>{task.dueDate === "" ? "" : "A faire pour : " + task.dueDate}</p>
                <p>Status : {task.done ? "Tâche terminée" : "Tâche en cours..."}</p>
                <p>Créer le : {task.createdAt.toString()}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <form onSubmit={handleSubmit}>
            <h2>Ajouter une tâche</h2>
            <input
              type="text"
              placeholder="Titre"
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
            /> <br />
            <input
              type="text"
              placeholder="Description"
              value={description}
              onChange={e => setDescription(e.target.value)}
            /> <br />
            <input
              type="date"
              placeholder="Date de début"
              value={dueDate}
              onChange={e => setDueDate(e.target.value)}
            /> <br />
            <button type="submit">Ajouter une tâche</button>
          </form>
        </div>
      </div>
    </>
  )
}

export default App
