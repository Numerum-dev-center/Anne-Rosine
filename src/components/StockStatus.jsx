function StockStatus({ quantity, alertThreshold }) {
  if (quantity === 0) {
    return <span>🔴 Rupture de stock</span>;
  }

  if (quantity <= alertThreshold) {
    return <span>🟠 Stock faible</span>;
  }

  return <span>🟢 En stock</span>;
}

export default StockStatus;