import { useState } from "react";

function AddProduct({ onProductAdded }) {
  const [nom, setNom] = useState("");
  const [categorie, setCategorie] = useState("Alimentation");
  const [quantite, setQuantite] = useState("");
  const [prix, setPrix] = useState("");
  const [seuil, setSeuil] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    const nouveauProduit = {
      name: nom,
      category: categorie,
      quantity: Number(quantite),
      price: Number(prix),
      alertThreshold: Number(seuil)
    };

    try {
      await onProductAdded(nouveauProduit);

      setNom("");
      setCategorie("Alimentation");
      setQuantite("");
      setPrix("");
      setSeuil("");

      alert("Produit ajouté avec succès !");
    } catch (error) {
      alert("Erreur lors de l'ajout du produit.");
    }
  }

  return (
    <div>
      <h3>Ajouter un produit</h3>

      <form onSubmit={handleSubmit}>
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
    </div>
  );
}

export default AddProduct;