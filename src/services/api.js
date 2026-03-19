import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3001/api/v1"
});

// Interceptor para agregar el token a cada petición
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para manejar errores de autenticación
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token inválido o expirado
      localStorage.removeItem("token");
      window.location.reload(); // Recargar para mostrar el login
    }
    return Promise.reject(error);
  }
);

export default API;