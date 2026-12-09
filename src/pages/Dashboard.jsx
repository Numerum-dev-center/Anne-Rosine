import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import ThemeButton from "../components/ThemeButton";
import ProductList from "../components/ProductList";

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { theme } = useTheme();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className={theme}>
      <ThemeButton />

      <h1>StockEasy - Gestion de stock</h1>

      <h2>Bienvenue {user?.name} !</h2>

      <p>
        Gérez facilement vos produits et surveillez votre stock.
      </p>

      <button onClick={handleLogout}>
        Se déconnecter
      </button>

      <hr />

      <ProductList />
    </div>
  );
}

export default Dashboard;