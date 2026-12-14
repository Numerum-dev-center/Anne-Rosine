function StockStats({ produits }) {
  const totalProduits = produits.length;

  const produitsEnRupture = produits.filter(
    (produit) => produit.quantity === 0
  ).length;

  const produitsEnStockFaible = produits.filter(
    (produit) =>
      produit.quantity > 0 &&
      produit.quantity <= produit.alertThreshold
  ).length;

  const produitsEnStock = produits.filter(
    (produit) =>
      produit.quantity > produit.alertThreshold
  ).length;

  return (
    <div>
      <h2>Statistiques du stock</h2>

      <div>
        <h3>Total des produits</h3>
        <p>{totalProduits}</p>
      </div>

      <div>
        <h3>Produits en stock</h3>
        <p>{produitsEnStock}</p>
      </div>

      <div>
        <h3>Stock faible</h3>
        <p>{produitsEnStockFaible}</p>
      </div>

      <div>
        <h3>Produits en rupture</h3>
        <p>{produitsEnRupture}</p>
      </div>
    </div>
  );
}

export default StockStats;