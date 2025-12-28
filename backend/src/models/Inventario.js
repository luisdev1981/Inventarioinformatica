const mongoose = require('mongoose');

const inventarioSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: [true, 'El nombre es requerido'],
    trim: true,
    maxlength: [100, 'El nombre no puede exceder 100 caracteres']
  },
  descripcion: {
    type: String,
    trim: true,
    maxlength: [500, 'La descripción no puede exceder 500 caracteres']
  },
  categoria: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Categoria',
    required: true
  },
  tipo: {
    type: String,
    enum: ['herramienta', 'repuesto', 'consumible'],
    required: true
  },
  estado: {
    type: String,
    enum: ['nuevo', 'usado', 'en_reparacion', 'danado'],
    default: 'nuevo',
    required: true
  },
  cantidad: {
    type: Number,
    required: true,
    min: [0, 'La cantidad no puede ser negativa'],
    default: 1
  },
  ubicacion: {
    type: String,
    trim: true,
    maxlength: [100, 'La ubicación no puede exceder 100 caracteres']
  },
  numeroSerie: {
    type: String,
    trim: true,
    unique: true,
    sparse: true
  },
  fechaAdquisicion: {
    type: Date,
    default: Date.now
  },
  proveedor: {
    type: String,
    trim: true
  },
  precio: {
    type: Number,
    min: [0, 'El precio no puede ser negativo'],
    default: 0
  },
  observaciones: {
    type: String,
    trim: true
  },
  fechaRegistro: {
    type: Date,
    default: Date.now
  },
  ultimaActualizacion: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: false
});

// Actualizar ultimaActualizacion antes de guardar
inventarioSchema.pre('save', function(next) {
  this.ultimaActualizacion = Date.now();
  next();
});

inventarioSchema.pre('findOneAndUpdate', function(next) {
  this.set({ ultimaActualizacion: Date.now() });
  next();
});

module.exports = mongoose.model('Inventario', inventarioSchema);
