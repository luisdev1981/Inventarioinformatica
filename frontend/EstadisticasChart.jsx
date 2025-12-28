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
        <p>Total de items: {data.totalItems || 0}</p>
        <p>Valor total: ${(data.valorTotal || 0).toLocaleString('es-ES')}</p>
      </div>
    </div>
  );
};

export default EstadisticasChart;
