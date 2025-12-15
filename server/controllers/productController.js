const { validationResult } = require('express-validator');
const product = require('../models/Product')
const { isPromoActiva, precioFinal } = require('../services/precios');

module.exports = {

    createProduct : async (req, res) => {
        //verificar si hubo errores obtenidos en la validacion con el express validator
        const errores = validationResult(req);
        if(!errores.isEmpty()){
            return res.status(400).json({errores: errores.array()}); //le damos la cliente los errores de la validacion
        }

        const {nombre, precio, categoria, cantidad, descripcion, descuento_pct = 0, promo_activa = 0, promo_inicio = null, promo_fin = null } = req.body;
        console.log("peticion recibida con exito");

        try {           
            await product.createProduct(nombre, precio, categoria, cantidad, descripcion, descuento_pct, promo_activa, promo_inicio, promo_fin); 
            res.status(201).json({message: "Producto creado con exito"})
        } catch (error) {   
                console.error("Error en CreateProduct:", error);
                return res.status(500).json({ message: "Error al registrar producto" });
        }
    },

    getAllProducts : async (req, res) => {
        try {
            const rows = await product.getAllProducts();
            const data = rows.map(p => {
            const activa = isPromoActiva(p); //para saber si cada producto tiene un descuento activo en el momento

            return {
            ...p, //Hacemos un spread operator, que es que entregamos un objeto clonado que tiene todas las propiedades del producto
            descuento_aplica: activa,
            precio_final: activa ? precioFinal(p.precio, p.descuento_pct) : Number(p.precio)
            };
        });
        res.status(200).json(data);
    
        //   console.log(JSON.parse(JSON.stringify(result))); // objetos planos
        } catch (error) {
            console.error("Error en getAllProducts:", error);
            return res.status(500).json({ message: "Error al mostrar los productos" });
        }
    },

    deleteProduct : async (req, res) =>{
        const {id} = req.params;   
        try {
            const result= await product.deleteProduct(id);
            res.status(200).json(result);
        } catch (error) {
            console.error("Error en deleteProduct:", error);
            return res.status(500).json({ message: "Error al eliminar el producto" });
        }
    }, 

    updateProduct : async (req, res)=>{
        const errores = validationResult(req);
        if(!errores.isEmpty()){
            return res.status(400).json({errores: errores.array()}); //le damos la cliente los errores de la validacion
        }

        const {id} = req.params;
        const {nombre, precio, categoria, cantidad, descripcion, descuento_pct = 0, promo_activa = 0, promo_inicio = null, promo_fin = null } = req.body;

        try {
            const result = await product.updateProduct(id, nombre, precio, categoria, cantidad, descripcion, descuento_pct, promo_activa, promo_inicio, promo_fin);
            res.status(200).json(result);            
        } catch (error) {
            console.error("Error en updateProduct:", error);
            return res.status(500).json({ message: "Error al actualizar el producto" }); 
        }
    }
}

