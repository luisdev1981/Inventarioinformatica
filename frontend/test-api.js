// Archivo: test-api.js
const testAPI = async () => {
  console.log('🧪 Probando conexión con el backend...');
  
  try {
    // Test 1: Health check
    const healthResponse = await fetch('http://localhost:5000/api/health');
    const healthData = await healthResponse.json();
    console.log('✅ Health check:', healthData);
    
    // Test 2: Obtener inventario
    const inventarioResponse = await fetch('http://localhost:5000/api/inventario');
    const inventarioData = await inventarioResponse.json();
    console.log('✅ Inventario API:', {
      success: inventarioData.success,
      count: inventarioData.count,
      items: inventarioData.data?.length || 0
    });
    
    // Test 3: Mostrar primeros 3 items
    if (inventarioData.data && inventarioData.data.length > 0) {
      console.log('📋 Primeros 3 items:', inventarioData.data.slice(0, 3).map(item => ({
        id: item._id,
        nombre: item.nombre,
        tipo: item.tipo
      })));
    }
    
  } catch (error) {
    console.error('❌ Error en test:', error);
  }
};

// Ejecutar prueba
testAPI();
