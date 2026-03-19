import API from './api';

export const authService = {
  // Registro de usuario
  async signup(username, password) {
    const response = await API.post('/usuario/signup', {
      username,
      password
    });
    return response.data;
  },

  // Login
  async login(username, password) {
    const response = await API.post('/usuario/login', {
      username,
      password
    });
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
    }
    return response.data;
  },

  // Logout
  logout() {
    localStorage.removeItem('token');
  },

  // Verificar si está autenticado
  isAuthenticated() {
    return !!localStorage.getItem('token');
  }
};