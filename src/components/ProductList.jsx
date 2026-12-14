import { useState } from "react";
import useProducts from "../hooks/useProducts";
import AddProduct from "./AddProduct";
import StockStatus from "./StockStatus";

function ProductList() {
  const {
    produits,
    chargement,
    erreur,
    ajouterProduit,
    modifierProduit,
    supprimerProduit
  } = useProducts();

  // États de recherche et de filtrage
  const [recherche, setRecherche] = useState("");
  const [categorieFiltre, setCategorieFiltre] = useState("Toutes");

  // Filtrer les produits selon le nom et la catégorie
  const produitsFiltres = produits.filter((produit) => {
    const correspondRecherche = produit.name
      .toLowerCase()
      .includes(recherche.toLowerCase());

    const correspondCategorie =
      categorieFiltre === "Toutes" ||
      produit.category === categorieFiltre;

    return correspondRecherche && correspondCategorie;
  });

  // Modifier la quantité d'un produit
  async function handleModifier(produit) {
    const nouvelleQuantite = window.prompt(
      "Nouvelle quantité :",
      produit.quantity
    );

    if (
      nouvelleQuantite === null ||
      nouvelleQuantite.trim() === "" ||
      !Number.isFinite(Number(nouvelleQuantite)) ||
      Number(nouvelleQuantite) < 0
    ) {
      return;
    }

    try {
      await modifierProduit(produit.id, {
        ...produit,
        quantity: Number(nouvelleQuantite)
      });

      alert("Produit modifié avec succès !");
    } catch (error) {
      alert("Erreur lors de la modification.");
    }
  }

  // Supprimer un produit
  async function handleSupprimer(id) {
    const confirmation = window.confirm(
      "Voulez-vous vraiment supprimer ce produit ?"
    );

    if (confirmation) {
      try {
        await supprimerProduit(id);
        alert("Produit supprimé avec succès !");
      } catch (error) {
        alert("Erreur lors de la suppression.");
      }
    }
  }

  if (chargement) {
    return <p>Chargement des produits...</p>;
  }

  if (erreur) {
    return <p>{erreur}</p>;
  }

  return (
    <div>
      <h2>Gestion des produits</h2>

      <AddProduct onProductAdded={ajouterProduit} />

      <hr />

      <h3>Liste des produits</h3>

      {/* Barre de recherche */}
      <div>
        <input
          type="text"
          placeholder="Rechercher un produit..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />

        {/* Filtre par catégorie */}
        <select
          value={categorieFiltre}
          onChange={(e) => setCategorieFiltre(e.target.value)}
        >
          <option value="Toutes">Toutes les catégories</option>
          <option value="Alimentation">Alimentation</option>
          <option value="Hygiène">Hygiène</option>
          <option value="Vêtements">Vêtements</option>
          <option value="Cosmétiques">Cosmétiques</option>
        </select>
      </div>

      <hr />

      {/* Affichage des produits filtrés */}
      {produitsFiltres.length === 0 ? (
        <p>Aucun produit trouvé.</p>
      ) : (
        produitsFiltres.map((produit) => (
          <div key={produit.id}>
            <h4>{produit.name}</h4>

            <p>Catégorie : {produit.category}</p>

            <p>Quantité : {produit.quantity}</p>

            <p>Prix : {produit.price} FCFA</p>

            <p>
              Statut :{" "}
              <StockStatus
                quantity={produit.quantity}
                alertThreshold={produit.alertThreshold}
              />
            </p>

            <button onClick={() => handleModifier(produit)}>
              Modifier la quantité
            </button>

            <button onClick={() => handleSupprimer(produit.id)}>
              Supprimer
            </button>

            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default ProductList;