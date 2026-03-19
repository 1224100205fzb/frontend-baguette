import React, { useState, useEffect } from 'react';
import { pedidosService } from '../services/pedidosService';
import { authService } from '../services/authService';

function ListaPedidos() {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtro, setFiltro] = useState('');
  const [nuevoPedido, setNuevoPedido] = useState({
    nombre: '',
    telefono: '',
    direccion: '',
    fecha_solicitud: '',
    fecha_envio: '',
    total: '',
    pagado: ['NO PAGADO'],
    comentario: ''
  });

  useEffect(() => {
    cargarPedidos();
  }, []);

  const cargarPedidos = async () => {
    try {
      setLoading(true);
      const data = await pedidosService.getAll();
      setPedidos(data);
    } catch (error) {
      console.error('Error cargando pedidos:', error);
    } finally {
      setLoading(false);
    }
  };

  const buscarPorNombre = async () => {
    try {
      const data = await pedidosService.getAll({ nombre: filtro });
      setPedidos(data);
    } catch (error) {
      console.error('Error buscando:', error);
    }
  };

  const crearPedido = async (e) => {
    e.preventDefault();
    try {
      await pedidosService.create(nuevoPedido);
      alert('Pedido creado exitosamente');
      cargarPedidos();
      // Limpiar formulario
      setNuevoPedido({
        nombre: '',
        telefono: '',
        direccion: '',
        fecha_solicitud: '',
        fecha_envio: '',
        total: '',
        pagado: ['NO PAGADO'],
        comentario: ''
      });
    } catch (error) {
      console.error('Error creando pedido:', error);
      alert('Error al crear pedido');
    }
  };

  const eliminarPedido = async (id) => {
    if (window.confirm('¿Eliminar pedido?')) {
      try {
        await pedidosService.delete(id);
        cargarPedidos();
      } catch (error) {
        console.error('Error eliminando:', error);
      }
    }
  };

  const handleLogout = () => {
    authService.logout();
    window.location.reload();
  };

  if (loading) return <div>Cargando...</div>;

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <h2>Lista de Pedidos</h2>
        <button onClick={handleLogout}>Cerrar Sesión</button>
      </div>

      {/* Filtros */}
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Buscar por nombre"
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
          style={{ padding: '8px', marginRight: '10px' }}
        />
        <button onClick={buscarPorNombre}>Buscar</button>
        <button onClick={cargarPedidos} style={{ marginLeft: '10px' }}>
          Limpiar filtros
        </button>
      </div>

      {/* Formulario nuevo pedido */}
      <div style={{ marginBottom: '30px', padding: '20px', border: '1px solid #ccc' }}>
        <h3>Nuevo Pedido</h3>
        <form onSubmit={crearPedido}>
          <input
            type="text"
            placeholder="Nombre"
            value={nuevoPedido.nombre}
            onChange={(e) => setNuevoPedido({...nuevoPedido, nombre: e.target.value})}
            required
            style={{ display: 'block', width: '100%', marginBottom: '10px', padding: '8px' }}
          />
          <input
            type="text"
            placeholder="Teléfono"
            value={nuevoPedido.telefono}
            onChange={(e) => setNuevoPedido({...nuevoPedido, telefono: e.target.value})}
            required
            style={{ display: 'block', width: '100%', marginBottom: '10px', padding: '8px' }}
          />
          <input
            type="text"
            placeholder="Dirección"
            value={nuevoPedido.direccion}
            onChange={(e) => setNuevoPedido({...nuevoPedido, direccion: e.target.value})}
            required
            style={{ display: 'block', width: '100%', marginBottom: '10px', padding: '8px' }}
          />
          <input
            type="date"
            placeholder="Fecha Solicitud"
            value={nuevoPedido.fecha_solicitud}
            onChange={(e) => setNuevoPedido({...nuevoPedido, fecha_solicitud: e.target.value})}
            required
            style={{ display: 'block', width: '100%', marginBottom: '10px', padding: '8px' }}
          />
          <input
            type="date"
            placeholder="Fecha Envío"
            value={nuevoPedido.fecha_envio}
            onChange={(e) => setNuevoPedido({...nuevoPedido, fecha_envio: e.target.value})}
            required
            style={{ display: 'block', width: '100%', marginBottom: '10px', padding: '8px' }}
          />
          <input
            type="number"
            placeholder="Total"
            value={nuevoPedido.total}
            onChange={(e) => setNuevoPedido({...nuevoPedido, total: e.target.value})}
            required
            style={{ display: 'block', width: '100%', marginBottom: '10px', padding: '8px' }}
          />
          <textarea
            placeholder="Comentario"
            value={nuevoPedido.comentario}
            onChange={(e) => setNuevoPedido({...nuevoPedido, comentario: e.target.value})}
            style={{ display: 'block', width: '100%', marginBottom: '10px', padding: '8px' }}
          />
          <button type="submit" style={{ padding: '10px 20px' }}>
            Crear Pedido
          </button>
        </form>
      </div>

      {/* Lista de pedidos */}
      <div>
        {pedidos.length === 0 ? (
          <p>No hay pedidos</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#f0f0f0' }}>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Nombre</th>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Teléfono</th>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Total</th>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Estado</th>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {pedidos.map((pedido) => (
                <tr key={pedido._id}>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{pedido.nombre}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{pedido.telefono}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>${pedido.total}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                    {pedido.pagado?.join(', ')}
                  </td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                    <button onClick={() => eliminarPedido(pedido._id)}>
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default ListaPedidos;