const mongoose = require('mongoose');
const Usuario = require('./src/models/Usuario');
require('dotenv').config();

const crearUsuarioAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Conectado a MongoDB');

    // Verificar si ya existe un admin
    const adminExiste = await Usuario.findOne({ email: 'admin@inventario.com' });
    
    if (adminExiste) {
      console.log('⚠️  El usuario admin ya existe');
      process.exit(0);
    }

    // Crear usuario admin
    const admin = new Usuario({
      nombre: 'Administrador Principal',
      email: 'admin@inventario.com',
      password: 'admin123', // Se hasheará automáticamente
      rol: 'admin'
    });

    await admin.save();
    console.log('✅ Usuario admin creado exitosamente');
    console.log('📧 Email: admin@inventario.com');
    console.log('🔑 Password: admin123');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

crearUsuarioAdmin();
