const { body } = require("express-validator"); 

exports.validacionUsuario = [
  body("nombre")
    .notEmpty().withMessage("El nombre de usuario es obligatorio")
    .isLength({ min: 3 }).withMessage("El usuario debe tener al menos 3 caracteres")
    .isLength({ max: 40 }).withMessage("El usuario no puede tener más de 40 caracteres")
    .matches(/^[a-zA-Z\sáéíóúÁÉÍÓÚñÑ]+$/).withMessage("El nombre solo puede contener letras y espacios"),

  body("correo")
    .notEmpty().withMessage("El correo electrónico es obligatorio")
    .isEmail().withMessage("Debe ser un correo electrónico válido"),

  body("password")
    .optional() // 👈 si quieres que sea opcional en edición, deja esta línea activa
    .isLength({ min: 6 }).withMessage("Debe tener al menos 6 caracteres")
    .matches(/\d/).withMessage("Debe contener al menos un número")
    .matches(/[A-Z]/).withMessage("Debe contener al menos una letra mayúscula")
    .matches(/[a-z]/).withMessage("Debe contener al menos una letra minúscula")
    .matches(/[@$!%*?&#]/).withMessage("Debe contener al menos un carácter especial (@$!%*?&#)"),

  body("role")
    .notEmpty().withMessage("El rol es obligatorio")
    .isString().withMessage("El rol debe ser un texto"),
];