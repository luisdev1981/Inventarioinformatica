import React from 'react';

const EstadisticasChart = ({ data }) => {
  if (!data) {
    return <p>Cargando gráficos...</p>;
  }

  return (
    <div className="estadisticas-chart">
      <h3>Visualización de Datos</h3>
      <div className="chart-placeholder">
        <p>Gráficos de estadísticas cargarán aquí.</p>
        <p><strong>Total de items:</strong> {data.totalItems || 0}</p>
        <p><strong>Valor total:</strong> ${(data.valorTotal || 0).toLocaleString('es-ES')}</p>
        
        <div style={{marginTop: '20px'}}>
          <h4>Distribución por Estado:</h4>
          <ul>
            {(data.porEstado || []).map((item) => (
              <li key={item._id}>
                {item._id.replace('_', ' ')}: {item.count} items
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default EstadisticasChart;
