import Image from "next/image";
import Link from "next/link";
import { IoHeartOutline } from "react-icons/io5";
import type { SimplePokemon } from "../interfaces/simple-pokemon";

interface Props {
  pokemon: SimplePokemon;
}

export const PokemonCard = ({ pokemon: { id, name } }: Props) => {
  return (
    <div className="mx-auto right-0 mt-2 w-60">
      <div className="flex flex-col bg-white rounded-lg overflow-hidden shadow-lg">
        <div className="flex flex-col items-center text-center p-6 bg-gray-800 border-b">
          <Image
            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${id}.svg`}
            alt={name}
            priority={false}
            width={0}
            height={0}
            sizes="100px"
            className="w-24 h-auto"
          />
          <p className="pt-2 text-lg font-semibold text-gray-50 capitalize">
            {name}
          </p>
          <div className="mt-5">
            <a
              href={`pokemon/${id}`}
              className="border rounded-full py-2 px-4 text-xs font-semibold text-gray-100"
            >
              Mas información
            </a>
          </div>
        </div>
        <Link
          href="/account/campaigns"
          className="px-4 py-2 hover:bg-gray-100 flex items-center"
        >
          <div className="text-red-500">
            <IoHeartOutline />
          </div>
          <div className="pl-3">
            <p className="text-sm font-medium text-gray-800 leading-none">
              No es favorito
            </p>
            <p className="text-xs text-gray-500">View your campaigns</p>
          </div>
        </Link>
      </div>
    </div>
  );
};
