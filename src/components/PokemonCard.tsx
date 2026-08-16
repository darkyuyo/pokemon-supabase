"use client";

import { FormEvent, useState } from "react";
import { TYPE_LABELS, type Pokemon } from "@/types/pokemon";

type PokemonCardProps = {
  pokemon: Pokemon;
  onUpdate: (id: number, nickname: string) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
};

function formatNumber(value: number) {
  return String(value).padStart(4, "0");
}

export default function PokemonCard({
  pokemon,
  onUpdate,
  onDelete,
}: PokemonCardProps) {
  const [editing, setEditing] = useState(false);
  const [nickname, setNickname] = useState(pokemon.nickname);
  const [busy, setBusy] = useState(false);

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = nickname.trim();
    if (!trimmed) return;

    setBusy(true);
    try {
      await onUpdate(pokemon.id, trimmed);
      setEditing(false);
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete() {
    setBusy(true);
    try {
      await onDelete(pokemon.id);
    } finally {
      setBusy(false);
    }
  }

  return (
    <article className="flex flex-col gap-3 rounded-2xl border-4 border-[#1a1c2c] bg-white p-4 shadow-lg">
      <div className="flex items-center gap-3">
        <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-[#f4ead5]">
          {pokemon.sprite_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={pokemon.sprite_url}
              alt={pokemon.nickname}
              width={96}
              height={96}
              className="h-20 w-20 pixelated"
            />
          ) : (
            <span className="text-4xl" aria-hidden>
              ?
            </span>
          )}
        </div>
        <div className="min-w-0">
          <p className="text-xs font-bold tracking-widest text-zinc-500">
            N.º {formatNumber(pokemon.pokedex_number)}
          </p>
          {editing ? (
            <form onSubmit={handleSave} className="mt-1 flex flex-col gap-2">
              <label className="text-xs font-medium text-zinc-600">
                Mote
                <input
                  value={nickname}
                  onChange={(event) => setNickname(event.target.value)}
                  disabled={busy}
                  className="mt-1 w-full rounded-lg border border-zinc-300 px-2 py-1 text-sm outline-none focus:border-[#e4000f]"
                />
              </label>
              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={busy || !nickname.trim()}
                  className="flex-1 rounded-full bg-[#3d7dca] px-2 py-1 text-xs font-semibold text-white hover:bg-[#2d5fa0] disabled:opacity-50"
                >
                  Guardar
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => {
                    setNickname(pokemon.nickname);
                    setEditing(false);
                  }}
                  className="flex-1 rounded-full bg-zinc-200 px-2 py-1 text-xs font-semibold hover:bg-zinc-300 disabled:opacity-50"
                >
                  Cancelar
                </button>
              </div>
            </form>
          ) : (
            <>
              <h3 className="truncate text-lg font-bold">{pokemon.nickname}</h3>
              {pokemon.nickname !== pokemon.name && (
                <p className="truncate text-sm text-zinc-500">{pokemon.name}</p>
              )}
              {pokemon.genus && (
                <p className="text-xs text-zinc-500">{pokemon.genus}</p>
              )}
            </>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-1">
        {pokemon.types.map((type) => (
          <span
            key={type}
            className={`type-${type} rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide`}
          >
            {TYPE_LABELS[type] ?? type}
          </span>
        ))}
      </div>

      <dl className="grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-lg bg-[#f4ead5] px-2 py-1">
          <dt className="font-semibold text-zinc-500">Altura</dt>
          <dd>{pokemon.height_m != null ? `${pokemon.height_m} m` : "—"}</dd>
        </div>
        <div className="rounded-lg bg-[#f4ead5] px-2 py-1">
          <dt className="font-semibold text-zinc-500">Peso</dt>
          <dd>{pokemon.weight_kg != null ? `${pokemon.weight_kg} kg` : "—"}</dd>
        </div>
      </dl>

      {pokemon.abilities.length > 0 && (
        <p className="text-xs capitalize text-zinc-600">
          <span className="font-semibold">Habilidades: </span>
          {pokemon.abilities.join(", ")}
        </p>
      )}

      {pokemon.flavor_text && (
        <p className="text-xs leading-relaxed text-zinc-600">
          {pokemon.flavor_text}
        </p>
      )}

      {!editing && (
        <div className="mt-auto flex w-full gap-2">
          <button
            type="button"
            disabled={busy}
            onClick={() => setEditing(true)}
            className="flex-1 rounded-full bg-[#3d7dca] px-2 py-1 text-xs font-semibold text-white hover:bg-[#2d5fa0] disabled:opacity-50"
          >
            Editar mote
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={handleDelete}
            className="flex-1 rounded-full bg-[#e4000f] px-2 py-1 text-xs font-semibold text-white hover:bg-[#b0000b] disabled:opacity-50"
          >
            Borrar
          </button>
        </div>
      )}
    </article>
  );
}
