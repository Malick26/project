import axios from "axios";

const API_URL = "http://localhost:8000/api/auth";

const authApi = {
  // Connexion → ne pas ajouter manuellement d'entête, axios le gère
  login: (data) => axios.post(`${API_URL}/jwt/create/`, data),

  // Inscription
  register: (data) => axios.post(`${API_URL}/users/`, data),

  // Récupérer l'utilisateur connecté → on ajoute le token directement ici
  getUser: () => {
    const token = localStorage.getItem("access");
    return axios.get(`${API_URL}/users/me/`, {
      headers: {
        Authorization: token ? `Bearer ${token}` : "",
      },
    });
  },
};

export default authApi;
