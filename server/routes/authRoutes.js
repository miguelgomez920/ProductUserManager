const express = require("express");
const router = express.Router(); // Instancia del enrutador de Express
const authController = require('../controllers/authController');

// Middlewares de validación para las rutas de autenticación
const { validacionRegistro, validacionLogin} = require("../middlewares/validacionesAuth");

//========== RUTAS DE AUTENTICACIÓN ===============
// Registrar un nuevo usuario
router.post("/register", validacionRegistro, authController.createUser )

// Iniciar sesión de un usuario
router.post("/login", validacionLogin, authController.loginUser )

module.exports = router;