import { useEffect, useState } from "react";
import api from "../services/api";

function useTasks() {
  const [taches, setTaches] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");

  // Récupérer les tâches
  async function recupererTaches() {
    try {
      const reponse = await api.get("/tasks");
      setTaches(reponse.data);
    } catch (error) {
      setErreur("Impossible de récupérer les tâches.");
    } finally {
      setChargement(false);
    }
  }

  useEffect(() => {
    recupererTaches();
  }, []);

  // Ajouter une tâche
  async function ajouterTache(nouvelleTache) {
    const reponse = await api.post("/tasks", nouvelleTache);

    setTaches((anciennesTaches) => [
      ...anciennesTaches,
      reponse.data
    ]);
  }

  // Modifier une tâche
  async function modifierTache(id, nouvellesDonnees) {
    const reponse = await api.put(`/tasks/${id}`, nouvellesDonnees);

    setTaches((anciennesTaches) =>
      anciennesTaches.map((tache) =>
        tache.id === id ? reponse.data : tache
      )
    );
  }

  // Supprimer une tâche
  async function supprimerTache(id) {
    await api.delete(`/tasks/${id}`);

    setTaches((anciennesTaches) =>
      anciennesTaches.filter((tache) => tache.id !== id)
    );
  }

  return {
    taches,
    chargement,
    erreur,
    ajouterTache,
    modifierTache,
    supprimerTache
  };
}

export default useTasks;