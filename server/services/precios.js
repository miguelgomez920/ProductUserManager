
// Funcion que verifica si se encuentra dentro del rango del descuento
function dentroDeRango(fecha, ini, fin) {
  if (!ini && !fin) return true; //no hay restriccion de rango
  const t = new Date(fecha || Date.now()); //Convierte la fecha en un objeto Date. Si fecha no está definida, usa la fecha y hora actuales (Date.now()).
  if (ini && t < new Date(ini)) return false; // Significa que en el fecha actual no se encuentra dentro del rango
  if (fin && t > new Date(fin)) return false; 
  return true; //si paso todos los if o condiciones, significa que si se encuentra dentro del rango de descuento
}

// Funcion que verifica si 
function isPromoActiva(prod) {
  if (!prod.promo_activa) return false; // verifica si la promocion si existe, es decir, si esta activa
  return dentroDeRango(Date.now(), prod.promo_inicio, prod.promo_fin); //Si esta activa tambien tiene que verificar que si este dentro del rango de la promocion
}

// Funcion que calcula el precio de un producto con el descuento aplicado
function precioFinal(precio, descuento_pct) {
  const p = Number(precio);
  const d = Math.max(0, Math.min(Number(descuento_pct || 0), 100)); //Convierte descuento_pct en número, o 0 si no existe, y Asegura que el descuento quede entre 0 y 100 usando Math.min y Math.max.
  const precioFinal = p * (1 - d / 100); // indentificamos el descuento y a este le restamos el 100% que es 1 en decimal, para saber cual es el precio final del producto
  return Math.max(0, Math.round(precioFinal * 100) / 100); // redondea el precio a 2 decimales
}

module.exports = { isPromoActiva, precioFinal };