import React, { useState, useEffect } from 'react';
import { useInventario } from '../context/InventarioContext';
import { FaPlus, FaEdit, FaTrash, FaTag } from 'react-icons/fa';

const Categorias = () => {
  const { categorias, obtenerCategorias, crearCategoria, loading, error } = useInventario();
  const [nuevaCategoria, setNuevaCategoria] = useState('');
  const [descripcion, setDescripcion] = useState('');

  useEffect(() => {
    obtenerCategorias();
  }, [obtenerCategorias]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!nuevaCategoria.trim()) return;

    try {
      await crearCategoria({
        nombre: nuevaCategoria,
        descripcion: descripcion
      });
      setNuevaCategoria('');
      setDescripcion('');
      alert('Categoría creada exitosamente');
    } catch (err) {
      alert(`Error: ${err.message}`);
    }
  };

  return (
    <div className="categorias-page">
      <h1><FaTag /> Gestión de Categorías</h1>
      
      <div className="categorias-container">
        <div className="formulario-categoria">
          <h2>Agregar Nueva Categoría</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Nombre de la Categoría *</label>
              <input
                type="text"
                value={nuevaCategoria}
                onChange={(e) => setNuevaCategoria(e.target.value)}
                placeholder="Ej: Herramientas Eléctricas"
                required
              />
            </div>
            
            <div className="form-group">
              <label>Descripción (Opcional)</label>
              <textarea
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
                placeholder="Describe el tipo de items que pertenecen a esta categoría..."
                rows="3"
              />
            </div>
            
            <button type="submit" className="btn btn-primary">
              <FaPlus /> Crear Categoría
            </button>
          </form>
        </div>

        <div className="lista-categorias">
          <h2>Categorías Existentes</h2>
          
          {loading ? (
            <p>Cargando categorías...</p>
          ) : error ? (
            <p className="error-message">{error}</p>
          ) : categorias.length === 0 ? (
            <p>No hay categorías registradas. Crea la primera.</p>
          ) : (
            <div className="categorias-grid">
              {categorias.map((categoria) => (
                <div key={categoria._id} className="categoria-card">
                  <div className="categoria-header">
                    <h3>{categoria.nombre}</h3>
                    <div className="categoria-actions">
                      <button className="btn-icon btn-edit" title="Editar">
                        <FaEdit />
                      </button>
                      <button className="btn-icon btn-delete" title="Eliminar">
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                  
                  {categoria.descripcion && (
                    <p className="categoria-descripcion">{categoria.descripcion}</p>
                  )}
                  
                  <div className="categoria-footer">
                    <span className="categoria-fecha">
                      Creada: {new Date(categoria.createdAt).toLocaleDateString('es-ES')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Categorias;
