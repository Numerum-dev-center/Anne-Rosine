import { useState } from "react";
import useProducts from "../hooks/useProducts";

function ProductList() {
  const {
    produits,
    chargement,
    erreur,
    ajouterProduit,
    modifierProduit,
    supprimerProduit
  } = useProducts();

  // États du formulaire d'ajout
  const [nom, setNom] = useState("");
  const [categorie, setCategorie] = useState("Alimentation");
  const [quantite, setQuantite] = useState("");
  const [prix, setPrix] = useState("");
  const [seuil, setSeuil] = useState("");

  // États de modification
  const [produitEnModification, setProduitEnModification] = useState(null);

  // Ajouter un produit
  async function handleAjouter(e) {
    e.preventDefault();

    const nouveauProduit = {
      name: nom,
      category: categorie,
      quantity: Number(quantite),
      price: Number(prix),
      alertThreshold: Number(seuil)
    };

    try {
      await ajouterProduit(nouveauProduit);

      setNom("");
      setCategorie("Alimentation");
      setQuantite("");
      setPrix("");
      setSeuil("");

      alert("Produit ajouté avec succès !");
    } catch (error) {
      alert("Erreur lors de l'ajout.");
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

  if (chargement) {
    return <p>Chargement des produits...</p>;
  }

  if (erreur) {
    return <p>{erreur}</p>;
  }

  return (
    <div>
      <h2>Gestion des produits</h2>

      {/* Formulaire d'ajout */}
      <h3>Ajouter un produit</h3>

      <form onSubmit={handleAjouter}>
        <div>
          <label>Nom du produit :</label>
          <input
            type="text"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Catégorie :</label>
          <select
            value={categorie}
            onChange={(e) => setCategorie(e.target.value)}
          >
            <option value="Alimentation">Alimentation</option>
            <option value="Hygiène">Hygiène</option>
            <option value="Vêtements">Vêtements</option>
            <option value="Cosmétiques">Cosmétiques</option>
          </select>
        </div>

        <div>
          <label>Quantité :</label>
          <input
            type="number"
            min="0"
            value={quantite}
            onChange={(e) => setQuantite(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Prix unitaire (FCFA) :</label>
          <input
            type="number"
            min="0"
            value={prix}
            onChange={(e) => setPrix(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Seuil d'alerte :</label>
          <input
            type="number"
            min="0"
            value={seuil}
            onChange={(e) => setSeuil(e.target.value)}
            required
          />
        </div>

        <button type="submit">Ajouter le produit</button>
      </form>

      <hr />

      {/* Liste des produits */}
      <h3>Liste des produits</h3>

      {produits.length === 0 ? (
        <p>Aucun produit disponible.</p>
      ) : (
        produits.map((produit) => (
          <div key={produit.id}>
            <h4>{produit.name}</h4>

            <p>Catégorie : {produit.category}</p>
            <p>Quantité : {produit.quantity}</p>
            <p>Prix : {produit.price} FCFA</p>

            <p>
              Statut : {
                produit.quantity === 0
                  ? "Rupture de stock"
                  : produit.quantity <= produit.alertThreshold
                    ? "Stock faible"
                    : "En stock"
              }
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