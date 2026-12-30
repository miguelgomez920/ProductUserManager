const user = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require("jsonwebtoken");
const { validationResult } = require("express-validator");  // Para manejar errores de validaciones

module.exports = {

    // ================= Registrar un nuevo usuario ===================
    createUser : async (req, res) => {

        //verificar si hubo errores obtenidos en la validacion con el express validator 
        const errores = validationResult(req);
        if(!errores.isEmpty()){
            return res.status(400).json({errores: errores.array()}); //le damos la cliente los errores de la validacion
        }

        const {nombre, correo, password} = req.body;

        
        try {    
            // 1. Verificar si el correo ya existe
            const correoBD = await user.findByEmail(correo);           
            if(correoBD.length > 0) {
                return res.status(409).json({ message: "El correo ya está registrado" });
            }
            // 2. Encriptar la contraseña           
           const hashedPassword = await bcrypt.hash(password, 10)
            // 3. Guardar el usuario
           await user.createUser(nombre, correo, hashedPassword);
           res.status(201).json({ message: "Usuario registrado con éxito" });         
        } catch (error) {
            console.error("Error en createUser:", error);
            return res.status(500).json({ message: "Error al crear usuario" });
        }
    },
 
    //=================== Login de usuario =====================
    loginUser : async (req, res)=>{

        console.log("JWT_SECRET:", process.env.JWT_SECRET);
        console.log("BODY:", req.body);

        console.log("➡️ Entró a loginUser", req.body);

        const errores = validationResult(req);
        if(!errores.isEmpty()){
            return res.status(400).json({errores: errores.array()})
        }

        const {correo, password} = req.body;
                    
        try {  
            // 1. Verificar si existe el usuario      
            const result = await user.findByEmail(correo);
            if(result.length === 0 ) {return res.status(404).json({ message: "Usuario no encontrado" })}
            
            const usuario = result[0];
            
            // 2. Validar contraseña
            const passwordValida = await bcrypt.compare(password, usuario.password);           
            if (!passwordValida) { return res.status(401).json({ message: "Credenciales incorrectas" })};

            // 3. Generar token
            const token = jwt.sign({ id: usuario.id, role: usuario.role, correo: usuario.correo }, process.env.JWT_SECRET, { expiresIn: "1h" });
            res.status(200).json({ 
                message: "Usuario logueado con éxito",
                token, 
                usuario: { id: usuario.id, role: usuario.role, nombre: usuario.nombre, correo: usuario.correo } }); 
        } catch (error) {
            
            console.error("Error en loginUser:", error);
            return res.status(500).json({ message: "Error al loguear usuario" });
        }
    } 

}


