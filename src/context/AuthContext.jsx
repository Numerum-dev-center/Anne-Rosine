import { createContext, useContext, useState } from "react";

// 1. Création du contexte
const AuthContext = createContext();

// 2. Création du fournisseur
export function AuthProvider({ children }) {

  const [user, setUser] = useState(() => {
    const utilisateurEnregistre = localStorage.getItem("user");
    return utilisateurEnregistre
      ? JSON.parse(utilisateurEnregistre)
      : null;
  });

  // 3. Fonction de connexion
  function login(email, password) {
    if (email === "admin@taskflow.com" && password === "123456") {
      const utilisateur = {
        email: email,
        name: "Administrateur"
      };

      setUser(utilisateur);
      localStorage.setItem("user", JSON.stringify(utilisateur));

      return true;
    }

    return false;
  }

  // 4. Fonction de déconnexion
  function logout() {
    setUser(null);
    localStorage.removeItem("user");
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// 5. Hook personnalisé
export function useAuth() {
  return useContext(AuthContext);
}