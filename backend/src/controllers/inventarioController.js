const Inventario = require('../models/Inventario');
const Categoria = require('../models/Categoria');

// Obtener todos los items del inventario
const obtenerInventario = async (req, res) => {
  try {
    const { estado, tipo, categoria } = req.query;
    let filtro = {};

    if (estado) filtro.estado = estado;
    if (tipo) filtro.tipo = tipo;
    if (categoria) filtro.categoria = categoria;

    const inventario = await Inventario.find(filtro)
      .populate('categoria', 'nombre descripcion')
      .sort({ fechaRegistro: -1 });

    res.json({
      success: true,
      count: inventario.length,
      data: inventario
    });
  } catch (error) {
    console.error('Error al obtener inventario:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener el inventario',
      error: error.message
    });
  }
};

// Obtener un item por ID
const obtenerItemPorId = async (req, res) => {
  try {
    const item = await Inventario.findById(req.params.id)
      .populate('categoria', 'nombre descripcion');

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item no encontrado'
      });
    }

    res.json({
      success: true,
      data: item
    });
  } catch (error) {
    console.error('Error al obtener item:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener el item',
      error: error.message
    });
  }
};

// Crear un nuevo item
const crearItem = async (req, res) => {
  try {
    // Verificar si la categoría existe
    const categoriaExiste = await Categoria.findById(req.body.categoria);
    if (!categoriaExiste) {
      return res.status(400).json({
        success: false,
        message: 'La categoría especificada no existe'
      });
    }

    const nuevoItem = new Inventario(req.body);
    const itemGuardado = await nuevoItem.save();

    // Popular la categoría para la respuesta
    await itemGuardado.populate('categoria', 'nombre descripcion');

    res.status(201).json({
      success: true,
      message: 'Item creado exitosamente',
      data: itemGuardado
    });
  } catch (error) {
    console.error('Error al crear item:', error);
    res.status(400).json({
      success: false,
      message: 'Error al crear el item',
      error: error.message
    });
  }
};

// Actualizar un item
const actualizarItem = async (req, res) => {
  try {
    if (req.body.categoria) {
      const categoriaExiste = await Categoria.findById(req.body.categoria);
      if (!categoriaExiste) {
        return res.status(400).json({
          success: false,
          message: 'La categoría especificada no existe'
        });
      }
    }

    const itemActualizado = await Inventario.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('categoria', 'nombre descripcion');

    if (!itemActualizado) {
      return res.status(404).json({
        success: false,
        message: 'Item no encontrado'
      });
    }

    res.json({
      success: true,
      message: 'Item actualizado exitosamente',
      data: itemActualizado
    });
  } catch (error) {
    console.error('Error al actualizar item:', error);
    res.status(400).json({
      success: false,
      message: 'Error al actualizar el item',
      error: error.message
    });
  }
};

// Eliminar un item
const eliminarItem = async (req, res) => {
  try {
    const itemEliminado = await Inventario.findByIdAndDelete(req.params.id);

    if (!itemEliminado) {
      return res.status(404).json({
        success: false,
        message: 'Item no encontrado'
      });
    }

    res.json({
      success: true,
      message: 'Item eliminado exitosamente',
      data: itemEliminado
    });
  } catch (error) {
    console.error('Error al eliminar item:', error);
    res.status(500).json({
      success: false,
      message: 'Error al eliminar el item',
      error: error.message
    });
  }
};

// Obtener estadísticas
const obtenerEstadisticas = async (req, res) => {
  try {
    const totalItems = await Inventario.countDocuments();
    const porEstado = await Inventario.aggregate([
      { $group: { _id: '$estado', count: { $sum: 1 } } }
    ]);
    const porTipo = await Inventario.aggregate([
      { $group: { _id: '$tipo', count: { $sum: 1 } } }
    ]);
    const valorTotal = await Inventario.aggregate([
      { $group: { _id: null, total: { $sum: { $multiply: ['$precio', '$cantidad'] } } } }
    ]);

    res.json({
      success: true,
      data: {
        totalItems,
        porEstado,
        porTipo,
        valorTotal: valorTotal[0]?.total || 0
      }
    });
  } catch (error) {
    console.error('Error al obtener estadísticas:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener estadísticas',
      error: error.message
    });
  }
};

// Controladores para categorías
const obtenerCategorias = async (req, res) => {
  try {
    const categorias = await Categoria.find().sort({ nombre: 1 });
    res.json({
      success: true,
      count: categorias.length,
      data: categorias
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener categorías',
      error: error.message
    });
  }
};

const crearCategoria = async (req, res) => {
  try {
    const categoria = new Categoria(req.body);
    const categoriaGuardada = await categoria.save();
    res.status(201).json({
      success: true,
      message: 'Categoría creada exitosamente',
      data: categoriaGuardada
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error al crear categoría',
      error: error.message
    });
  }
};

module.exports = {
  obtenerInventario,
  obtenerItemPorId,
  crearItem,
  actualizarItem,
  eliminarItem,
  obtenerEstadisticas,
  obtenerCategorias,
  crearCategoria
};
