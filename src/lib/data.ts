import raw from '@/data/pokedb.json';
import pipeline from '@/data/model-pipeline.json';
import type { Pokemon, Zone } from './types';

export const POKEMON = raw.pokemon as unknown as Pokemon[];
export const ZONES = raw.zones as unknown as Record<string, Zone>;
export const CITIES = raw.cities as unknown as [string, number, number, number, string, number, string][];
export const TYPE_CHART = raw.typeChart as unknown as Record<string, Record<string, number>>;
export const MODEL_PIPELINE = pipeline as unknown as Record<string, { yaw?: number; pitch?: number; presentScale?: number; restLift?: number }>;
export { TYPES, TYPE_COLORS, spriteUrl, artworkUrl } from './light';
export const byId = (id: number) => POKEMON[id - 1];

export const animatedUrl = (id: number, shiny = false) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/${shiny ? 'shiny/' : ''}${id}.gif`;

/** Defensive multipliers for a species, from the Gen I type chart. */
export function defenses(p: Pokemon): { type: string; mult: number }[] {
  return Object.keys(TYPE_CHART)
    .map((atk) => ({
      type: atk,
      mult: p.types.reduce((acc, def) => acc * (TYPE_CHART[atk]?.[def] ?? 1), 1),
    }))
    .filter((d) => d.mult !== 1)
    .sort((a, b) => b.mult - a.mult);
}
