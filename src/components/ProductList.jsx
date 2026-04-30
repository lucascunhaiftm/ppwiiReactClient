// src/components/ProductList.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { createApiService } from "../services/api";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // 1. Pegamos o usuário logado do contexto
  const { user } = useAuth();

  // 2. Criamos o serviço apontando para a entidade "products" e passando as credenciais
  const productService = createApiService("products", user.authHeader);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      // 3. Usamos o novo serviço para buscar os dados (método getAll)
      const data = await productService.getAll();
      setProducts(data);
    } catch (error) {
      console.error("Erro ao carregar produtos:", error);
      alert("Falha ao buscar produtos.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Tem certeza que deseja excluir este produto?")) {
      try {
        // 4. Usamos o novo serviço para deletar
        await productService.delete(id);
        setProducts(products.filter((product) => product.id !== id));
      } catch (error) {
        console.error("Erro ao excluir:", error);
      }
    }
  };

  if (loading) return <p>Carregando produtos...</p>;

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <h2>Meus Produtos</h2>
        <Link
          to="/add"
          className="btn-primary"
          style={{ textDecoration: "none" }}
        >
          + Novo Produto
        </Link>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Nome</th>
              <th>Preço</th>
              <th>Estoque</th>
              <th style={{ textAlign: "right" }}>Ações</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>
                  <strong>{product.name}</strong>
                  <br />
                  <small style={{ color: "#64748b" }}>
                    {product.description}
                  </small>
                </td>
                <td>R$ {product.price.toFixed(2)}</td>
                <td>{product.stock} un.</td>
                <td style={{ textAlign: "right" }}>
                  <Link
                    to={`/edit/${product.id}`}
                    style={{ marginRight: "10px", color: "#2563eb" }}
                  >
                    Editar
                  </Link>
                  <button
                    onClick={() => handleDelete(product.id)}
                    className="btn-danger"
                    style={{ padding: "5px 10px" }}
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
