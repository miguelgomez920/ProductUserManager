const express = require('express')
const cors = require('cors')
require('dotenv').config();

const authRoutes = require('./routes/authRoutes') // Rutas de autenticación
const productRoutes = require('./routes/productRoutes')
const userRoutes = require('./routes/userRoutes')

// Crear aplicación Express
const app = express();

// Puerto (con fallback en caso de que no esté definido en .env)
const port = process.env.PORT || 3306;

// ========== MIDDLEWARES =============
// Permitir peticiones desde otros dominios
app.use(cors())
// Middleware para parsear JSON en request.body
app.use(express.json())


//=========== RUTAS ===============
app.use("/api/auth", authRoutes )
app.use("/api/productos", productRoutes)
app.use("/api/usuarios", userRoutes)

// Ruta de prueba (opcional)
app.get("/", (req, res) => {
  res.send("API funcionando 🚀");
});


//========== INICIAR SERVIDOR ============
app.listen(port, ()=>{
    console.log(`Servidor escuchando en el puerto ${port}`)
});
