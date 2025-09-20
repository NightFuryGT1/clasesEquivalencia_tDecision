// __tests__/descuento.test.js
const { calcularDescuento, aplicarDescuento, esCuponValido } = require('../descuento');

describe('Tabla de decisión - descuentos', () => {
  // R1–R8
  test('R1: <500, no VIP, sin cupón => 0%', () => {
    expect(calcularDescuento(200, false, null)).toBe(0);
  });

  test('R2: <500, no VIP, cupón válido => 10%', () => {
    expect(calcularDescuento(200, false, 'DESC10')).toBe(10);
  });

  test('R3: <500, VIP, sin cupón => 10%', () => {
    expect(calcularDescuento(200, true, null)).toBe(10);
  });

  test('R4: <500, VIP, cupón válido => 20%', () => {
    expect(calcularDescuento(200, true, 'desc10')).toBe(20);
  });

  test('R5: ≥500, no VIP, sin cupón => 10%', () => {
    expect(calcularDescuento(500, false, null)).toBe(10);
  });

  test('R6: ≥500, no VIP, cupón válido => 20%', () => {
    expect(calcularDescuento(500, false, 'DESC10')).toBe(20);
  });

  test('R7: ≥500, VIP, sin cupón => 20%', () => {
    expect(calcularDescuento(500, true, null)).toBe(20);
  });

  test('R8: ≥500, VIP, cupón válido => 30% (tope)', () => {
    expect(calcularDescuento(500, true, 'DESC10')).toBe(30);
  });

  // Adicionales
  test('aplicarDescuento: 1000, VIP + cupón => Q700.00', () => {
    expect(aplicarDescuento(1000, true, 'DESC10')).toBe(700.00);
  });

  test('Cupón inválido no suma', () => {
    expect(calcularDescuento(600, true, 'OTRO')).toBe(20);
  });

  test('Monto negativo => error', () => {
    expect(() => calcularDescuento(-1, false, null)).toThrow(/no negativo/i);
  });

  test('NaN => error', () => {
    expect(() => calcularDescuento(NaN, false, null)).toThrow(/numérico/i);
  });

  test('esCuponValido tolera espacios/minúsculas', () => {
    expect(esCuponValido('  desc10 ')).toBe(true);
  });
});
