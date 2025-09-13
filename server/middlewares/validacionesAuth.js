const { body } = require("express-validator"); //Importa la función body del paquete express-validator, que se usa para validar los campos del req.body.

// ================== Validaciones para registro ====================
exports.validacionRegistro = [
  body("nombre")
    .notEmpty().withMessage("El nombre es obligatorio")
    .isLength({ min: 3 }).withMessage("El nombre debe tener al menos 3 caracteres")
    .isLength({ max: 40 }).withMessage("El usuario no puede tener más de 40 caracteres")
    .matches(/^[a-zA-Z\sáéíóúÁÉÍÓÚñÑ]+$/).withMessage("El nombre solo puede contener letras y espacios"),

  body("correo")
    .notEmpty().withMessage("El correo electrónico es obligatorio")
    .isEmail().withMessage("Debe ser un correo electrónico válido")
    .normalizeEmail(), //Quita espacios innecesarios (al inicio o final), Convierte mayúsculas a minúsculas (los correos no distinguen mayúsculas/minúsculas), Elimina alias innecesarios (como +prueba en Gmail, que no afecta al correo real).

  body("password")
    .notEmpty().withMessage("La contraseña es obligatoria")
    .isLength({ min: 6 }).withMessage("La contraseña debe tener mínimo 6 caracteres")
    .matches(/\d/).withMessage("La contraseña debe contener al menos un número")
    .matches(/[A-Z]/).withMessage("La contraseña debe contener al menos una letra mayúscula")
    .matches(/[a-z]/).withMessage("La contraseña debe contener al menos una letra minúscula")
    .matches(/[@$!%*?&#]/).withMessage("La contraseña debe contener al menos un carácter especial (@$!%*?&#)")
];

// ================== Validaciones para login ======================
exports.validacionLogin = [
  body("correo")
    .notEmpty().withMessage("El correo es obligatorio")
    .isEmail().withMessage("El correo no es válido")
    .normalizeEmail(),

  body("password")
    .notEmpty().withMessage("La contraseña es obligatoria")
];