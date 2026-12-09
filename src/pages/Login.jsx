import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [erreur, setErreur] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    const connexionReussie = login(email, password);

    if (connexionReussie) {
      navigate("/dashboard");
    } else {
      setErreur("Email ou mot de passe incorrect !");
    }
  }

  return (
    <div>
      <h1>Connexion à TaskFlow</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Email :</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Mot de passe :</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit">Se connecter</button>

        {erreur && <p>{erreur}</p>}
      </form>
    </div>
  );
}

export default Login;