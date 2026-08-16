"use client";

import type { Pokemon } from "@/types/pokemon";
import PokemonCard from "@/components/PokemonCard";

type PokemonListProps = {
  pokemon: Pokemon[];
  loading: boolean;
  onUpdate: (id: number, nickname: string) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
};

export default function PokemonList({
  pokemon,
  loading,
  onUpdate,
  onDelete,
}: PokemonListProps) {
  if (loading) {
    return (
      <p className="rounded-2xl bg-white/80 p-6 text-center text-zinc-600">
        Cargando Pokédex...
      </p>
    );
  }

  if (pokemon.length === 0) {
    return (
      <p className="rounded-2xl bg-white/80 p-6 text-center text-zinc-600">
        Todavía no hay Pokémon. Prueba con <strong>Pikachu</strong> o{" "}
        <strong>25</strong>.
      </p>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {pokemon.map((entry) => (
        <li key={entry.id}>
          <PokemonCard
            pokemon={entry}
            onUpdate={onUpdate}
            onDelete={onDelete}
          />
        </li>
      ))}
    </ul>
  );
}
