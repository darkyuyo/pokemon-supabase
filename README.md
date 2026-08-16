# Pokédex simple con Next.js y Supabase

App mínima para aprender las operaciones básicas de Supabase: **leer, insertar, actualizar y borrar** una tabla `pokemon`. No hay login ni storage.

## 1. Crea el proyecto en Supabase

1. Entra en [https://supabase.com](https://supabase.com) y crea un proyecto gratis.
2. Cuando esté listo, ve a **SQL Editor → New query**.
3. Pega el contenido de [`supabase/schema.sql`](supabase/schema.sql) y pulsa **Run**.
   Si ya tenías la tabla antigua, este script la borra y crea la nueva.
4. En el dashboard pulsa **Connect** (arriba) o ve a **Settings → API Keys**. Copia:
   - **Project URL** (`https://xxxx.supabase.co`)
   - **Publishable key** (`sb_publishable_...`). Es la clave pública; no uses **Secret keys**.

## 2. Configura las keys en local

```bash
cp .env.local.example .env.local
```

En Windows (PowerShell):

```powershell
Copy-Item .env.local.example .env.local
```

Edita `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://TU-PROYECTO.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_tu-key
```

## 3. Arranca la app

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). Añade un Pokémon por **nombre** (`Pikachu`) o **número** (`25`). Los datos salen de [PokeAPI](https://pokeapi.co); tú solo editas el **mote**.

## Cómo se usa el cliente de Supabase

El cliente se crea una sola vez en [`src/lib/supabase.ts`](src/lib/supabase.ts):

```ts
createClient(url, publishableKey)
```

Todas las llamadas están en [`src/app/page.tsx`](src/app/page.tsx):

| Acción | Código | Qué hace |
| --- | --- | --- |
| Listar | `supabase.from("pokemon").select("*")` | Lee todas las filas |
| Añadir | `supabase.from("pokemon").insert({ ...datos de PokeAPI, nickname })` | Crea una fila |
| Editar | `supabase.from("pokemon").update({ nickname }).eq("id", id)` | Cambia el mote |
| Borrar | `supabase.from("pokemon").delete().eq("id", id)` | Elimina una fila |

`.eq("id", id)` es el filtro: “solo la fila con este id”.

## Tabla y RLS

El SQL crea la tabla `pokemon` (`pokedex_number`, `name`, `nickname`, tipos, altura, peso, habilidades, etc.) y activa **Row Level Security**.

Este demo no tiene usuarios, así que las políticas son públicas (`using (true)`). En una app real restringirías por `auth.uid()`.

## Estructura

```
src/lib/supabase.ts      → createClient
src/lib/pokeapi.ts       → busca por nombre o número y trae los datos
src/app/page.tsx         → SELECT / INSERT / UPDATE / DELETE
src/components/          → formulario, lista y cartas
supabase/schema.sql      → tabla + políticas
```
