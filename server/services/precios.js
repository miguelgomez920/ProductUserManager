function dentroDeRango(fecha, ini, fin) {
  if (!ini && !fin) return true;
  const t = new Date(fecha || Date.now());
  if (ini && t < new Date(ini)) return false;
  if (fin && t > new Date(fin)) return false;
  return true;
}

function isPromoActiva(prod) {
  if (!prod.promo_activa) return false;
  return dentroDeRango(Date.now(), prod.promo_inicio, prod.promo_fin);
}

function precioFinal(precio, descuento_pct) {
  const p = Number(precio);
  const d = Math.max(0, Math.min(Number(descuento_pct || 0), 100));
  const pf = p * (1 - d / 100);
  return Math.max(0, Math.round(pf * 100) / 100);
}

module.exports = { isPromoActiva, precioFinal };