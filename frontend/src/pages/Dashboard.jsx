import React, { useEffect } from 'react';
import { useInventario } from '../context/InventarioContext';
import { Link } from 'react-router-dom';
import { 
  FaBox, FaTools, FaMicrochip, FaExclamationTriangle, 
  FaChartBar, FaPlusCircle 
} from 'react-icons/fa';
import EstadisticasChart from '../components/EstadisticasChart';

const Dashboard = () => {
  const { 
    items, 
    estadisticas, 
    obtenerInventario, 
    obtenerEstadisticas,
    loading 
  } = useInventario();

  useEffect(() => {
    obtenerInventario();
    obtenerEstadisticas();
  }, [obtenerInventario, obtenerEstadisticas]);

  const contarPorEstado = (estado) => {
    return items.filter(item => item.estado === estado).length;
  };

  const contarPorTipo = (tipo) => {
    return items.filter(item => item.tipo === tipo).length;
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Dashboard de Inventario</h1>
        <p>Resumen y estadísticas del sistema</p>
      </div>

      {/* Tarjetas de resumen */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon total">
            <FaBox />
          </div>
          <div className="stat-info">
            <h3>Total Items</h3>
            <p className="stat-number">{items.length}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon herramientas">
            <FaTools />
          </div>
          <div className="stat-info">
            <h3>Herramientas</h3>
            <p className="stat-number">{contarPorTipo('herramienta')}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon repuestos">
            <FaMicrochip />
          </div>
          <div className="stat-info">
            <h3>Repuestos</h3>
            <p className="stat-number">{contarPorTipo('repuesto')}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon danados">
            <FaExclamationTriangle />
          </div>
          <div className="stat-info">
            <h3>Dañados</h3>
            <p className="stat-number">{contarPorEstado('danado')}</p>
          </div>
        </div>
      </div>

      {/* Gráficos y acciones rápidas */}
      <div className="dashboard-content">
        <div className="charts-section">
          <h2>
            <FaChartBar /> Estadísticas
          </h2>
          {estadisticas && <EstadisticasChart data={estadisticas} />}
        </div>

        <div className="quick-actions">
          <h2>Acciones Rápidas</h2>
          <div className="actions-grid">
            <Link to="/inventario/nuevo" className="action-card">
              <FaPlusCircle />
              <span>Agregar Nuevo Item</span>
            </Link>
            <Link to="/inventario" className="action-card">
              <FaBox />
              <span>Ver Inventario Completo</span>
            </Link>
            <Link to="/estadisticas" className="action-card">
              <FaChartBar />
              <span>Ver Reportes Detallados</span>
            </Link>
            <Link to="/categorias" className="action-card">
              <FaTools />
              <span>Gestionar Categorías</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Últimos items agregados */}
      <div className="recent-items">
        <h2>Últimos Items Agregados</h2>
        {loading ? (
          <p>Cargando...</p>
        ) : items.length > 0 ? (
          <table className="items-table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Tipo</th>
                <th>Estado</th>
                <th>Cantidad</th>
                <th>Fecha Registro</th>
              </tr>
            </thead>
            <tbody>
              {items.slice(0, 5).map((item) => (
                <tr key={item._id}>
                  <td>{item.nombre}</td>
                  <td>
                    <span className={`badge tipo-${item.tipo}`}>
                      {item.tipo}
                    </span>
                  </td>
                  <td>
                    <span className={`badge estado-${item.estado}`}>
                      {item.estado.replace('_', ' ')}
                    </span>
                  </td>
                  <td>{item.cantidad}</td>
                  <td>
                    {new Date(item.fechaRegistro).toLocaleDateString('es-ES')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No hay items en el inventario</p>
        )}
        {items.length > 5 && (
          <Link to="/inventario" className="view-all">
            Ver todos los items →
          </Link>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
