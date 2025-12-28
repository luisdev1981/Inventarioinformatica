import axios from 'axios';

// Configuración de axios para conectar con tu backend
const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para manejar errores
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response) {
      console.error('Error del servidor:', error.response.data);
      return Promise.reject(error.response.data);
    } else if (error.request) {
      console.error('Error de conexión:', error.request);
      return Promise.reject({ message: 'Error de conexión con el servidor' });
    } else {
      console.error('Error:', error.message);
      return Promise.reject({ message: 'Error en la solicitud' });
    }
  }
);

export const inventarioService = {
  // ==================== ITEMS DE INVENTARIO ====================
  obtenerInventario: (filtros = {}) => 
    api.get('/inventario', { params: filtros }),
  
  obtenerItemPorId: (id) => 
    api.get(`/inventario/${id}`),
  
  crearItem: (itemData) => 
    api.post('/inventario', itemData),
  
  actualizarItem: (id, itemData) => 
    api.put(`/inventario/${id}`, itemData),
  
  eliminarItem: (id) => 
    api.delete(`/inventario/${id}`),
  
  obtenerEstadisticas: () => 
    api.get('/inventario/estadisticas'),
  
  // ==================== CATEGORÍAS ====================
  obtenerCategorias: () => 
    api.get('/inventario/categorias/listar'),
  
  crearCategoria: (categoriaData) => 
    api.post('/inventario/categorias/crear', categoriaData),
};

export default api;
