# MiVolante — Calculadora ISR / IVA

Calculadora web educativa para choferes de aplicaciones de transporte y entrega en México. Estima retenciones de ISR e IVA, compara el esquema de pago definitivo contra el provisional y muestra el depósito neto estimado. Todo el cálculo ocurre en el navegador: no hay backend, cuentas ni base de datos.

## Cómo correrlo

```bash
npm install
npm run dev
npm test
```

Para revisar tipos sin generar build:

```bash
npm run typecheck
```

## Leyenda

Estimación educativa con las reglas vigentes al 1 de enero de 2027. No es asesoría fiscal; confirma con un contador.

## Cómo poner al día las tasas cada año

Todo vive en `src/lib/tasas.ts`: la fecha de vigencia, las tasas de retención, el límite de $300,000 y la tarifa mensual del ISR. La leyenda de todas las pantallas toma el año de ahí. Después de cambiarlo, `npm test` revisa que la tarifa siga cuadrando tramo por tramo.

Revisión para 2027 (21 de diciembre de 2026): la Ley de Ingresos 2027 y la reforma a la Ley del ISR (DOF 13 de noviembre de 2026) no cambian las retenciones para transporte y entrega (2.1 % de ISR y 8 % de IVA con RFC; 20 % y 16 % sin RFC), y la tarifa mensual sigue igual porque la inflación no pasó del 10 %. Falta confirmar contra el Anexo 8 de la RMF 2027 cuando el SAT lo publique.
