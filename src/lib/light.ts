/** Constantes ligeras: seguras para la home (sin arrastrar los datos completos). */
export const TYPE_COLORS: Record<string, string> = {
  Normal: '#a8a77a', Fuego: '#ee8130', Agua: '#6390f0', Eléctrico: '#f7d02c',
  Planta: '#7ac74c', Hielo: '#96d9d6', Lucha: '#c22e28', Veneno: '#a33ea1',
  Tierra: '#e2bf65', Volador: '#a98ff3', Psíquico: '#f95587', Bicho: '#a6b91a',
  Roca: '#b6a136', Fantasma: '#735797', Dragón: '#6f35fc', Siniestro: '#705746',
  Acero: '#b7b7ce', Hada: '#d685ad',
};
export const TYPES = Object.keys(TYPE_COLORS);
const SPRITES = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon';
export const spriteUrl = (id: number, shiny = false) => `${SPRITES}/${shiny ? 'shiny/' : ''}${id}.png`;
export const artworkUrl = (id: number, shiny = false) =>
  `${SPRITES}/other/official-artwork/${shiny ? 'shiny/' : ''}${id}.png`;
