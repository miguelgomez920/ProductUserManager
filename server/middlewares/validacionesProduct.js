const { body } = require("express-validator"); 

exports.validacionProducto = [
  body("nombre")
    .notEmpty().withMessage("El nombre es obligatorio")
    .isString().withMessage("El nombre debe ser un texto")
    .isLength({ min: 3 }).withMessage("El nombre debe tener al menos 3 caracteres")
    .isLength({ max: 50 }).withMessage("El nombre no puede superar los 50 caracteres"),

  body("precio")
    .notEmpty().withMessage("El precio es obligatorio")
    .isFloat({ gt: 0 }).withMessage("El precio debe ser un número mayor a 0"),

  body("categoria")
    .notEmpty().withMessage("La categoría es obligatoria")
    .isString().withMessage("La categoría debe ser un texto"),

  body("cantidad")
    .notEmpty().withMessage("La cantidad es obligatoria")
    .isInt({ min: 0 }).withMessage("La cantidad debe ser un número entero y no puede ser negativa"),

  body('descuento_pct').optional().isFloat({ min: 0, max: 90 }),

  body('promo_activa').optional().isBoolean(),

  body('promo_inicio').optional().isISO8601(),
  
  body('promo_fin').optional().isISO8601(),
];

