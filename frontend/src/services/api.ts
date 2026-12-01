import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Ajout automatique du jeton JWT aux requêtes.
api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem("zoomanager_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;
