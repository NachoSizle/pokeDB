import { reactive } from 'vue';
import type { Diary } from './types';

/**
 * Diario de a bordo + equipo, persistidos en el navegador.
 * Se conserva la clave y el formato de la propuesta Expedición
 * ('pokedb-diario-v1') para no perder el progreso de nadie.
 */
const KEY = 'pokedb-diario-v1';
const empty = (): Diary => ({ visited: [], team: [], radarChain: 0, lastRadarId: null, savedAt: 0 });

export const diary = reactive<Diary>(empty());
let loaded = false;

export function loadDiary() {
  if (loaded || typeof localStorage === 'undefined') return;
  loaded = true;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) Object.assign(diary, empty(), JSON.parse(raw));
  } catch { /* diario corrupto: se empieza de cero, sin romper la app */ }
}
export function saveDiary() {
  diary.savedAt = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(diary)); } catch { /* modo privado */ }
}
export function visit(id: number) {
  loadDiary();
  if (!diary.visited.includes(id)) { diary.visited.push(id); saveDiary(); }
}
export function toggleTeam(id: number): boolean {
  loadDiary();
  const i = diary.team.indexOf(id);
  if (i >= 0) diary.team.splice(i, 1);
  else if (diary.team.length < 6) diary.team.push(id);
  else return false;
  saveDiary();
  return true;
}
export function resetDiary() {
  Object.assign(diary, empty());
  saveDiary();
}

/** Ciclo solar: automático por hora del navegador, con override manual. */
export type SolarMode = 'auto' | 'amanecer' | 'dia' | 'atardecer' | 'noche';
export const settings = reactive<{ solar: SolarMode; shiny: boolean }>({ solar: 'auto', shiny: false });
export function solarPhase(date = new Date()): Exclude<SolarMode, 'auto'> {
  if (settings.solar !== 'auto') return settings.solar;
  const h = date.getHours();
  if (h >= 6 && h < 9) return 'amanecer';
  if (h >= 9 && h < 18) return 'dia';
  if (h >= 18 && h < 21) return 'atardecer';
  return 'noche';
}
