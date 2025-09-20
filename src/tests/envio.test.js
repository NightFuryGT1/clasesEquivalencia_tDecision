// __tests__/envio.test.js
const { calcularCostoEnvio } = require('../envio');

describe('calcularCostoEnvio - CE y valores frontera', () => {
  // CE válidas
  test('CE1 (0,1]: 0.5 => Q30', () => {
    expect(calcularCostoEnvio(0.5)).toBe(30);
  });

  test('CE2 (1,5]: 3 => Q50', () => {
    expect(calcularCostoEnvio(3)).toBe(50);
  });

  test('CE3 (5,20]: 10 => Q80', () => {
    expect(calcularCostoEnvio(10)).toBe(80);
  });

  test('CE4 (20,30]: 25 => Q120', () => {
    expect(calcularCostoEnvio(25)).toBe(120);
  });

  // Fronteras clave
  test('0.0001 => Q30', () => {
    expect(calcularCostoEnvio(0.0001)).toBe(30);
  });

  test('1 => Q30', () => {
    expect(calcularCostoEnvio(1)).toBe(30);
  });

  test('1.0001 => Q50', () => {
    expect(calcularCostoEnvio(1.0001)).toBe(50);
  });

  test('5 => Q50', () => {
    expect(calcularCostoEnvio(5)).toBe(50);
  });

  test('5.0001 => Q80', () => {
    expect(calcularCostoEnvio(5.0001)).toBe(80);
  });

  test('20 => Q80', () => {
    expect(calcularCostoEnvio(20)).toBe(80);
  });

  test('20.0001 => Q120', () => {
    expect(calcularCostoEnvio(20.0001)).toBe(120);
  });

  test('30 => Q120', () => {
    expect(calcularCostoEnvio(30)).toBe(120);
  });

  // Inválidos
  test('0 => error', () => {
    expect(() => calcularCostoEnvio(0)).toThrow(/mayor que 0/i);
  });

  test('30.0001 => error', () => {
    expect(() => calcularCostoEnvio(30.0001)).toThrow(/más de 30 kg/i);
  });

  test('"5" => error', () => {
    expect(() => calcularCostoEnvio("5")).toThrow(/numérico/i);
  });

  test('NaN => error', () => {
    expect(() => calcularCostoEnvio(NaN)).toThrow(/numérico/i);
  });

  test('null => error', () => {
    expect(() => calcularCostoEnvio(null)).toThrow(/requerido/i);
  });

  test('undefined => error', () => {
    expect(() => calcularCostoEnvio(undefined)).toThrow(/requerido/i);
  });
});
