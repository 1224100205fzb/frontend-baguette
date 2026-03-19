import API from './api';

export const pedidosService = {
  // Obtener todos los pedidos
  async getAll(filtros = {}) {
    const params = new URLSearchParams(filtros).toString();
    const url = params ? `/pedidos?${params}` : '/pedidos';
    const response = await API.get(url);
    return response.data;
  },

  // Obtener un pedido por ID
  async getById(id) {
    const response = await API.get(`/pedidos/${id}`);
    return response.data;
  },

  // Crear un pedido
  async create(pedido) {
    const response = await API.post('/pedidos', pedido);
    return response.data;
  },

  // Actualizar un pedido
  async update(id, pedido) {
    const response = await API.patch(`/pedidos/${id}`, pedido);
    return response.data;
  },

  // Eliminar un pedido
  async delete(id) {
    await API.delete(`/pedidos/${id}`);
  }
};