import React, { createContext, useState, useContext, useCallback } from 'react';
import { inventarioService } from '../services/api';

const InventarioContext = createContext();

export const useInventario = () => {
  const context = useContext(InventarioContext);
  if (!context) {
    throw new Error('useInventario debe ser usado dentro de InventarioProvider');
  }
  return context;
};

export const InventarioProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [estadisticas, setEstadisticas] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Obtener inventario
  const obtenerInventario = useCallback(async (filtros = {}) => {
    setLoading(true);
    setError(null);
    try {
      const response = await inventarioService.obtenerInventario(filtros);
      setItems(response.data || []);
      return response.data || [];
    } catch (err) {
      setError(err.message || 'Error al cargar el inventario');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  // Obtener categorías
  const obtenerCategorias = useCallback(async () => {
    try {
      const response = await inventarioService.obtenerCategorias();
      setCategorias(response.data || []);
      return response.data || [];
    } catch (err) {
      setError(err.message || 'Error al cargar categorías');
      return [];
    }
  }, []);

  // Obtener estadísticas
  const obtenerEstadisticas = useCallback(async () => {
    try {
      const response = await inventarioService.obtenerEstadisticas();
      setEstadisticas(response.data || null);
      return response.data;
    } catch (err) {
      setError(err.message || 'Error al cargar estadísticas');
      return null;
    }
  }, []);

  // Crear item
  const crearItem = async (itemData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await inventarioService.crearItem(itemData);
      await obtenerInventario(); // Refrescar lista
      return response;
    } catch (err) {
      setError(err.message || 'Error al crear item');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Actualizar item
  const actualizarItem = async (id, itemData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await inventarioService.actualizarItem(id, itemData);
      await obtenerInventario(); // Refrescar lista
      return response;
    } catch (err) {
      setError(err.message || 'Error al actualizar item');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Eliminar item
  const eliminarItem = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const response = await inventarioService.eliminarItem(id);
      await obtenerInventario(); // Refrescar lista
      return response;
    } catch (err) {
      setError(err.message || 'Error al eliminar item');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Crear categoría
  const crearCategoria = async (categoriaData) => {
    try {
      const response = await inventarioService.crearCategoria(categoriaData);
      await obtenerCategorias(); // Refrescar lista
      return response;
    } catch (err) {
      setError(err.message || 'Error al crear categoría');
      throw err;
    }
  };

  const value = {
    items,
    categorias,
    estadisticas,
    loading,
    error,
    obtenerInventario,
    obtenerCategorias,
    obtenerEstadisticas,
    crearItem,
    actualizarItem,
    eliminarItem,
    crearCategoria,
    setError,
  };

  return (
    <InventarioContext.Provider value={value}>
      {children}
    </InventarioContext.Provider>
  );
};
