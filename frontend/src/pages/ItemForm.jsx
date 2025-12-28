import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useInventario } from '../context/InventarioContext';
import { FaSave, FaArrowLeft, FaSpinner, FaCheck } from 'react-icons/fa';

const ItemForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { crearItem, actualizarItem, obtenerItemPorId, categorias, obtenerCategorias } = useInventario();
  
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    categoria: '',
    tipo: 'herramienta',
    estado: 'nuevo',
    cantidad: 1,
    ubicacion: '',
    numeroSerie: '',
    precio: 0,
    proveedor: '',
    observaciones: ''
  });

  const [loading, setLoading] = useState(false);
  const [mensaje, setMensaje] = useState('');

  useEffect(() => {
    obtenerCategorias();
    if (id) {
      cargarItem();
    }
  }, [id]);

  const cargarItem = async () => {
    try {
      const item = await obtenerItemPorId(id);
      // Asegurar que los números sean números
      setFormData({
        ...item,
        cantidad: Number(item.cantidad) || 1,
        precio: Number(item.precio) || 0
      });
    } catch (error) {
      console.error('Error al cargar item:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    
    // Manejo especial para campos numéricos
    if (name === 'cantidad' || name === 'precio') {
      // Si el campo está vacío, usar 0 (para precio) o 1 (para cantidad)
      if (value === '') {
        setFormData(prev => ({
          ...prev,
          [name]: name === 'cantidad' ? 1 : 0
        }));
      } else {
        // Convertir a número
        const numValue = name === 'cantidad' 
          ? parseInt(value, 10) 
          : parseFloat(value);
          
        // Validar que sea un número válido
        if (!isNaN(numValue)) {
          setFormData(prev => ({
            ...prev,
            [name]: numValue
          }));
        }
      }
    } else {
      // Para campos de texto normales
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMensaje('Guardando...');
    
    console.log('📝 DATOS DEL FORMULARIO:', formData);
    console.log('🌐 ENDPOINT: http://localhost:5000/api/inventario');
    
    try {
      if (id) {
        console.log('✏️ Actualizando item ID:', id);
        await actualizarItem(id, formData);
        setMensaje('✅ Actualizado exitosamente');
        alert('✅ Item actualizado exitosamente');
      } else {
        console.log('🆕 Creando nuevo item');
        const resultado = await crearItem(formData);
        console.log('📦 RESPUESTA BACKEND:', resultado);
        setMensaje('✅ Creado exitosamente');
        alert('✅ Item creado exitosamente');
      }
      
      // Esperar un momento y redirigir
      setTimeout(() => {
        navigate('/inventario', { 
          state: { 
            mensaje: `"${formData.nombre}" guardado correctamente` 
          }
        });
      }, 1000);
      
    } catch (error) {
      console.error('❌ Error completo:', error);
      setMensaje(`❌ Error: ${error.message}`);
      alert(`Error al guardar: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleNumberInput = (e, fieldName) => {
    const value = e.target.value;
    // Permitir solo números y un punto decimal
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      handleChange({
        target: {
          name: fieldName,
          value: value,
          type: 'number'
        }
      });
    }
  };

  return (
    <div className="item-form">
      <div className="form-header">
        <button 
          onClick={() => navigate('/inventario')} 
          className="btn btn-back"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 15px',
            background: '#f3f4f6',
            border: '1px solid #d1d5db',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          <FaArrowLeft /> Volver al Inventario
        </button>
        <h1>{id ? '✏️ Editar Item' : '🆕 Nuevo Item'}</h1>
        
        {mensaje && (
          <div style={{
            padding: '10px 15px',
            background: mensaje.includes('✅') ? '#d1fae5' : 
                      mensaje.includes('❌') ? '#fee2e2' : '#fef3c7',
            border: `1px solid ${mensaje.includes('✅') ? '#10b981' : 
                      mensaje.includes('❌') ? '#ef4444' : '#f59e0b'}`,
            borderRadius: '5px',
            marginLeft: 'auto'
          }}>
            {mensaje}
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} style={{
        background: 'white',
        padding: '25px',
        borderRadius: '10px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        marginTop: '20px'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '25px'
        }}>
          {/* Columna 1 */}
          <div>
            <div style={{marginBottom: '20px'}}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                fontWeight: '600',
                color: '#374151'
              }}>
                Nombre del Item *
              </label>
              <input
                type="text"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                required
                placeholder="Ej: Tarjeta de Video NVIDIA"
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #d1d5db',
                  borderRadius: '5px',
                  fontSize: '1rem'
                }}
              />
            </div>

            <div style={{marginBottom: '20px'}}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                fontWeight: '600',
                color: '#374151'
              }}>
                Descripción
              </label>
              <textarea
                name="descripcion"
                value={formData.descripcion}
                onChange={handleChange}
                rows="3"
                placeholder="Describe el item en detalle..."
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #d1d5db',
                  borderRadius: '5px',
                  fontSize: '1rem',
                  resize: 'vertical'
                }}
              />
            </div>

            <div style={{marginBottom: '20px'}}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                fontWeight: '600',
                color: '#374151'
              }}>
                Categoría *
              </label>
              <select
                name="categoria"
                value={formData.categoria}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #d1d5db',
                  borderRadius: '5px',
                  fontSize: '1rem',
                  background: 'white'
                }}
              >
                <option value="">Selecciona una categoría</option>
                {categorias.map(cat => (
                  <option key={cat._id} value={cat._id}>
                    {cat.nombre}
                  </option>
                ))}
              </select>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '15px',
              marginBottom: '20px'
            }}>
              <div>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontWeight: '600',
                  color: '#374151'
                }}>
                  Tipo *
                </label>
                <select
                  name="tipo"
                  value={formData.tipo}
                  onChange={handleChange}
                  required
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '1px solid #d1d5db',
                    borderRadius: '5px',
                    fontSize: '1rem'
                  }}
                >
                  <option value="herramienta">Herramienta</option>
                  <option value="repuesto">Repuesto</option>
                  <option value="consumible">Consumible</option>
                </select>
              </div>

              <div>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontWeight: '600',
                  color: '#374151'
                }}>
                  Estado *
                </label>
                <select
                  name="estado"
                  value={formData.estado}
                  onChange={handleChange}
                  required
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '1px solid #d1d5db',
                    borderRadius: '5px',
                    fontSize: '1rem'
                  }}
                >
                  <option value="nuevo">Nuevo</option>
                  <option value="usado">Usado</option>
                  <option value="en_reparacion">En Reparación</option>
                  <option value="danado">Dañado</option>
                </select>
              </div>
            </div>
          </div>

          {/* Columna 2 */}
          <div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '15px',
              marginBottom: '20px'
            }}>
              <div>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontWeight: '600',
                  color: '#374151'
                }}>
                  Cantidad *
                </label>
                <input
                  type="number"
                  name="cantidad"
                  value={formData.cantidad}
                  onChange={(e) => handleNumberInput(e, 'cantidad')}
                  min="1"
                  required
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '1px solid #d1d5db',
                    borderRadius: '5px',
                    fontSize: '1rem'
                  }}
                />
              </div>

              <div>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontWeight: '600',
                  color: '#374151'
                }}>
                  Precio ($)
                </label>
                <input
                  type="text"
                  name="precio"
                  value={formData.precio === 0 ? '' : formData.precio}
                  onChange={(e) => handleNumberInput(e, 'precio')}
                  placeholder="0.00"
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '1px solid #d1d5db',
                    borderRadius: '5px',
                    fontSize: '1rem'
                  }}
                />
              </div>
            </div>

            <div style={{marginBottom: '20px'}}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                fontWeight: '600',
                color: '#374151'
              }}>
                Ubicación
              </label>
              <input
                type="text"
                name="ubicacion"
                value={formData.ubicacion}
                onChange={handleChange}
                placeholder="Ej: Almacén A, Estante 3"
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #d1d5db',
                  borderRadius: '5px',
                  fontSize: '1rem'
                }}
              />
            </div>

            <div style={{marginBottom: '20px'}}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                fontWeight: '600',
                color: '#374151'
              }}>
                Número de Serie
              </label>
              <input
                type="text"
                name="numeroSerie"
                value={formData.numeroSerie}
                onChange={handleChange}
                placeholder="SN-000001"
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #d1d5db',
                  borderRadius: '5px',
                  fontSize: '1rem'
                }}
              />
            </div>

            <div style={{marginBottom: '20px'}}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                fontWeight: '600',
                color: '#374151'
              }}>
                Proveedor
              </label>
              <input
                type="text"
                name="proveedor"
                value={formData.proveedor}
                onChange={handleChange}
                placeholder="Nombre del proveedor"
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #d1d5db',
                  borderRadius: '5px',
                  fontSize: '1rem'
                }}
              />
            </div>

            <div style={{marginBottom: '20px'}}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                fontWeight: '600',
                color: '#374151'
              }}>
                Observaciones
              </label>
              <textarea
                name="observaciones"
                value={formData.observaciones}
                onChange={handleChange}
                rows="2"
                placeholder="Notas adicionales..."
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #d1d5db',
                  borderRadius: '5px',
                  fontSize: '1rem',
                  resize: 'vertical'
                }}
              />
            </div>
          </div>
        </div>

        <div style={{
          display: 'flex',
          justifyContent: 'flex-end',
          gap: '15px',
          marginTop: '30px',
          paddingTop: '20px',
          borderTop: '1px solid #e5e7eb'
        }}>
          <button
            type="button"
            onClick={() => navigate('/inventario')}
            style={{
              padding: '12px 25px',
              background: '#f3f4f6',
              border: '1px solid #d1d5db',
              borderRadius: '6px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              color: '#374151'
            }}
            disabled={loading}
          >
            Cancelar
          </button>
          <button
            type="submit"
            style={{
              padding: '12px 25px',
              background: loading ? '#9ca3af' : '#3b82f6',
              border: 'none',
              borderRadius: '6px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: loading ? 'not-allowed' : 'pointer',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}
            disabled={loading}
          >
            {loading ? (
              <>
                <FaSpinner style={{animation: 'spin 1s linear infinite'}} />
                Guardando...
              </>
            ) : (
              <>
                <FaSave />
                {id ? 'Actualizar Item' : 'Guardar Item'}
              </>
            )}
          </button>
        </div>
      </form>

      <style>
        {`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};

export default ItemForm;
