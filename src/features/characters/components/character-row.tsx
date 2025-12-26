import { Calendar, Castle } from "lucide-react";
import type { Character } from "../types/character";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { HOUSES } from "../../../utils/houses";

type Props = {
  character: Character;
};

export const CharacterRow = ({ character }: Props) => {
  return (
    <div
      key={character.id || character.name}
      className={`border-2 rounded-lg p-4 hover:shadow-md transition-all ${
        character.house
          ? `${HOUSES[character.house].softColor} ${HOUSES[character.house].borderColor}`
          : `bg-white border-gray-200`
      }`}
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          {character.image ? (
            <img
              src={character.image}
              alt={character.name}
              className="w-16 h-16 rounded-lg object-cover border-2 border-white shadow-sm"
            />
          ) : (
            <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center border-2 border-white shadow-sm">
              <span className="text-2xl font-bold text-white">
                {character.name.charAt(0)}
              </span>
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            {character.name}
          </h3>

          <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
            {character.house && (
              <span className="font-medium flex items-center gap-1">
                <Castle size={16} /> {character.house}
              </span>
            )}
            {character.species && character.species !== "human" && (
              <span className="text-gray-600">✨ {character.species}</span>
            )}
            {character.dateOfBirth && (
              <span className="text-gray-600 flex items-center gap-1">
                <Calendar size={16} /> {character.dateOfBirth}
              </span>
            )}
          </div>

          {character.actor && (
            <p className="text-sm text-gray-500 mt-1">{character.actor}</p>
          )}
        </div>

        <Link to="/characters/$id" params={{ id: character.id }}>
          <button className="cursor-pointer flex items-center gap-1 px-4 py-2 rounded-lg bg-white/80 hover:bg-white border border-gray-300 font-medium text-sm transition-all hover:shadow-sm">
            See more
            <ArrowRight className="w-4 h-4" />
          </button>
        </Link>
      </div>
    </div>
  );
};
