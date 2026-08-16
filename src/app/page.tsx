"use client";

import { useEffect, useState } from "react";
import PokemonForm from "@/components/PokemonForm";
import PokemonList from "@/components/PokemonList";
import { fetchPokemonDetails } from "@/lib/pokeapi";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import type { Pokemon } from "@/types/pokemon";

function asPokemon(row: Pokemon): Pokemon {
  return {
    ...row,
    types: row.types ?? [],
    abilities: row.abilities ?? [],
    height_m: row.height_m == null ? null : Number(row.height_m),
    weight_kg: row.weight_kg == null ? null : Number(row.weight_kg),
  };
}

export default function Home() {
  const [pokemon, setPokemon] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured) return;

    let cancelled = false;

    async function loadPokemon() {
      // SELECT: lee todas las filas de la tabla pokemon
      const { data, error: selectError } = await supabase
        .from("pokemon")
        .select("*")
        .order("created_at", { ascending: false });

      if (cancelled) return;

      if (selectError) {
        setError(selectError.message);
        setPokemon([]);
      } else {
        setError(null);
        setPokemon(((data ?? []) as Pokemon[]).map(asPokemon));
      }

      setLoading(false);
    }

    void loadPokemon();

    return () => {
      cancelled = true;
    };
  }, []);

  async function addPokemon(query: string, nickname: string) {
    const details = await fetchPokemonDetails(query);

    if (!details) {
      setError(
        "No se encontró ese Pokémon. Prueba con el nombre (Pikachu) o el número (25).",
      );
      return;
    }

    // INSERT: crea una fila con los datos de PokeAPI. El mote lo elige el usuario.
    const { data, error: insertError } = await supabase
      .from("pokemon")
      .insert({
        pokedex_number: details.pokedexNumber,
        name: details.name,
        nickname: nickname || details.name,
        sprite_url: details.spriteUrl,
        types: details.types,
        genus: details.genus,
        height_m: details.heightM,
        weight_kg: details.weightKg,
        abilities: details.abilities,
        flavor_text: details.flavorText,
      })
      .select()
      .single();

    if (insertError) {
      setError(insertError.message);
      return;
    }

    setError(null);
    setPokemon((current) => [asPokemon(data as Pokemon), ...current]);
  }

  async function updatePokemon(id: number, nickname: string) {
    // UPDATE: solo cambia el mote
    const { data, error: updateError } = await supabase
      .from("pokemon")
      .update({ nickname })
      .eq("id", id)
      .select()
      .single();

    if (updateError) {
      setError(updateError.message);
      return;
    }

    setError(null);
    setPokemon((current) =>
      current.map((entry) =>
        entry.id === id ? asPokemon(data as Pokemon) : entry,
      ),
    );
  }

  async function deletePokemon(id: number) {
    // DELETE: borra la fila con este id
    const { error: deleteError } = await supabase
      .from("pokemon")
      .delete()
      .eq("id", id);

    if (deleteError) {
      setError(deleteError.message);
      return;
    }

    setError(null);
    setPokemon((current) => current.filter((entry) => entry.id !== id));
  }

  return (
    <div className="flex flex-1 flex-col items-center px-4 py-8">
      <main className="w-full max-w-5xl rounded-[2.5rem] border-8 border-[#1a1c2c] bg-[#e4000f] p-5 shadow-2xl sm:p-8">
        <header className="mb-6 flex items-center gap-4 text-white">
          <span className="h-10 w-10 rounded-full border-4 border-white bg-[#3d7dca] shadow-inner" />
          <div>
            <h1 className="text-3xl font-black tracking-tight">Pokédex</h1>
            <p className="text-sm text-white/80">CRUD simple con Supabase</p>
          </div>
        </header>

        <section className="rounded-3xl bg-[#1a1c2c] p-4 sm:p-6">
          <div className="mb-6">
            <PokemonForm
              onAdd={addPokemon}
              disabled={!isSupabaseConfigured}
            />
          </div>

          {!isSupabaseConfigured && (
            <p className="mb-4 rounded-xl bg-[#ffcb05] px-4 py-3 text-sm font-medium text-[#1a1c2c]">
              Faltan las keys de Supabase. Copia{" "}
              <code>.env.local.example</code> a <code>.env.local</code> y pega
              la URL y la publishable key. Mira el README.
            </p>
          )}

          {error && (
            <p className="mb-4 rounded-xl bg-white px-4 py-3 text-sm font-medium text-[#e4000f]">
              Error: {error}
            </p>
          )}

          <PokemonList
            pokemon={pokemon}
            loading={loading}
            onUpdate={updatePokemon}
            onDelete={deletePokemon}
          />
        </section>
      </main>
    </div>
  );
}
