const express = require('express');
const router = express.Router();
const inventarioController = require('../controllers/inventarioController');

// Rutas para inventario
router.get('/', inventarioController.obtenerInventario);
router.get('/estadisticas', inventarioController.obtenerEstadisticas);
router.get('/:id', inventarioController.obtenerItemPorId);
router.post('/', inventarioController.crearItem);
router.put('/:id', inventarioController.actualizarItem);
router.delete('/:id', inventarioController.eliminarItem);

// Rutas para categorías
router.get('/categorias/listar', inventarioController.obtenerCategorias);
router.post('/categorias/crear', inventarioController.crearCategoria);

module.exports = router;
