
const pool = require('../db/dbConfig')

/**
 * User Data Access Object (DAO)
 * 
 * Esta clase se encarga de la interacción directa con la base de datos
 * relacionada con la entidad "usuarios".
 */

class User {

//METODOS


//Crear un nuevo usuario en la base de datos

    async createUser(nombre, correo, hashedPassword) {
        const role = "empleado"
        const sql = "INSERT INTO usuarios (nombre, correo, password, role) VALUES (?, ?, ?, ?) ";
        const [result] = await pool.query(sql, [nombre, correo, hashedPassword, role]);
        return result;
    }


//Busca un usuario en la base de datos por su correo electrónico

    async findByEmail(correo){
        const sql = "SELECT * FROM usuarios WHERE correo = ?"
        const [result] = await pool.query(sql, [correo]);
        return result;
    }

//Busca un usuario en la base de datos por su numero Id

    async findById(id){
        const sql = "SELECT * FROM usuarios WHERE id = ?"
        const [result] = await pool.query(sql, [id]);
        return result;
    }

//Obtiene todos los usuarios de la base de datos


    async getAllUsers(){
        const sql = "SELECT * FROM usuarios";
        const [result] = await pool.query(sql);
        return result;
    }

//Actualiza un usuario en la base de datos

    async updateUser(nombre, correo, password, role, id){
        const sql = "UPDATE usuarios SET nombre = ? , correo = ? , password = ? , role = ?  WHERE id = ?";
        const [result] = await pool.query(sql, [nombre, correo, password, role, id ] ) 
        return result;
    }

//Eliminar un usuario de la base de datos

    async deleteUser(id){
        const sql = "DELETE FROM usuarios WHERE id = ?";
        pool.query(sql, [id])
    }
 

}

// Exportamos una única instancia de User
module.exports = new User();