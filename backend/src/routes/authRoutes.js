const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { authMiddleware } = require('../middlewares/authMiddleware');

// Rutas públicas
router.post('/registrar', authController.registrar);
router.post('/login', authController.login);

// Rutas protegidas
router.get('/perfil', authMiddleware, authController.obtenerPerfil);
router.post('/logout', authMiddleware, authController.logout);

module.exports = router;
