import React, { createContext, useState, useContext, useCallback, useRef } from 'react';
import { inventarioService } from '../services/api';

const InventarioContext = createContext();

export const useInventario = () => {
  const context = useContext(InventarioContext);
  if (!context) {
    throw new Error('useInventario debe usarse dentro de InventarioProvider');
  }
  return context;
};

export const InventarioProvider = ({ children }) => {
  const renderCount = useRef(0);
  const [items, setItems] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [estadisticas, setEstadisticas] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Función DEBUG - ¡ESTA DEBE SER EXPORTADA!
  const debugEstado = useCallback(() => {
    console.log('🔍 [ESTADO ACTUAL]', {
      render: renderCount.current++,
      itemsCount: items.length,
      items: items.map(i => ({ id: i._id?.substring(0, 8), nombre: i.nombre })),
      loading,
      error
    });
  }, [items, loading, error]);

  // Obtener inventario
  const obtenerInventario = useCallback(async (filtros = {}) => {
    console.log('🔄 [obtenerInventario] Iniciando...');
    setLoading(true);
    setError(null);
    
    try {
      const response = await inventarioService.obtenerInventario(filtros);
      console.log('📥 [obtenerInventario] Respuesta recibida:', response.success);

      if (response.success && Array.isArray(response.data)) {
        setItems([...response.data]);
        console.log('✅ [obtenerInventario] Actualizado:', response.data.length, 'items');
      } else {
        console.warn('⚠️ Respuesta inesperada');
        setItems([]);
      }
      
      return response.data || [];
    } catch (err) {
      console.error('❌ Error:', err);
      setError(err.message || 'Error al cargar inventario');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  // Obtener categorías
  const obtenerCategorias = useCallback(async () => {
    try {
      const response = await inventarioService.obtenerCategorias();
      if (response.success && Array.isArray(response.data)) {
        setCategorias([...response.data]);
      }
      return response.data || [];
    } catch (err) {
      console.error('Error obteniendo categorías:', err);
      return [];
    }
  }, []);

  // Crear item
  const crearItem = async (itemData) => {
    console.log('🆕 [crearItem] Iniciando...');
    setLoading(true);
    setError(null);
    
    try {
      const response = await inventarioService.crearItem(itemData);
      console.log('✅ [crearItem] Backend respondió:', response.success);
      
      if (response.success && response.data) {
        // Actualizar estado inmediatamente
        setItems(prev => [...prev, response.data]);
        // Y recargar todo para asegurar
        setTimeout(async () => {
          await obtenerInventario();
        }, 100);
        
        return response;
      }
      throw new Error(response.message || 'Error al crear item');
    } catch (err) {
      console.error('❌ Error:', err);
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Eliminar item - ¡IMPORTANTE! Esta función FALTABA
  const eliminarItem = async (id) => {
    console.log('🗑️ [eliminarItem] Eliminando:', id);
    setLoading(true);
    
    try {
      const response = await inventarioService.eliminarItem(id);
      console.log('✅ [eliminarItem] Backend respondió:', response.success);
      
      if (response.success) {
        // Remover del estado local
        setItems(prev => prev.filter(item => item._id !== id));
        return response;
      }
      throw new Error(response.message || 'Error al eliminar item');
    } catch (err) {
      console.error('❌ Error:', err);
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Obtener estadísticas
  const obtenerEstadisticas = useCallback(async () => {
    try {
      const response = await inventarioService.obtenerEstadisticas();
      if (response.success) {
        setEstadisticas({ ...response.data });
      }
      return response.data || null;
    } catch (err) {
      console.error('Error obteniendo estadísticas:', err);
      return null;
    }
  }, []);

  // Crear categoría
  const crearCategoria = async (categoriaData) => {
    try {
      const response = await inventarioService.crearCategoria(categoriaData);
      if (response.success) {
        await obtenerCategorias();
      }
      return response;
    } catch (err) {
      console.error('Error al crear categoría:', err);
      throw err;
    }
  };

  // OBJETO VALUE - ¡EXPORTA TODAS LAS FUNCIONES NECESARIAS!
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
    eliminarItem,      // ← ¡ESTA FALTABA!
    crearCategoria,
    setError,
    debugEstado        // ← ¡ESTA TAMBIÉN!
  };

  console.log('🚀 [InventarioProvider] Contexto creado con funciones:', Object.keys(value));

  return (
    <InventarioContext.Provider value={value}>
      {children}
    </InventarioContext.Provider>
  );
};
