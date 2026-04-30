// src/App.jsx
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import ProductList from "./components/ProductList";
import ProductForm from "./components/ProductForm";
import "./index.css"; // Importante importar o CSS aqui

function Navigation() {
  const { isAuthenticated, logout, user } = useAuth();
  
  if (!isAuthenticated) return null;
  
  return (
    <nav>
      <div>
        <Link to="/" className="btn-link">Produtos</Link>
      </div>
      <div>
        <span>Olá, <strong>{user?.username}</strong></span> 
        
        <button onClick={logout} className="btn-danger">Sair</button>
      </div>
    </nav>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navigation />
        <div className="container">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <ProductList />
                </ProtectedRoute>
              }
            />
            <Route
              path="/add"
              element={
                <ProtectedRoute>
                  <ProductForm />
                </ProtectedRoute>
              }
            />
            <Route
              path="/edit/:id"
              element={
                <ProtectedRoute>
                  <ProductForm />
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
