// src/components/ProductForm.jsx
import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { createApiService } from "../services/api";

export default function ProductForm() {
  const navigate = useNavigate();
  const { id } = useParams();

  // 1. Pegamos o usuário logado
  const { user } = useAuth();

  // 2. Criamos o serviço para "products"
  const productService = createApiService("products", user.authHeader);

  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
  });

  useEffect(() => {
    if (id) {
      // 3. Usamos getById em vez do antigo api.getProductById
      productService.getById(id).then((data) => setProduct(data));
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const productData = {
      ...product,
      price: parseFloat(product.price),
      stock: parseInt(product.stock, 10),
    };

    try {
      if (id) {
        // 4. Usamos update
        await productService.update(id, productData);
      } else {
        // 5. Usamos create
        await productService.create(productData);
      }
      navigate("/");
    } catch (error) {
      console.error("Erro ao salvar produto:", error);
      alert("Erro ao salvar. Verifique os dados.");
    }
  };

  return (
    <div>
      <h2>{id ? "Editar Produto" : "Novo Produto"}</h2>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          maxWidth: "300px",
          gap: "10px",
        }}
      >
        <label>Nome (mín. 3 caracteres):</label>
        <input
          type="text"
          name="name"
          value={product.name}
          onChange={handleChange}
          required
          minLength="3"
        />

        <label>Descrição:</label>
        <input
          type="text"
          name="description"
          value={product.description}
          onChange={handleChange}
        />

        <label>Preço:</label>
        <input
          type="number"
          name="price"
          step="0.01"
          value={product.price}
          onChange={handleChange}
          required
        />

        <label>Estoque (mín. 0):</label>
        <input
          type="number"
          name="stock"
          min="0"
          value={product.stock}
          onChange={handleChange}
          required
        />

        <button type="submit">Salvar</button>
      </form>
      <br />
      <Link to="/">Voltar para a Lista</Link>
    </div>
  );
}
