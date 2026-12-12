export interface Stat { label: string; value: number }
export interface Move { name: string; type: string; power: number | null; accuracy: number | null; pp: number; category: string }
export interface Pokemon {
  id: number; name: string; types: string[]; category: string;
  description: string; stats: Stat[]; height: number; weight: number;
  zone: string; zoneName: string; pos: [number, number];
  moves: Move[]; evolution: number[];
}
export interface Zone { name: string; x: number; y: number; rx: number; ry: number }
export interface Diary { visited: number[]; team: number[]; radarChain: number; lastRadarId: number | null; savedAt: number }
