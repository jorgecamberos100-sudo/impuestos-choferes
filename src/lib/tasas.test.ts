import { describe, expect, it } from 'vitest';
import {
  ISR_RETENCION_TRANSPORTE,
  ISR_SIN_RFC,
  IVA_GENERAL,
  IVA_RETENIDO_CON_RFC,
  IVA_SIN_RFC,
  LEYENDA_ESTIMACION,
  TARIFA_ISR_MENSUAL,
  UMBRAL_DEFINITIVO_ANUAL,
  VIGENCIA,
  VIGENCIA_TEXTO,
} from './tasas';

// Estas pruebas protegen la actualización anual de tasas.ts:
// si alguien cambia la tarifa y un tramo queda mal copiado, fallan.

describe('vigencia y leyenda', () => {
  it('vigencia 2027 y la leyenda toma la fecha de VIGENCIA_TEXTO', () => {
    expect(VIGENCIA).toBe('2027-01-01');
    expect(VIGENCIA_TEXTO).toBe('1 de enero de 2027');
    expect(LEYENDA_ESTIMACION).toContain(VIGENCIA_TEXTO);
  });
});

describe('retenciones de transporte y entrega (sin cambio en 2027)', () => {
  it('con RFC: ISR 2.1 % e IVA 8 % (la mitad del 16 %)', () => {
    expect(ISR_RETENCION_TRANSPORTE).toBe(0.021);
    expect(IVA_RETENIDO_CON_RFC).toBeCloseTo(IVA_GENERAL / 2, 10);
  });

  it('sin RFC: ISR 20 % e IVA 16 % (todo el IVA)', () => {
    expect(ISR_SIN_RFC).toBe(0.2);
    expect(IVA_SIN_RFC).toBe(IVA_GENERAL);
  });

  it('límite del pago definitivo: $300,000 al año', () => {
    expect(UMBRAL_DEFINITIVO_ANUAL).toBe(300_000);
  });
});

describe('tarifa mensual del ISR (art. 96 LISR)', () => {
  it('tiene 11 tramos y el último no tiene tope', () => {
    expect(TARIFA_ISR_MENSUAL).toHaveLength(11);
    expect(TARIFA_ISR_MENSUAL[0].limiteInferior).toBe(0.01);
    expect(TARIFA_ISR_MENSUAL[0].cuotaFija).toBe(0);
    expect(TARIFA_ISR_MENSUAL[10].limiteSuperior).toBe(Infinity);
  });

  it('cada tramo empieza un centavo después de donde acaba el anterior', () => {
    for (let i = 1; i < TARIFA_ISR_MENSUAL.length; i++) {
      const anterior = TARIFA_ISR_MENSUAL[i - 1];
      const tramo = TARIFA_ISR_MENSUAL[i];
      expect(tramo.limiteInferior).toBeCloseTo(anterior.limiteSuperior + 0.01, 2);
    }
  });

  it('cada cuota fija es el ISR acumulado hasta el tramo anterior (±$0.05)', () => {
    for (let i = 1; i < TARIFA_ISR_MENSUAL.length; i++) {
      const a = TARIFA_ISR_MENSUAL[i - 1];
      const esperada = a.cuotaFija + (a.limiteSuperior - a.limiteInferior) * a.porcentaje;
      expect(Math.abs(TARIFA_ISR_MENSUAL[i].cuotaFija - esperada)).toBeLessThanOrEqual(0.05);
    }
  });

  it('los porcentajes suben tramo a tramo, de 1.92 % a 35 %', () => {
    for (let i = 1; i < TARIFA_ISR_MENSUAL.length; i++) {
      expect(TARIFA_ISR_MENSUAL[i].porcentaje).toBeGreaterThan(TARIFA_ISR_MENSUAL[i - 1].porcentaje);
    }
    expect(TARIFA_ISR_MENSUAL[0].porcentaje).toBe(0.0192);
    expect(TARIFA_ISR_MENSUAL[10].porcentaje).toBe(0.35);
  });
});
