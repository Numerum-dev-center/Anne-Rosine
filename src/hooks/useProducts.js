import { useEffect, useState } from "react";
import api from "../services/api";

function useProducts() {
  const [produits, setProduits] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");

  // Récupérer les produits
  async function recupererProduits() {
    try {
      const reponse = await api.get("/products");
      setProduits(reponse.data);
    } catch (error) {
      setErreur("Impossible de récupérer les produits.");
    } finally {
      setChargement(false);
    }
  }

  // Charger les produits au démarrage
  useEffect(() => {
    recupererProduits();
  }, []);

  // Ajouter un produit
  async function ajouterProduit(nouveauProduit) {
    const reponse = await api.post("/products", nouveauProduit);

    setProduits((anciensProduits) => [
      ...anciensProduits,
      reponse.data
    ]);
  }

  // Modifier un produit
  async function modifierProduit(id, nouvellesDonnees) {
    const reponse = await api.put(
      `/products/${id}`,
      nouvellesDonnees
    );

    setProduits((anciensProduits) =>
      anciensProduits.map((produit) =>
        produit.id === id ? reponse.data : produit
      )
    );
  }

  // Supprimer un produit
  async function supprimerProduit(id) {
    await api.delete(`/products/${id}`);

    setProduits((anciensProduits) =>
      anciensProduits.filter((produit) => produit.id !== id)
    );
  }

  return {
    produits,
    chargement,
    erreur,
    ajouterProduit,
    modifierProduit,
    supprimerProduit
  };
}

export default useProducts;