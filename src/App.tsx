import { useState, useEffect } from 'react'
import './App.css'

// Définition du type Task et de ses propriétés
type Task = {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  done: boolean;
  createdAt: string;
};

// Composant principal de l'application
function App() {
  // Récupération des tâches depuis le localStorage ou initialisation à une liste vide si aucune tâche n'est trouvée
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });
  // États pour les champs du formulaire
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");

  // Sauvegarde des tâches dans le localStorage à chaque modification de la liste des tâches
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Gestion de la soumission du formulaire pour ajouter une nouvelle tâche
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newTask = {
      id: Math.random().toString(36).substr(2, 9), // Génère un ID unique pour chaque tâche
      title,
      description,
      dueDate,
      done: false,
      createdAt: new Date().toLocaleDateString(),
    };
    // Ajout de la nouvelle tâche à la liste des tâches
    setTasks([...tasks, newTask]);
    setTitle("");
    setDescription("");
    setDueDate("");
  };

  // Gestion de la suppression d'une tâche avec une confirmation
  const handleDeleteTask = (id: string) => {
    if (window.confirm("Voulez-vous vraiment supprimer cette tâche ?")) {
      const updatedTasks = tasks.filter((task: { id: string; }) => task.id !== id);
      setTasks(updatedTasks);
    }
  };
  // Gestion du statut d'une tâche (terminée ou en cours)
  const handleToggleDone = (id: string) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, done: !task.done } : task
    ));
  };

  // Rendu du composant vers le Viewer
  return (
    <>
      <div>
        <h1>To-Do List</h1> 
        <p className="ptitTitre">
          {/* Affichage du nombre de tâches restantes à faire */}
          {tasks.filter(task => !task.done).length === 0
            ? "Vous n'avez pas de tâche à faire"
            : "Vous avez " + tasks.filter(task => !task.done).length + " tâche(s) à faire"}
        </p>
        <div className="main-content">
          {/* Affichage de la liste des tâches */}
          <div className="task-list" style={tasks.length === 0 ? { display: 'none' } : {}}>
            {tasks.map((task) => (
              <div className="task-card" key={task.id}>
                <button className='task-delete-btn' onClick={() => handleDeleteTask(task.id)}>X</button>
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => handleToggleDone(task.id)}
                  style={{ marginRight: "0.5em" }}
                />
                <strong>{task.title}</strong>
                <p>{task.description}</p>
                <p>{task.dueDate === "" ? "Aucune échéance" : "A faire pour : " + task.dueDate}</p>
                <p>Status : {task.done ? "Tâche terminée ✅" : "Tâche en cours..."}</p>
                <p>Créer le : {task.createdAt.toString()}</p>
              </div>
            ))}
          </div>
          <div className="task-form">
            {/* Formulaire d'ajout de tâche */}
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
              {/* Bouton d'ajout qui se désactive si le titre est trop court ou si la date est dans le passé */}
              <button id="submit-button" type="submit" disabled={title.length < 3 || dueDate < new Date().toISOString().split("T")[0] && !dueDate === false}>Ajouter une tâche</button>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
