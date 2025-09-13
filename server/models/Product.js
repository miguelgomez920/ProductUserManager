const pool = require('../db/dbConfig')

class Product {

    //METODOS   
    async createProduct (nombre, precio, categoria, cantidad, descripcion) {
        const sql = "INSERT INTO productos (nombre, precio, categoria, cantidad, descripcion) VALUES (?, ?, ?, ?, ?)";
        const [result] = await pool.query(sql, [nombre, precio, categoria, cantidad, descripcion]);
        return result;
    }

    async getAllProducts (){
        const sql = "SELECT * FROM productos";
        const [result] = await pool.query(sql)
        return result;
    }

    async deleteProduct (id){
        const sql = "DELETE FROM productos WHERE id = ?";
        const [result] = await pool.query(sql, [id])
        return result;
    }

    async updateProduct (id, nombre, precio, categoria, cantidad, descripcion) {
        const sql = "UPDATE productos SET nombre = ? , precio = ? , categoria = ? , cantidad = ? , descripcion = ? WHERE id = ?"
        const [result] = await pool.query(sql, [nombre, precio, categoria, cantidad, descripcion, id])
        return result;
    }
}

module.exports = new Product();