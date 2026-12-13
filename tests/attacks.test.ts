import { describe, expect, test } from 'bun:test';
import { consumePp, moveDurationMs, svBanner, svCameraZoom, svPhaseAt } from '../src/lib/attacks.ts';
describe('ataques Escarlata/Púrpura', () => {
  test('banner del juego', () => expect(svBanner('Pikachu', 'Impactrueno')).toBe('¡Pikachu usó Impactrueno!'));
  test('fases en orden', () => {
    expect(svPhaseAt(0).name).toBe('banner');
    expect(svPhaseAt(0.5).name).toBe('release');
    expect(svPhaseAt(0.65).name).toBe('impact');
    expect(svPhaseAt(1).name).toBe('recover');
  });
  test('cámara zoom y retorno', () => {
    expect(svCameraZoom(0)).toBe(1);
    expect(svCameraZoom(0.5)).toBeCloseTo(1.07);
    expect(svCameraZoom(1)).toBeCloseTo(1);
    expect(svCameraZoom(0.5, true)).toBe(1);
  });
  test('duración y PP', () => {
    expect(moveDurationMs('Especial', 90)).toBeGreaterThan(moveDurationMs('Físico', 40));
    expect(moveDurationMs('Físico', 40, true)).toBe(850);
    expect(consumePp(15)).toBe(14); expect(consumePp(0)).toBe(0);
  });
});
