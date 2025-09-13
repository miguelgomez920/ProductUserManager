const { validationResult } = require('express-validator');
const product = require('../models/Product')


module.exports = {

    createProduct : async (req, res) => {
        //verificar si hubo errores obtenidos en la validacion con el express validator
        const errores = validationResult(req);
        if(!errores.isEmpty()){
            return res.status(400).json({errores: errores.array()}); //le damos la cliente los errores de la validacion
        }

        const {nombre, precio, categoria, cantidad, descripcion} = req.body;
        console.log("peticion recibida con exito");

        try {           
            await product.createProduct(nombre, precio, categoria, cantidad, descripcion); 
            res.status(200).json({message: "Producto creado con exito"})
        } catch (error) {   
                console.error("Error en CreateProduct:", error);
                return res.status(500).json({ message: "Error al registrar producto" });
        }
    },

    getAllProducts : async (req, res) => {
        try {
           const result = await product.getAllProducts();
           res.status(200).json(result);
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
        const {nombre, precio, categoria, cantidad, descripcion} = req.body;

        try {
            const result = await product.updateProduct(id, nombre, precio, categoria, cantidad, descripcion);
            res.status(200).json(result);            
        } catch (error) {
            console.error("Error en updateProduct:", error);
            return res.status(500).json({ message: "Error al actualizar el producto" }); 
        }
    }
}

