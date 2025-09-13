
const { validationResult } = require('express-validator');
const user = require('../models/User')
const bcrypt = require('bcryptjs');

module.exports = {
    

    getAllUsers : async (req, res)=>{
        try {
            const result = await user.getAllUsers();
            res.status(200).json(result);
        } catch (error) {
            console.error("Error en getAllUsers:", error);
            return res.status(500).json({ message: "Error al mostrar los usuarios" });
        }
    },

    updateUser : async (req, res)=>{
        //verificar si hubo errores obtenidos en la validacion con el express validator
        const errores = validationResult(req);
        if(!errores.isEmpty()){
           return res.status(400).json({errores : errores.array()}) //le damos la cliente los errores de la validacion
        }

        const {nombre, correo, password, role} = req.body;
        
        const id= Number(req.params.id); // normaliza tipo
        
        try {
            const correoBD = await user.findByEmail(correo);           
                        if(correoBD.length > 1) { //En este caso ponemos 1, ya que si cuenta el correo del cual vamos a realizar la edicion
                            return res.status(409).json({ message: "El correo ya está registrado" });
                        }
            const result = await user.findById(id);               
            const usuario = result[0];
            // verificar si la contraseña fue cambiada para poder hashearla           
            if (password !== usuario.password) {      
                const hashedPassword = await bcrypt.hash(password, 10)
                await user.updateUser(nombre, correo, hashedPassword, role, id) 
                return res.status(200).json({message : "usuario actualizado con exito"})
            };
            await user.updateUser(nombre, correo, password, role, id) //si la contraseña no se cambio, entonces no hace falta hashearla
            res.status(200).json({message : "usuario actualizado con exito"})
        } catch (error) {
            console.error("Error en updateUser:", error);
            return res.status(500).json({ message: "Error al actualizar el usuario" }); 
        }
    },

    deleteUser : async (req, res) =>{
        try {
            const {id} = req.params;
              await user.deleteUser(id);
              res.status(200).json({message : "usuario eliminado con exito"})           
        } catch (error) {
            console.error("Error en deleteUser:", error);
            return res.status(500).json({ message: "Error al eliminar el usuario" }); 
        }
    }


}