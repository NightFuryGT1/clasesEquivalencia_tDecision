// src/descuento.js

function esCuponValido(cupon) {
  return typeof cupon === 'string' && cupon.trim().toUpperCase() === 'DESC10';
}

function descuentoBase(monto, esVip) {
  const c1 = typeof monto === 'number' && monto >= 500;
  const c2 = !!esVip;

  if (c1 && c2) return 20;
  if (c1 || c2) return 10;
  return 0;
}

/** % total de descuento (cap 30%) */
function calcularDescuento(monto, esVip, cupon) {
  if (typeof monto !== 'number' || Number.isNaN(monto) || monto < 0) {
    throw new Error('El monto debe ser numérico y no negativo');
  }
  let porcentaje = descuentoBase(monto, esVip);
  if (esCuponValido(cupon)) porcentaje += 10;
  if (porcentaje > 30) porcentaje = 30;
  return porcentaje;
}

function aplicarDescuento(monto, esVip, cupon) {
  const pct = calcularDescuento(monto, esVip, cupon);
  const factor = (100 - pct) / 100;
  return Number((monto * factor).toFixed(2));
}

module.exports = { calcularDescuento, aplicarDescuento, esCuponValido, descuentoBase };
