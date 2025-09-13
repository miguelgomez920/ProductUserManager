const express = require("express");
const router = express.Router(); // Instancia del enrutador de Express
const userController = require('../controllers/userController');
const verifyToken = require("../middlewares/verifyToken.js");
const checkRole = require("../middlewares/checkRole.js");

// Middlewares de validación para las rutas de usuarios
const { validacionUsuario } = require("../middlewares/validacionesUser");

router.get( "/getAllUsers", verifyToken, checkRole(["admin"]), userController.getAllUsers )
router.put( "/:id", verifyToken, checkRole(["admin"]),validacionUsuario, userController.updateUser )
router.delete( "/:id", verifyToken, checkRole(["admin"]), userController.deleteUser )

module.exports = router;