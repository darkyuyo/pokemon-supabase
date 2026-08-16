export type Pokemon = {
  id: number;
  pokedex_number: number;
  name: string;
  nickname: string;
  sprite_url: string | null;
  types: string[];
  genus: string | null;
  height_m: number | null;
  weight_kg: number | null;
  abilities: string[];
  flavor_text: string | null;
  created_at: string;
};

export const TYPE_LABELS: Record<string, string> = {
  normal: "Normal",
  fire: "Fuego",
  water: "Agua",
  electric: "Eléctrico",
  grass: "Planta",
  ice: "Hielo",
  fighting: "Lucha",
  poison: "Veneno",
  ground: "Tierra",
  flying: "Volador",
  psychic: "Psíquico",
  bug: "Bicho",
  rock: "Roca",
  ghost: "Fantasma",
  dragon: "Dragón",
  dark: "Siniestro",
  steel: "Acero",
  fairy: "Hada",
};
