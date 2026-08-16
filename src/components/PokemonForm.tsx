"use client";

import { FormEvent, useState } from "react";

type PokemonFormProps = {
  onAdd: (query: string, nickname: string) => Promise<void>;
  disabled?: boolean;
};

export default function PokemonForm({ onAdd, disabled }: PokemonFormProps) {
  const [query, setQuery] = useState("");
  const [nickname, setNickname] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed || saving || disabled) return;

    setSaving(true);
    try {
      await onAdd(trimmed, nickname.trim());
      setQuery("");
      setNickname("");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 rounded-2xl bg-white/90 p-4 shadow-md"
    >
      <h2 className="text-lg font-bold text-[#e4000f]">Añadir Pokémon</h2>
      <label className="flex flex-col gap-1 text-sm font-medium">
        Nombre o número de la Pokédex
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Pikachu o 25"
          disabled={disabled || saving}
          className="rounded-lg border border-zinc-300 px-3 py-2 text-base font-normal outline-none focus:border-[#e4000f] focus:ring-2 focus:ring-[#e4000f]/30"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm font-medium">
        Mote (opcional)
        <input
          value={nickname}
          onChange={(event) => setNickname(event.target.value)}
          placeholder="Si lo dejas vacío, usa el nombre oficial"
          disabled={disabled || saving}
          className="rounded-lg border border-zinc-300 px-3 py-2 text-base font-normal outline-none focus:border-[#e4000f] focus:ring-2 focus:ring-[#e4000f]/30"
        />
      </label>
      <button
        type="submit"
        disabled={disabled || saving || !query.trim()}
        className="rounded-full bg-[#e4000f] px-4 py-2 font-semibold text-white transition hover:bg-[#b0000b] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {saving ? "Buscando..." : "Añadir a la Pokédex"}
      </button>
      <p className="text-xs text-zinc-500">
        Los datos (tipos, altura, peso, etc.) salen de PokeAPI. Tú solo eliges
        el Pokémon y su mote.
      </p>
    </form>
  );
}
