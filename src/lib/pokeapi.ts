type PokeApiName = {
  name: string;
  language: { name: string };
};

type PokeApiPokemon = {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites?: { front_default?: string | null };
  types?: { type: { name: string } }[];
  abilities?: { ability: { name: string } }[];
  species: { url: string };
};

type PokeApiSpecies = {
  names?: PokeApiName[];
  genera?: { genus: string; language: { name: string } }[];
  flavor_text_entries?: {
    flavor_text: string;
    language: { name: string };
  }[];
};

export type PokemonDetails = {
  pokedexNumber: number;
  name: string;
  spriteUrl: string | null;
  types: string[];
  genus: string | null;
  heightM: number;
  weightKg: number;
  abilities: string[];
  flavorText: string | null;
};

function pickLocalized(names: PokeApiName[] | undefined, fallback: string) {
  return names?.find((entry) => entry.language.name === "es")?.name ?? fallback;
}

function formatAbility(slug: string) {
  return slug.replaceAll("-", " ");
}

function cleanFlavor(text: string) {
  return text.replace(/[\n\f\r]+/g, " ").replace(/\s+/g, " ").trim();
}

export async function fetchPokemonDetails(
  query: string,
): Promise<PokemonDetails | null> {
  const slug = query.trim().toLowerCase();
  if (!slug) return null;

  try {
    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(slug)}`,
    );
    if (!response.ok) return null;

    const data = (await response.json()) as PokeApiPokemon;
    const speciesResponse = await fetch(data.species.url);
    const species = speciesResponse.ok
      ? ((await speciesResponse.json()) as PokeApiSpecies)
      : null;

    const flavorEntry =
      species?.flavor_text_entries?.find(
        (entry) => entry.language.name === "es",
      ) ??
      species?.flavor_text_entries?.find(
        (entry) => entry.language.name === "en",
      );

    return {
      pokedexNumber: data.id,
      name: pickLocalized(species?.names, data.name),
      spriteUrl: data.sprites?.front_default ?? null,
      types: (data.types ?? []).map((entry) => entry.type.name),
      genus:
        species?.genera?.find((entry) => entry.language.name === "es")
          ?.genus ?? null,
      heightM: data.height / 10,
      weightKg: data.weight / 10,
      abilities: (data.abilities ?? []).map((entry) =>
        formatAbility(entry.ability.name),
      ),
      flavorText: flavorEntry ? cleanFlavor(flavorEntry.flavor_text) : null,
    };
  } catch {
    return null;
  }
}
