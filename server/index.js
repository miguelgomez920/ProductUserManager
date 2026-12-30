const express = require('express')
const cors = require('cors')
const pool = require("./db/dbConfig");
require('dotenv').config();


const authRoutes = require('./routes/authRoutes') // Rutas de autenticación
const productRoutes = require('./routes/productRoutes')
const userRoutes = require('./routes/userRoutes')

// Crear aplicación Express
const app = express();

// Puerto (con fallback en caso de que no esté definido en .env)
const port = process.env.PORT || 3002;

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


(async () => {
  try {
    const [usuarios] = await pool.query("SELECT * FROM usuarios");
    console.log("✅ Usuarios en BD:");
    console.table(usuarios); // Más bonito que console.log
  } catch (error) {
    console.error("❌ Error al consultar usuarios:", error.code, error.message);
  }
})();
