import type { PokemonsResponse } from "@/pokemons/interfaces/pokemons-response";
import type { SimplePokemon } from "@/pokemons/interfaces/simple-pokemon";
import { PokemonsGrid } from "../../../pokemons/components/PokemonsGrid";

export const metadata = {
  title: "Pokemons",
  description: "Listado de Pokemons",
};

const getPokemons = async (
  limit = 20,
  offset = 0
): Promise<SimplePokemon[]> => {
  const data: PokemonsResponse = await fetch(
    `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`
  ).then((res) => res.json());

  const pokemons = data.results.map((pokemon) => {
    const parts = pokemon.url.split("/");
    const id = parts[parts.length - 2];

    return {
      id,
      name: pokemon.name,
    };
  });
  /* En la siguiente línea, si se habilita, se muestra la página de Error.tsx. */
  //throw new Error("Esto es un error que no debería de suceder");

  return pokemons;
};

/* Para poder hacer await, la pagina tiene que ser async */
/* Técnicamente llamada Async Functional Component */
export default async function PokemonsPage() {
  const pokemons = await getPokemons(100);

  return (
    <section className="flex flex-col">
      <h1 className="text-5xl my-2">
        Listado de pokemons
        <small className="ml-3">estático</small>
      </h1>

      <PokemonsGrid pokemons={pokemons} />
    </section>
  );
}
