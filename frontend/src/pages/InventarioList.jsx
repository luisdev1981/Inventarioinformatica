import React, { useState, useEffect, useCallback } from 'react';
import { useInventario } from '../context/InventarioContext';
import { Link, useLocation } from 'react-router-dom';
import { FaPlus, FaSync, FaBox, FaCheckCircle } from 'react-icons/fa';

const InventarioList = () => {
  const { items, loading, error, obtenerInventario } = useInventario();
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState('');
  const [inicializado, setInicializado] = useState(false);

  // SOLUCIÓN: useCallback para obtenerInventario
  const cargarInventario = useCallback(async () => {
    console.log('🔄 [cargarInventario] Iniciando...');
    try {
      const data = await obtenerInventario();
      console.log('✅ [cargarInventario] Completado:', data.length, 'items');
      return data;
    } catch (err) {
      console.error('❌ [cargarInventario] Error:', err);
      return [];
    }
  }, [obtenerInventario]);

  // useEffect que se ejecuta SOLO UNA VEZ por navegación
  useEffect(() => {
    if (!inicializado) {
      console.log('🚀 [useEffect] Cargando inventario inicial...');
      cargarInventario();
      setInicializado(true);
    }
  }, [cargarInventario, inicializado, location.key]);

  // DEBUG: Solo mostrar cuando items realmente cambia
  useEffect(() => {
    console.log('📦 [ESTADO ACTUAL] Items:', items.length);
  }, [items]);

  // Función para manejar actualización manual
  const handleActualizar = async () => {
    console.log('🔄 [MANUAL] Actualizando...');
    await cargarInventario();
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '20px',
        flexWrap: 'wrap',
        gap: '15px'
      }}>
        <div>
          <h1 style={{ fontSize: '2rem', color: '#1e293b', marginBottom: '5px' }}>
            📦 Inventario 
            <span style={{ 
              background: '#3b82f6', 
              color: 'white',
              padding: '4px 12px',
              borderRadius: '20px',
              fontSize: '1rem',
              marginLeft: '10px',
              verticalAlign: 'middle'
            }}>
              {items.length} items
            </span>
          </h1>
          <p style={{ color: '#6b7280' }}>
            Sistema de gestión de materiales de computación
          </p>
        </div>
        
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button 
            onClick={handleActualizar}
            disabled={loading}
            style={{
              padding: '10px 20px',
              background: loading ? '#9ca3af' : '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: loading ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontWeight: '600',
              transition: 'all 0.2s'
            }}
          >
            {loading ? (
              <>
                <FaSync style={{ animation: 'spin 1s linear infinite' }} /> 
                Cargando...
              </>
            ) : (
              <>
                <FaSync /> Actualizar
              </>
            )}
          </button>
          
          <Link 
            to="/inventario/nuevo"
            style={{
              padding: '10px 20px',
              background: '#10b981',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontWeight: '600'
            }}
          >
            <FaPlus /> Nuevo Item
          </Link>
        </div>
      </div>

      {/* Estado del sistema */}
      <div style={{
        padding: '15px',
        marginBottom: '20px',
        background: loading ? '#fef3c7' : error ? '#fee2e2' : '#d1fae5',
        border: `2px solid ${loading ? '#f59e0b' : error ? '#ef4444' : '#10b981'}`,
        borderRadius: '10px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {loading ? (
            <>
              <FaSync style={{ animation: 'spin 1s linear infinite', color: '#f59e0b' }} />
              <span style={{ color: '#92400e', fontWeight: '600' }}>
                Cargando inventario desde el servidor...
              </span>
            </>
          ) : error ? (
            <>
              <span style={{ color: '#dc2626', fontSize: '1.5rem' }}>❌</span>
              <span style={{ color: '#dc2626', fontWeight: '600' }}>
                Error: {error}
              </span>
            </>
          ) : (
            <>
              <FaCheckCircle style={{ color: '#10b981', fontSize: '1.5rem' }} />
              <div>
                <span style={{ color: '#065f46', fontWeight: '600' }}>
                  ✅ Sistema funcionando correctamente
                </span>
                <div style={{ fontSize: '0.9rem', color: '#047857', marginTop: '5px' }}>
                  {items.length} items cargados • Última actualización: {new Date().toLocaleTimeString()}
                </div>
              </div>
            </>
          )}
        </div>
        
        {!loading && !error && (
          <button 
            onClick={() => {
              console.log('🔍 Estado completo:', items);
              alert(`✅ Sistema funcionando\n\nTotal: ${items.length} items\n\nItems:\n${items.map((item, i) => `${i+1}. ${item.nombre} (${item.tipo})`).join('\n')}`);
            }}
            style={{
              padding: '8px 15px',
              background: 'rgba(255,255,255,0.8)',
              border: '1px solid rgba(0,0,0,0.1)',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '0.9rem',
              color: '#374151'
            }}
          >
            Ver detalles del estado
          </button>
        )}
      </div>

      {/* Tabla de items - SOLO SI HAY ITEMS */}
      {items.length > 0 ? (
        <div style={{ 
          background: 'white', 
          borderRadius: '12px',
          overflow: 'hidden',
          boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{
            padding: '20px',
            background: '#f8fafc',
            borderBottom: '1px solid #e5e7eb',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <h3 style={{ margin: 0, color: '#374151' }}>
              Lista de Items del Inventario
            </h3>
            <div style={{ fontSize: '0.9rem', color: '#6b7280' }}>
              Mostrando todos los {items.length} items
            </div>
          </div>
          
          <div style={{ overflowX: 'auto' }}>
            <table style={{ 
              width: '100%', 
              borderCollapse: 'collapse',
              minWidth: '800px'
            }}>
              <thead>
                <tr style={{ 
                  background: 'linear-gradient(to right, #f8fafc, #f1f5f9)',
                  borderBottom: '2px solid #e2e8f0'
                }}>
                  <th style={{ 
                    padding: '16px 20px', 
                    textAlign: 'left', 
                    fontWeight: '600',
                    color: '#475569',
                    borderRight: '1px solid #e2e8f0'
                  }}>Nombre</th>
                  <th style={{ 
                    padding: '16px 20px', 
                    textAlign: 'left', 
                    fontWeight: '600',
                    color: '#475569',
                    borderRight: '1px solid #e2e8f0'
                  }}>Tipo</th>
                  <th style={{ 
                    padding: '16px 20px', 
                    textAlign: 'left', 
                    fontWeight: '600',
                    color: '#475569',
                    borderRight: '1px solid #e2e8f0'
                  }}>Estado</th>
                  <th style={{ 
                    padding: '16px 20px', 
                    textAlign: 'left', 
                    fontWeight: '600',
                    color: '#475569'
                  }}>Cantidad</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, index) => (
                  <tr 
                    key={item._id} 
                    style={{ 
                      borderBottom: index === items.length - 1 ? 'none' : '1px solid #e2e8f0',
                      transition: 'background 0.2s',
                      ':hover': { background: '#f8fafc' }
                    }}
                  >
                    <td style={{ 
                      padding: '16px 20px',
                      borderRight: '1px solid #e2e8f0'
                    }}>
                      <div style={{ fontWeight: '600', color: '#1e293b', fontSize: '1.05rem' }}>
                        {item.nombre}
                      </div>
                      {item.descripcion && (
                        <div style={{ 
                          fontSize: '0.9rem', 
                          color: '#6b7280', 
                          marginTop: '6px',
                          lineHeight: '1.4'
                        }}>
                          {item.descripcion.substring(0, 80)}
                          {item.descripcion.length > 80 ? '...' : ''}
                        </div>
                      )}
                      {item.numeroSerie && (
                        <div style={{ 
                          fontSize: '0.8rem', 
                          color: '#3b82f6', 
                          marginTop: '6px',
                          fontFamily: 'monospace'
                        }}>
                          SN: {item.numeroSerie}
                        </div>
                      )}
                    </td>
                    <td style={{ 
                      padding: '16px 20px',
                      borderRight: '1px solid #e2e8f0'
                    }}>
                      <span style={{
                        padding: '6px 14px',
                        borderRadius: '20px',
                        background: item.tipo === 'herramienta' ? '#8b5cf6' : 
                                   item.tipo === 'repuesto' ? '#06b6d4' : '#84cc16',
                        color: 'white',
                        fontSize: '0.85rem',
                        fontWeight: '600',
                        display: 'inline-block',
                        textTransform: 'capitalize'
                      }}>
                        {item.tipo}
                      </span>
                    </td>
                    <td style={{ 
                      padding: '16px 20px',
                      borderRight: '1px solid #e2e8f0'
                    }}>
                      <span style={{
                        padding: '6px 14px',
                        borderRadius: '20px',
                        background: item.estado === 'nuevo' ? '#10b981' : 
                                   item.estado === 'usado' ? '#f59e0b' : 
                                   item.estado === 'en_reparacion' ? '#3b82f6' : '#ef4444',
                        color: 'white',
                        fontSize: '0.85rem',
                        fontWeight: '600',
                        display: 'inline-block',
                        textTransform: 'capitalize'
                      }}>
                        {item.estado.replace('_', ' ')}
                      </span>
                    </td>
                    <td style={{ padding: '16px 20px' }}>
                      <div style={{ 
                        fontSize: '1.3rem', 
                        fontWeight: 'bold', 
                        color: '#1e293b',
                        textAlign: 'center'
                      }}>
                        {item.cantidad}
                      </div>
                      {item.precio > 0 && (
                        <div style={{ 
                          fontSize: '0.85rem', 
                          color: '#6b7280',
                          textAlign: 'center',
                          marginTop: '5px'
                        }}>
                          ${item.precio.toLocaleString('es-ES')} c/u
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        // Solo se muestra si realmente no hay items (no durante carga)
        !loading && (
          <div style={{ 
            textAlign: 'center', 
            padding: '60px 40px',
            background: 'linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)',
            borderRadius: '12px',
            border: '2px dashed #d1d5db'
          }}>
            <FaBox style={{ 
              fontSize: '4rem', 
              color: '#9ca3af', 
              marginBottom: '20px',
              opacity: '0.7'
            }} />
            <h3 style={{ 
              fontSize: '1.8rem', 
              color: '#374151', 
              marginBottom: '10px' 
            }}>
              El inventario está vacío
            </h3>
            <p style={{ 
              fontSize: '1.1rem', 
              color: '#6b7280', 
              marginBottom: '30px',
              maxWidth: '500px',
              margin: '0 auto 30px'
            }}>
              No hay items registrados en el sistema. Comienza agregando tu primer material de computación.
            </p>
            <Link 
              to="/inventario/nuevo"
              style={{
                padding: '14px 30px',
                background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '10px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                fontWeight: '600',
                fontSize: '1.05rem',
                boxShadow: '0 4px 15px rgba(59, 130, 246, 0.3)'
              }}
            >
              <FaPlus /> Agregar Primer Item
            </Link>
          </div>
        )
      )}

      {/* Estilos CSS */}
      <style>
        {`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          
          tr:hover {
            background-color: #f8fafc !important;
          }
        `}
      </style>
    </div>
  );
};

export default InventarioList;
