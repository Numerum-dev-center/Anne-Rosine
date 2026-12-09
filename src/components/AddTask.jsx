import { useState } from "react";

function AddTask({ onTaskAdded }) {
  const [titre, setTitre] = useState("");
  const [description, setDescription] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    const nouvelleTache = {
      title: titre,
      description: description,
      completed: false
    };

    try {
      await onTaskAdded(nouvelleTache);

      setTitre("");
      setDescription("");

      alert("Tâche ajoutée avec succès !");
    } catch (error) {
      alert("Erreur lors de l'ajout de la tâche.");
    }
  }

  return (
    <div>
      <h2>Ajouter une tâche</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Titre :</label>
          <input
            type="text"
            value={titre}
            onChange={(e) => setTitre(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Description :</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        <button type="submit">Ajouter</button>
      </form>
    </div>
  );
}

export default AddTask;