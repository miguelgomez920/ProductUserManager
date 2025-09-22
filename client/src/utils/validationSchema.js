import * as Yup from "yup";

//Validaciones del registro
export const registerSchema = Yup.object().shape({
  nombre: Yup.string()
    .required("El nombre de usuario es obligatorio")
    .min(3, "El usuario debe tener al menos 3 caracteres")
    .max(40, "El usuario no puede tener más de 40 caracteres")
    .matches(/^[a-zA-Z\sáéíóúÁÉÍÓÚñÑ]+$/, "El nombre solo puede contener letras y espacios"),
  
  correo: Yup.string()
    .required("El correo electrónico es obligatorio")
    .email("Debe ser un correo electrónico válido"),

  password: Yup.string()
    .required("La contraseña es obligatoria")
    .min(6, "Debe tener al menos 6 caracteres")
    .matches(/\d/, "Debe contener al menos un número")
    .matches(/[A-Z]/, "Debe contener al menos una letra mayúscula")
    .matches(/[a-z]/, "Debe contener al menos una letra minúscula")
    .matches(/[@$!%*?&#]/, "Debe contener al menos un carácter especial (@$!%*?&#)"),

  confirmPassword: Yup.string()
    .required("Debe confirmar la contraseña")
    .oneOf([Yup.ref("password"), null], "Las contraseñas no coinciden"),

});

//Validaciones del login
export const loginSchema = Yup.object().shape({
  email: Yup.string()
    .required("El correo electrónico es obligatorio")
    .email("Debe ser un correo electrónico válido"),

  password: Yup.string()
    .required("La contraseña es obligatoria")
});

//validaciones de la gestion de productos
export const productSchema = Yup.object().shape({
  nombre: Yup.string() // Con el Yup.number, estamos pasando (casteando) automaticamente el valor a tipo string, antes de ejecutar la funcion updateProducto o handleCreate
    .required("El nombre es obligatorio")
    .min(3, "El nombre debe tener al menos 3 caracteres")
    .max(50, "El nombre no puede superar los 50 caracteres"),

  precio: Yup.number() // Con el Yup.number, estamos pasando (casteando) automaticamente el valor a tipo number
    .required("El precio es obligatorio")
    .typeError("El precio debe ser un número")
    .positive("El precio debe ser mayor a 0"),

  categoria: Yup.string()
    .required("La categoría es obligatoria"),

  cantidad: Yup.number()
    .required("La cantidad es obligatoria")
    .typeError("La cantidad debe ser un número")
    .min(0, "La cantidad no puede ser negativa"),

  descuento_pct: Yup.number()
    .typeError("El descuento debe ser un número")
    .min(0, "El descuento no puede ser negativo")
    .max(90, "El descuento no puede superar el 90%")
    .optional(),

  promo_activa: Yup.boolean()
    .typeError("El valor de promoción activa debe ser verdadero o falso"),

  promo_inicio: Yup.date()
    .nullable()
    .typeError("La fecha de inicio de la promoción no es válida"),

  promo_fin: Yup.date()
    .nullable()
    .typeError("La fecha de fin de la promoción no es válida"),

});

//validaciones de la gestion de usuarios
export const editUserSchema = Yup.object().shape({
  nombre: Yup.string().required("El nombre de usuario es obligatorio")
  .min(3, "El usuario debe tener al menos 3 caracteres")
  .max(40, "El usuario no puede tener más de 40 caracteres")
  .matches(/^[a-zA-Z\sáéíóúÁÉÍÓÚñÑ]+$/, "El nombre solo puede contener letras y espacios"),

  correo: Yup.string().email("Correo inválido").required("El correo electronico es obligatorio")
  .email("Debe ser un correo electrónico válido"),

  // password: Yup.string().optional(), // <-- opcional en edición

    password: Yup.string()
    .required("La contraseña es obligatoria")
    .min(6, "Debe tener al menos 6 caracteres")
    .matches(/\d/, "Debe contener al menos un número")
    .matches(/[A-Z]/, "Debe contener al menos una letra mayúscula")
    .matches(/[a-z]/, "Debe contener al menos una letra minúscula")
    .matches(/[@$!%*?&#]/, "Debe contener al menos un carácter especial (@$!%*?&#)"),

  role: Yup.string().required("El rol es obligatorio"),
});

