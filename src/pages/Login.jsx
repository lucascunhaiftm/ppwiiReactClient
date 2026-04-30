// src/pages/Login.jsx
import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { createApiService } from "../services/api";
import { loginRequest } from "../services/api";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(""); // Estado para a mensagem de erro
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
  e.preventDefault();
  setError("");
  setLoading(true);

  const authHeader = btoa(`${username}:${password}`);

  try {
    // Busca os dados (roles, username) do endpoint /me
    const responseData = await loginRequest(authHeader); 
    
    // Cria o objeto completo
    const userData = { ...responseData, authHeader };

    login(userData); 
    
    navigate("/");
  } catch (err) {
    setError("Usuário ou senha inválidos.");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="card">
      <h2 style={{ textAlign: "center", marginTop: 0 }}>Entrar no Sistema</h2>
      {error && <div className="error-alert">{error}</div>}

      <form onSubmit={handleLogin}>
        <div className="form-group">
          <label>Usuário</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Senha</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button
          type="submit"
          className="btn-primary"
          style={{ width: "100%", justifyContent: "center" }}
          disabled={loading}
        >
          {loading ? "Aguarde..." : "Entrar"}
        </button>
      </form>
    </div>
  );
}
