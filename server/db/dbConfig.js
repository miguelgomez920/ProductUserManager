const mysql = require("mysql2/promise");
require('dotenv').config();

// Configurar la conexión
const pool= mysql.createPool({
  host:process.env.DB_HOST,
  port:process.env.DB_PORT,
  user:process.env.DB_USER,
  password:process.env.DB_PASSWORD,
  database:process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// const getUsuarios = async ()=>{
//   try {
//       const [result] = await pool.query ("SELECT * from usuarios");
//       console.log(result)
//   } catch (error) {
//       console.error(error)
//   }
// }

// getUsuarios();

module.exports = pool ;

