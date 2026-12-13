// PokeAPI sprite & data helpers powered by https://github.com/PokeAPI/pokeapi.co
// and https://github.com/PokeAPI/sprites

const SPRITES_BASE =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites";
const SHOWDOWN_TRAINERS_BASE =
  "https://play.pokemonshowdown.com/sprites/trainers";

export function getTrainerSprite(trainerName: string): string {
  return `${SHOWDOWN_TRAINERS_BASE}/${trainerName}.png`;
}

export function getPokemonAnimatedSprite(id: number): string {
  return `${SPRITES_BASE}/pokemon/versions/generation-v/black-white/animated/${id}.gif`;
}

/**
 * Tiny 8-bit / GBA overworld-style pixel icon for Pokémon standing on the town map
 * so every map sprite matches Littleroot Town's 16x16 pixel grid cleanly.
 */
export function getOverworldPokemonIcon(id: number): string {
  return `${SPRITES_BASE}/pokemon/versions/generation-vii/icons/${id}.png`;
}

/**
 * Authentic Game Boy Advance (Pokémon Emerald) full battle sprite —
 * used when a Pokémon pops out of a Poké Ball in the Starter Lab.
 */
export function getEmeraldBallSprite(id: number): string {
  return `${SPRITES_BASE}/pokemon/versions/generation-iii/emerald/${id}.png`;
}

export function getPokemonStaticSprite(id: number): string {
  return `${SPRITES_BASE}/pokemon/${id}.png`;
}

export function getPokemonOfficialArtwork(id: number): string {
  return `${SPRITES_BASE}/pokemon/other/official-artwork/${id}.png`;
}

export function getItemSprite(itemSlug: string): string {
  return `${SPRITES_BASE}/items/${itemSlug}.png`;
}

/**
 * Resolves a public/ asset path safely under both root (/) and
 * GitHub Pages subpath (/HudsPortfolio/) deployments.
 */
export function assetUrl(path?: string): string {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://") || path.startsWith("data:")) {
    return path;
  }
  const base = import.meta.env.BASE_URL || "/";
  const cleanPath = path.startsWith("/") ? path.slice(1) : path;
  return `${base}${cleanPath}`;
}

export interface PokeCompanion {
  id: number;
  name: string;
  type: string;
  accent: string;
}

export const COMPANION_POKEMON: PokeCompanion[] = [
  { id: 25, name: "Pikachu", type: "Electric", accent: "#facc15" },
  { id: 133, name: "Eevee", type: "Normal", accent: "#d97706" },
  { id: 4, name: "Charmander", type: "Fire", accent: "#f97316" },
  { id: 7, name: "Squirtle", type: "Water", accent: "#38bdf8" },
  { id: 1, name: "Bulbasaur", type: "Grass", accent: "#22c55e" },
];

export interface PokemonQuickInfo {
  id: number;
  name: string;
  types: string[];
  height: number;
  weight: number;
}

const infoCache = new Map<number, PokemonQuickInfo>();

export async function fetchPokemonInfo(id: number): Promise<PokemonQuickInfo | null> {
  if (infoCache.has(id)) return infoCache.get(id)!;
  try {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    if (!res.ok) return null;
    const data = await res.json();
    const info: PokemonQuickInfo = {
      id: data.id,
      name: data.name,
      types: (data.types || []).map((t: { type: { name: string } }) => t.type.name),
      height: data.height,
      weight: data.weight,
    };
    infoCache.set(id, info);
    return info;
  } catch {
    return null;
  }
}
