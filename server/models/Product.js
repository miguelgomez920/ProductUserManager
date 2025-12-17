const pool = require('../db/dbConfig')

class Product {

    //METODOS   
    async createProduct (nombre, precio, categoria, cantidad, descripcion, descuento_pct = 0 , promo_activa = 0, promo_inicio = null, promo_fin = null) {
        const sql = "INSERT INTO productos (nombre, precio, categoria, cantidad, descripcion, descuento_pct, promo_activa, promo_inicio, promo_fin) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";
        const [result] = await pool.query(sql, [nombre, precio, categoria, cantidad, descripcion, descuento_pct, promo_activa, promo_inicio, promo_fin]);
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

    async updateProduct (id, nombre, precio, categoria, cantidad, descripcion, descuento_pct = 0, promo_activa = 0, promo_inicio = null, promo_fin = null) {
        const sql = "UPDATE productos SET nombre = ? , precio = ? , categoria = ? , cantidad = ? , descripcion = ? , descuento_pct=?, promo_activa=?, promo_inicio=?, promo_fin=? WHERE id = ?"
        const [result] = await pool.query(sql, [nombre, precio, categoria, cantidad, descripcion, descuento_pct, promo_activa, promo_inicio, promo_fin, id])
        return result;
    }
}

module.exports = new Product();