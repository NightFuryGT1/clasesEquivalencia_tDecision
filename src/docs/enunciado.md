# Enunciado Integrado — Paquetería Rápida GT

Desarrollar un módulo de **control de envíos y descuentos**:

## 1) Cálculo de costo de envío por peso
- Tarifas:
  - (0, 1] kg → Q30
  - (1, 5] kg → Q50
  - (5, 20] kg → Q80
  - (20, 30] kg → Q120
  - >30 kg → Rechazado (error)
- Entradas inválidas: ≤0, no numéricos, null/undefined.
- Validación mediante **Clases de Equivalencia** y **Valores Frontera**.

### Clases de equivalencia
- Válidas:
  - CE1: (0,1]
  - CE2: (1,5]
  - CE3: (5,20]
  - CE4: (20,30]
- Inválidas:
  - CE5: ≤0
  - CE6: >30
  - CE7: no numéricos / NaN / null / undefined

### Fronteras a probar
- 0 → 0.0001 → 1 → 1.0001
- 5 → 5.0001
- 20 → 20.0001
- 30 → 30.0001

## 2) Descuentos sobre el monto del envío
Condiciones:
- C1: ¿Monto ≥ Q500?
- C2: ¿Cliente VIP?
- C3: ¿Cupón “DESC10”?

Reglas:
- C1∧C2 → 20%
- C1 xor C2 → 10%
- Ninguna → 0%
- Cupón válido suma +10%
- Tope total: 30%

### Tabla de decisión (resumen)
| Regla | C1 | C2 | C3 | %Base | +Cupón | %Total (cap 30) |
|------:|:--:|:--:|:--:|:----:|:-----:|:----------------:|
| R1    | F  | F  | F  | 0    | +0    | 0                |
| R2    | F  | F  | V  | 0    | +10   | 10               |
| R3    | F  | V  | F  | 10   | +0    | 10               |
| R4    | F  | V  | V  | 10   | +10   | 20               |
| R5    | V  | F  | F  | 10   | +0    | 10               |
| R6    | V  | F  | V  | 10   | +10   | 20               |
| R7    | V  | V  | F  | 20   | +0    | 20               |
| R8    | V  | V  | V  | 20   | +10   | **30**           |

## Entregables
- Diseño de pruebas (CE, fronteras, tabla de decisión)
- Código fuente (Node.js)
- Pruebas unitarias (Jest) y cobertura
