import React from 'react';
import { useInventario } from '../context/InventarioContext';
import { FaChartBar, FaBox, FaTools, FaExclamationTriangle } from 'react-icons/fa';
import EstadisticasChart from '../components/EstadisticasChart';

const Estadisticas = () => {
  const { estadisticas, obtenerEstadisticas, loading } = useInventario();

  React.useEffect(() => {
    obtenerEstadisticas();
  }, [obtenerEstadisticas]);

  return (
    <div className="estadisticas-page">
      <h1><FaChartBar /> Estadísticas del Inventario</h1>
      
      {loading ? (
        <p>Cargando estadísticas...</p>
      ) : estadisticas ? (
        <>
          <div className="resumen-estadisticas">
            <div className="resumen-card">
              <FaBox />
              <h3>Total de Items</h3>
              <p className="numero-grande">{estadisticas.totalItems || 0}</p>
            </div>
            <div className="resumen-card">
              <FaTools />
              <h3>Valor Total</h3>
              <p className="numero-grande">
                ${(estadisticas.valorTotal || 0).toLocaleString('es-ES')}
              </p>
            </div>
          </div>

          <EstadisticasChart data={estadisticas} />

          <div className="tablas-estadisticas">
            <div className="tabla-container">
              <h3>Distribución por Estado</h3>
              <table className="tabla-estadistica">
                <thead>
                  <tr>
                    <th>Estado</th>
                    <th>Cantidad</th>
                    <th>Porcentaje</th>
                  </tr>
                </thead>
                <tbody>
                  {(estadisticas.porEstado || []).map((item) => (
                    <tr key={item._id}>
                      <td>
                        <span className={`badge estado-${item._id}`}>
                          {item._id.replace('_', ' ')}
                        </span>
                      </td>
                      <td>{item.count}</td>
                      <td>
                        {((item.count / estadisticas.totalItems) * 100).toFixed(1)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="tabla-container">
              <h3>Distribución por Tipo</h3>
              <table className="tabla-estadistica">
                <thead>
                  <tr>
                    <th>Tipo</th>
                    <th>Cantidad</th>
                    <th>Porcentaje</th>
                  </tr>
                </thead>
                <tbody>
                  {(estadisticas.porTipo || []).map((item) => (
                    <tr key={item._id}>
                      <td>
                        <span className={`badge tipo-${item._id}`}>
                          {item._id}
                        </span>
                      </td>
                      <td>{item.count}</td>
                      <td>
                        {((item.count / estadisticas.totalItems) * 100).toFixed(1)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        <p>No hay datos estadísticos disponibles.</p>
      )}
    </div>
  );
};

export default Estadisticas;
