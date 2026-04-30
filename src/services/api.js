const BASE_URL = "http://localhost:8080/api";

// Função auxiliar para lidar com as respostas
const handleResponse = async (response) => {
  if (!response.ok) {
    if (response.status === 401) {
      throw new Error("Usuário ou senha inválidos.");
    }
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      errorData.message || "Ocorreu um erro na comunicação com o servidor.",
    );
  }

  // Se a resposta for 204 (No Content), não tentamos converter para JSON
  if (response.status === 204) return null;

  return response.json();
};


export const loginRequest = (authHeader) => {
  return fetch('http://localhost:8080/api/auth/me', {
    headers: { 'Authorization': `Basic ${authHeader}` }
  }).then(res => {
    if (!res.ok) throw new Error("Usuário ou senha inválidos");
    return res.json();
  });
};

// Monta o header básico da requisição no servidor
export const createApiService = (entityPath, authHeader) => {
  const url = `${BASE_URL}/${entityPath}`;
  const headers = {
    "Content-Type": "application/json",
    Authorization: `Basic ${authHeader}`,
  };
  

  return {
    getAll: () => fetch(url, { headers }).then(handleResponse),
    getById: (id) => fetch(`${url}/${id}`, { headers }).then(handleResponse),
    create: (data) =>
      fetch(url, {
        method: "POST",
        headers,
        body: JSON.stringify(data),
      }).then(handleResponse),
    update: (id, data) =>
      fetch(`${url}/${id}`, {
        method: "PUT",
        headers,
        body: JSON.stringify(data),
      }).then(handleResponse),
    delete: (id) =>
      fetch(`${url}/${id}`, {
        method: "DELETE",
        headers,
      }).then(handleResponse),
  };
};
