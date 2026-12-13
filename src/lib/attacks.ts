/** Secuencia de ataque fiel a Escarlata/Púrpura (lógica pura, testeable). */
export type MoveCategory = 'Físico' | 'Especial' | 'Estado';
export interface SvPhase { readonly name: 'banner'|'charge'|'release'|'impact'|'recover'; readonly from: number; readonly to: number }
export const SV_PHASES: readonly SvPhase[] = [
  { name: 'banner', from: 0, to: 0.18 },
  { name: 'charge', from: 0.18, to: 0.42 },
  { name: 'release', from: 0.42, to: 0.58 },
  { name: 'impact', from: 0.58, to: 0.72 },
  { name: 'recover', from: 0.72, to: 1 },
] as const;
export function svPhaseAt(k: number): SvPhase {
  const c = Math.min(1, Math.max(0, k));
  return SV_PHASES.find((p) => c >= p.from && c < p.to) ?? SV_PHASES[SV_PHASES.length - 1]!;
}
export function svBanner(pokemon: string, move: string): string {
  return `¡${pokemon} usó ${move}!`;
}
export function svCameraZoom(k: number, reducedMotion = false): number {
  if (reducedMotion) return 1;
  const c = Math.min(1, Math.max(0, k));
  if (c < 0.18) return 1 + 0.07 * (c / 0.18);
  if (c < 0.72) return 1.07;
  return 1.07 - 0.07 * ((c - 0.72) / 0.28);
}
export function moveDurationMs(category: MoveCategory, power: number, reducedMotion = false): number {
  if (reducedMotion) return 850;
  const base = category === 'Físico' ? 1650 : category === 'Especial' ? 2150 : 1700;
  return base + Math.min(350, Math.max(0, power - 40) * 2);
}
export function consumePp(pp: number): number { return Math.max(0, pp - 1); }
