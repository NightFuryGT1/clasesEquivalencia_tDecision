# Paquetería Rápida GT — QA

## Enunciado Integrado
(Replica o resume lo de docs/ENUNCIADO.md)

## Diseño de Pruebas
- **Clases de Equivalencia (CE1–CE7)** y **Valores Frontera** (lista de límites).
- **Tabla de decisión** (R1–R8) con % esperados.

## Trazabilidad (ejemplo)
- CE1 → `envio.test.js` → "0.5 => Q30"
- Frontera 1→1.0001 → `envio.test.js` → "1.0001 => Q50"
- R8 (≥500, VIP, cupón) → `descuento.test.js` → "30% (tope)"

## Cómo ejecutar
```bash
npm i
npm test
# cobertura: coverage/lcov-report/index.html
