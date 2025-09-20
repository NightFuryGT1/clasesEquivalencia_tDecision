// src/envio.js

function validarPeso(pesoKg) {
  if (pesoKg === null || pesoKg === undefined) {
    throw new Error('El peso es requerido');
  }
  if (typeof pesoKg !== 'number' || Number.isNaN(pesoKg)) {
    throw new Error('El peso debe ser numérico');
  }
  if (pesoKg <= 0) {
    throw new Error('El peso debe ser mayor que 0');
  }
  if (pesoKg > 30) {
    throw new Error('No se admiten paquetes de más de 30 kg');
  }
}

function calcularCostoEnvio(pesoKg) {
  validarPeso(pesoKg);
  if (pesoKg <= 1) return 30;
  if (pesoKg <= 5) return 50;
  if (pesoKg <= 20) return 80;
  return 120; // (20,30]
}

module.exports = { calcularCostoEnvio, validarPeso };
