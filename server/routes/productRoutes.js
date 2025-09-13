const express = require("express");
const router = express.Router(); // Instancia del enrutador de Express
const productController = require('../controllers/productController')
const verifyToken = require("../middlewares/verifyToken.js");
const checkRole = require("../middlewares/checkRole.js");

// Middlewares de validación para las rutas de productos
const {validacionProducto} = require ('../middlewares/validacionesProduct')

//========== RUTAS DE PRODUCTOS ===============
// Registrar un nuevo producto
router.post("/createProduct", verifyToken, checkRole(["admin", "empleado"]), validacionProducto, productController.createProduct ) //solo usamos el validacionProducto en el post y put ya que lo que queremos el validar lo que nos llega de la peticion en el body
router.get("/getAllProducts", verifyToken, checkRole(["admin", "empleado"]), productController.getAllProducts )
router.delete("/:id", verifyToken, checkRole(["admin", "empleado"]), productController.deleteProduct )
router.put("/:id",verifyToken, checkRole(["admin","empleado"]), validacionProducto, productController.updateProduct )

module.exports = router;