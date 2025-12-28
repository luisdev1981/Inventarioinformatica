import React, { useState, useEffect } from 'react';
import { useInventario } from '../context/InventarioContext';
import { Link, useLocation } from 'react-router-dom';
import { 
  FaSearch, FaFilter, FaEdit, FaTrash, FaEye,
  FaPlus, FaDownload, FaSync, FaCheckCircle,
  FaBox, FaExclamationTriangle
} from 'react-icons/fa';

const InventarioList = () => {
  const { items, loading, error, obtenerInventario, eliminarItem } = useInventario();
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState('');
  const [filtros, setFiltros] = useState({
    estado: '',
    tipo: '',
    categoria: ''
  });
  const [ultimaActualizacion, setUltimaActualizacion] = useState('');

  // Actualizar al cargar y cuando cambia la ubicación
  useEffect(() => {
    console.log('📍 Navegación detectada, actualizando lista...');
    obtenerInventario(filtros).then(() => {
      setUltimaActualizacion(new Date().toLocaleTimeString());
    });
  }, [location.key]);

  // También actualizar al cambiar filtros
  useEffect(() => {
    obtenerInventario(filtros);
  }, [filtros, obtenerInventario]);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFiltros(prev => ({ ...prev, [name]: value }));
  };

  const handleDelete = async (id, nombre) => {
    if (window.confirm(`¿Estás seguro de eliminar "${nombre}"?`)) {
      try {
        await eliminarItem(id);
        alert('✅ Item eliminado exitosamente');
        await obtenerInventario(filtros); // Refrescar después de eliminar
      } catch (err) {
        alert(`❌ Error al eliminar: ${err.message}`);
      }
    }
  };

  const filteredItems = items.filter(item => {
    if (!item) return false;
    
    const searchLower = searchTerm.toLowerCase();
    return (
      (item.nombre?.toLowerCase().includes(searchLower) || false) ||
      (item.descripcion?.toLowerCase().includes(searchLower) || false) ||
      (item.numeroSerie?.toLowerCase().includes(searchLower) || false) ||
      (item.categoria?.nombre?.toLowerCase().includes(searchLower) || false)
    );
  });

  const getEstadoColor = (estado) => {
    const colores = {
      nuevo: '#10b981',
      usado: '#f59e0b',
      en_reparacion: '#3b82f6',
      danado: '#ef4444'
    };
    return colores[estado] || '#6b7280';
  };

  const getTipoColor = (tipo) => {
    const colores = {
      herramienta: '#8b5cf6',
      repuesto: '#06b6d4',
      consumible: '#84cc16'
    };
    return colores[tipo] || '#6b7280';
  };

  return (
    <div className="inventario-list">
      {/* Header con acciones */}
      <div className="page-header">
        <div>
          <h1>Gestión de Inventario</h1>
          <p>Total: <strong>{items.length}</strong> items registrados</p>
        </div>
        <div className="header-actions">
          <button 
            className="btn btn-primary"
            onClick={() => {
              console.log('🔄 Forzando actualización manual...');
              obtenerInventario(filtros);
              setUltimaActualizacion(new Date().toLocaleTimeString());
            }}
            style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            <FaSync /> Refrescar Lista
          </button>
          <Link to="/inventario/nuevo" className="btn btn-success" style={{background: '#10b981'}}>
            <FaPlus /> Nuevo Item
          </Link>
        </div>
      </div>

      {/* Mensaje de estado */}
      <div style={{
        padding: '10px',
        margin: '10px 0',
        background: loading ? '#fef3c7' : '#d1fae5',
        border: `1px solid ${loading ? '#f59e0b' : '#10b981'}`,
        borderRadius: '5px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          {loading ? (
            <span>🔄 Cargando inventario...</span>
          ) : error ? (
            <span style={{color: '#ef4444'}}>❌ {error}</span>
          ) : (
            <span>✅ {items.length} items cargados</span>
          )}
        </div>
        <div style={{fontSize: '0.9rem', color: '#6b7280'}}>
          {ultimaActualizacion && `Última actualización: ${ultimaActualizacion}`}
        </div>
      </div>

      {/* Filtros y búsqueda */}
      <div className="filters-section">
        <div className="search-box" style={{
          display: 'flex',
          alignItems: 'center',
          background: 'white',
          padding: '10px',
          borderRadius: '5px',
          border: '1px solid #d1d5db',
          marginBottom: '15px'
        }}>
          <FaSearch style={{color: '#9ca3af', marginRight: '10px'}} />
          <input
            type="text"
            placeholder="Buscar por nombre, descripción, categoría o número de serie..."
            value={searchTerm}
            onChange={handleSearch}
            style={{
              border: 'none',
              outline: 'none',
              width: '100%',
              fontSize: '1rem'
            }}
          />
        </div>

        <div className="filter-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '15px',
          marginBottom: '20px'
        }}>
          <div className="filter-group">
            <label style={{display: 'block', marginBottom: '5px', fontWeight: '600'}}>
              <FaFilter style={{marginRight: '5px'}} /> Estado
            </label>
            <select 
              name="estado" 
              value={filtros.estado} 
              onChange={handleFilterChange}
              style={{
                width: '100%',
                padding: '8px',
                border: '1px solid #d1d5db',
                borderRadius: '5px'
              }}
            >
              <option value="">Todos los estados</option>
              <option value="nuevo">Nuevo</option>
              <option value="usado">Usado</option>
              <option value="en_reparacion">En Reparación</option>
              <option value="danado">Dañado</option>
            </select>
          </div>

          <div className="filter-group">
            <label style={{display: 'block', marginBottom: '5px', fontWeight: '600'}}>
              <FaFilter style={{marginRight: '5px'}} /> Tipo
            </label>
            <select 
              name="tipo" 
              value={filtros.tipo} 
              onChange={handleFilterChange}
              style={{
                width: '100%',
                padding: '8px',
                border: '1px solid #d1d5db',
                borderRadius: '5px'
              }}
            >
              <option value="">Todos los tipos</option>
              <option value="herramienta">Herramienta</option>
              <option value="repuesto">Repuesto</option>
              <option value="consumible">Consumible</option>
            </select>
          </div>

          <div className="filter-group">
            <label style={{display: 'block', marginBottom: '5px', fontWeight: '600'}}>
              <FaFilter style={{marginRight: '5px'}} /> Ordenar por
            </label>
            <select 
              name="orden" 
              onChange={(e) => {
                // Implementar ordenación si es necesario
              }}
              style={{
                width: '100%',
                padding: '8px',
                border: '1px solid #d1d5db',
                borderRadius: '5px'
              }}
            >
              <option value="fecha">Más recientes primero</option>
              <option value="nombre">Nombre A-Z</option>
              <option value="cantidad">Cantidad</option>
            </select>
          </div>

          <button 
            className="btn btn-outline" 
            onClick={() => setFiltros({ estado: '', tipo: '', categoria: '' })}
            style={{
              padding: '8px 15px',
              background: 'white',
              border: '1px solid #d1d5db',
              borderRadius: '5px',
              cursor: 'pointer',
              alignSelf: 'flex-end'
            }}
          >
            Limpiar Filtros
          </button>
        </div>
      </div>

      {/* Tabla de items */}
      <div className="table-container">
        {loading ? (
          <div style={{
            padding: '40px',
            textAlign: 'center',
            color: '#6b7280'
          }}>
            <FaSync className="spinner" style={{animation: 'spin 1s linear infinite', fontSize: '2rem', marginBottom: '10px'}} />
            <p>Cargando inventario...</p>
          </div>
        ) : error ? (
          <div style={{
            padding: '20px',
            background: '#fee2e2',
            border: '1px solid #ef4444',
            borderRadius: '5px',
            color: '#dc2626'
          }}>
            <FaExclamationTriangle style={{marginRight: '10px'}} />
            <strong>Error:</strong> {error}
            <button 
              onClick={() => obtenerInventario(filtros)}
              style={{
                marginLeft: '15px',
                padding: '5px 10px',
                background: '#ef4444',
                color: 'white',
                border: 'none',
                borderRadius: '3px',
                cursor: 'pointer'
              }}
            >
              Reintentar
            </button>
          </div>
        ) : filteredItems.length === 0 ? (
          <div style={{
            padding: '40px',
            textAlign: 'center',
            background: '#f9fafb',
            borderRadius: '10px',
            border: '2px dashed #d1d5db'
          }}>
            <FaBox style={{fontSize: '3rem', color: '#9ca3af', marginBottom: '15px'}} />
            <h3>No hay items en el inventario</h3>
            <p>Comienza agregando tu primer item</p>
            <Link to="/inventario/nuevo" className="btn btn-primary" style={{marginTop: '15px'}}>
              <FaPlus /> Agregar Primer Item
            </Link>
          </div>
        ) : (
          <div style={{
            background: 'white',
            borderRadius: '10px',
            overflow: 'hidden',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
          }}>
            <table style={{
              width: '100%',
              borderCollapse: 'collapse'
            }}>
              <thead>
                <tr style={{
                  background: '#f8fafc',
                  borderBottom: '2px solid #e2e8f0'
                }}>
                  <th style={{padding: '15px', textAlign: 'left', fontWeight: '600'}}>Nombre</th>
                  <th style={{padding: '15px', textAlign: 'left', fontWeight: '600'}}>Tipo/Estado</th>
                  <th style={{padding: '15px', textAlign: 'left', fontWeight: '600'}}>Cantidad</th>
                  <th style={{padding: '15px', textAlign: 'left', fontWeight: '600'}}>Ubicación</th>
                  <th style={{padding: '15px', textAlign: 'left', fontWeight: '600'}}>Precio</th>
                  <th style={{padding: '15px', textAlign: 'left', fontWeight: '600'}}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filteredItems.map((item) => (
                  <tr key={item._id} style={{
                    borderBottom: '1px solid #e2e8f0',
                    transition: 'background 0.2s'
                  }}>
                    <td style={{padding: '15px'}}>
                      <div style={{fontWeight: '600'}}>{item.nombre || 'Sin nombre'}</div>
                      {item.descripcion && (
                        <div style={{
                          fontSize: '0.9rem',
                          color: '#6b7280',
                          marginTop: '5px'
                        }}>
                          {item.descripcion.length > 60 
                            ? `${item.descripcion.substring(0, 60)}...` 
                            : item.descripcion}
                        </div>
                      )}
                      {item.categoria?.nombre && (
                        <div style={{
                          fontSize: '0.8rem',
                          background: '#f1f5f9',
                          padding: '2px 8px',
                          borderRadius: '10px',
                          display: 'inline-block',
                          marginTop: '5px'
                        }}>
                          {item.categoria.nombre}
                        </div>
                      )}
                    </td>
                    <td style={{padding: '15px'}}>
                      <div style={{display: 'flex', flexDirection: 'column', gap: '5px'}}>
                        <span style={{
                          display: 'inline-block',
                          padding: '4px 10px',
                          borderRadius: '12px',
                          fontSize: '0.8rem',
                          fontWeight: '600',
                          background: getTipoColor(item.tipo),
                          color: 'white',
                          width: 'fit-content'
                        }}>
                          {item.tipo || 'No especificado'}
                        </span>
                        <span style={{
                          display: 'inline-block',
                          padding: '4px 10px',
                          borderRadius: '12px',
                          fontSize: '0.8rem',
                          fontWeight: '600',
                          background: getEstadoColor(item.estado),
                          color: 'white',
                          width: 'fit-content'
                        }}>
                          {item.estado ? item.estado.replace('_', ' ') : 'No especificado'}
                        </span>
                      </div>
                    </td>
                    <td style={{padding: '15px'}}>
                      <div style={{
                        fontSize: '1.2rem',
                        fontWeight: 'bold',
                        color: '#1e293b'
                      }}>
                        {item.cantidad || 0}
                      </div>
                    </td>
                    <td style={{padding: '15px'}}>
                      {item.ubicacion || 'No especificada'}
                      {item.numeroSerie && (
                        <div style={{fontSize: '0.85rem', color: '#6b7280', marginTop: '5px'}}>
                          SN: {item.numeroSerie}
                        </div>
                      )}
                    </td>
                    <td style={{padding: '15px'}}>
                      {item.precio ? (
                        <div>
                          <div style={{fontWeight: '600'}}>
                            ${item.precio.toLocaleString('es-ES')}
                          </div>
                          <div style={{fontSize: '0.85rem', color: '#6b7280'}}>
                            Total: ${((item.precio || 0) * (item.cantidad || 1)).toLocaleString('es-ES')}
                          </div>
                        </div>
                      ) : (
                        'No especificado'
                      )}
                    </td>
                    <td style={{padding: '15px'}}>
                      <div style={{display: 'flex', gap: '8px'}}>
                        <Link 
                          to={`/inventario/editar/${item._id}`}
                          style={{
                            padding: '8px',
                            background: '#dbeafe',
                            color: '#3b82f6',
                            borderRadius: '5px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                          title="Editar"
                        >
                          <FaEdit />
                        </Link>
                        <button
                          onClick={() => handleDelete(item._id, item.nombre)}
                          style={{
                            padding: '8px',
                            background: '#fee2e2',
                            color: '#ef4444',
                            border: 'none',
                            borderRadius: '5px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                          title="Eliminar"
                        >
                          <FaTrash />
                        </button>
                        <button
                          style={{
                            padding: '8px',
                            background: '#f1f5f9',
                            color: '#6b7280',
                            border: 'none',
                            borderRadius: '5px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                          title="Ver detalles"
                          onClick={() => {
                            console.log('Detalles del item:', item);
                            alert(`Detalles:\n\nNombre: ${item.nombre}\nDescripción: ${item.descripcion || 'N/A'}\nTipo: ${item.tipo}\nEstado: ${item.estado}\nCantidad: ${item.cantidad}`);
                          }}
                        >
                          <FaEye />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Resumen */}
      <div style={{
        marginTop: '20px',
        padding: '15px',
        background: '#f8fafc',
        borderRadius: '8px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <p>
            Mostrando <strong>{filteredItems.length}</strong> de <strong>{items.length}</strong> items
            {searchTerm && ` (filtrados por: "${searchTerm}")`}
          </p>
        </div>
        <div>
          <button 
            className="btn btn-outline"
            onClick={() => window.print()}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <FaDownload /> Exportar Lista
          </button>
        </div>
      </div>

      {/* Estilo para spinner */}
      <style>
        {`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          .spinner {
            animation: spin 1s linear infinite;
          }
        `}
      </style>
    </div>
  );
};

export default InventarioList;
import React, { useState, useEffect, useRef } from 'react';
import { useInventario } from '../context/InventarioContext';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  FaSearch, FaFilter, FaEdit, FaTrash, FaEye,
  FaPlus, FaDownload, FaSync, FaCheckCircle,
  FaBox, FaExclamationTriangle, FaBug
} from 'react-icons/fa';

const InventarioList = () => {
  const { 
    items, 
    loading, 
    error, 
    obtenerInventario, 
    eliminarItem,
    debugEstado  // Nueva función de depuración
  } = useInventario();
  
  const location = useLocation();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filtros, setFiltros] = useState({
    estado: '',
    tipo: '',
    categoria: ''
  });
  const [ultimaActualizacion, setUltimaActualizacion] = useState('');
  const [forceUpdate, setForceUpdate] = useState(0); // Para forzar re-render
  
  // Contador de renders para depuración
  const renderCount = useRef(0);
  renderCount.current++;

  console.log(`🔄 [InventarioList] Render #${renderCount.current}`, {
    itemsCount: items.length,
    locationKey: location.key,
    forceUpdate
  });

  // Efecto PRINCIPAL - actualizar cuando cambia la ubicación
  useEffect(() => {
    console.log('📍 [useEffect] Navegación detectada, actualizando...');
    const actualizar = async () => {
      const datos = await obtenerInventario(filtros);
      console.log('📊 [useEffect] Datos obtenidos:', datos.length, 'items');
      setUltimaActualizacion(new Date().toLocaleTimeString());
      // Forzar un re-render extra
      setForceUpdate(prev => prev + 1);
    };
    actualizar();
  }, [location.key]); // Solo depende de location.key

  // También actualizar cuando cambian los filtros
  useEffect(() => {
    obtenerInventario(filtros);
  }, [filtros, obtenerInventario]);

  // Función para forzar re-render manual
  const forzarActualizacion = async () => {
    console.log('💥 [forzarActualizacion] Ejecutando...');
    debugEstado(); // Mostrar estado actual
    await obtenerInventario(filtros);
    setForceUpdate(prev => prev + 1);
    console.log('✅ [forzarActualizacion] Completado');
  };

  // Resto del componente permanece igual...
