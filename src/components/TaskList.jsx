import { useState } from "react";
import AddTask from "./AddTask";
import useTasks from "../hooks/useTasks";

function TaskList() {
  // Utiliser notre Custom Hook
  const {
    taches,
    chargement,
    erreur,
    ajouterTache,
    modifierTache,
    supprimerTache
  } = useTasks();

  // États pour la modification
  const [tacheEnModification, setTacheEnModification] = useState(null);
  const [nouveauTitre, setNouveauTitre] = useState("");
  const [nouvelleDescription, setNouvelleDescription] = useState("");

  // Afficher le chargement
  if (chargement) {
    return <p>Chargement des tâches...</p>;
  }

  // Afficher les erreurs
  if (erreur) {
    return <p>{erreur}</p>;
  }

  return (
    <div>
      <h2>Mes tâches</h2>

      {/* Ajouter une tâche */}
      <AddTask onTaskAdded={ajouterTache} />

      {/* Afficher les tâches */}
      {taches.length === 0 ? (
        <p>Aucune tâche disponible.</p>
      ) : (
        taches.map((tache) => (
          <div key={tache.id}>
            <h3>{tache.title}</h3>
            <p>{tache.description}</p>

            <p>
              Statut : {tache.completed ? "Terminée" : "En cours"}
            </p>

            {/* Modifier */}
            <button
              onClick={() => {
                setTacheEnModification(tache.id);
                setNouveauTitre(tache.title);
                setNouvelleDescription(tache.description);
              }}
            >
              Modifier
            </button>

            {/* Supprimer */}
            <button
              onClick={async () => {
                const confirmation = window.confirm(
                  "Voulez-vous vraiment supprimer cette tâche ?"
                );

                if (confirmation) {
                  try {
                    await supprimerTache(tache.id);
                    alert("Tâche supprimée avec succès !");
                  } catch (error) {
                    alert("Erreur lors de la suppression.");
                  }
                }
              }}
            >
              Supprimer
            </button>

            {/* Formulaire de modification */}
            {tacheEnModification === tache.id && (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();

                  try {
                    await modifierTache(tache.id, {
                      ...tache,
                      title: nouveauTitre,
                      description: nouvelleDescription
                    });

                    setTacheEnModification(null);
                    alert("Tâche modifiée avec succès !");
                  } catch (error) {
                    alert("Erreur lors de la modification.");
                  }
                }}
              >
                <div>
                  <label>Nouveau titre :</label>
                  <input
                    type="text"
                    value={nouveauTitre}
                    onChange={(e) => setNouveauTitre(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label>Nouvelle description :</label>
                  <textarea
                    value={nouvelleDescription}
                    onChange={(e) =>
                      setNouvelleDescription(e.target.value)
                    }
                    required
                  />
                </div>

                <button type="submit">Enregistrer</button>

                <button
                  type="button"
                  onClick={() => setTacheEnModification(null)}
                >
                  Annuler
                </button>
              </form>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default TaskList;