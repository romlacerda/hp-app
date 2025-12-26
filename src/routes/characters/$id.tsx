import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Calendar, Dog, Sparkles, Star, User } from "lucide-react";
import { Card } from "../../components/card";
import { HOUSES } from "../../utils/houses";
import { useCharacter } from "../../features/characters/api/get-character";
import { CharacterInfo } from "../../features/characters/components/character-info";
import { Loading } from "../../components/loading";
import { useState } from "react";
import { Button } from "../../components/button";

export const Route = createFileRoute("/characters/$id")({
  component: CharacterDetail,
});

function CharacterDetail() {
  const { id } = Route.useParams();
  const { character, isLoading } = useCharacter(id as string);
  const [isFavorite, setIsFavorite] = useState(false);

  const handleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  if (isLoading) {
    return (
      <section className="mx-auto py-4 px-4 max-w-4xl h-full">
        <Loading />
      </section>
    );
  }

  if (!character) {
    return (
      <section className="mx-auto py-4 px-4 max-w-4xl">
        <Card>
          <div className="text-center py-12">
            <p className="text-lg">Character not found</p>
            <Link to="/characters">
              <Button>
                <ArrowLeft size={16} />
                Back to characters
              </Button>
            </Link>
          </div>
        </Card>
      </section>
    );
  }

  return (
    <section className="mx-auto py-4 px-4 max-w-4xl">
      <Card>
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between border-b pb-4 border-gray-200">
            <Link to="/characters">
              <Button>
                <ArrowLeft size={16} />
                Back
              </Button>
            </Link>
          </div>

          <div>
            <div className="flex flex-col md:flex-row gap-6">
              <div>
                {character.image ? (
                  <img
                    src={character.image}
                    alt={character.name}
                    className="w-48 h-48 rounded-lg object-cover border-2 border-white shadow-lg"
                  />
                ) : (
                  <div className="w-48 h-48 rounded-lg bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center border-2 border-white shadow-lg">
                    <span className="text-6xl font-bold text-white">
                      {character.name.charAt(0)}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex-1 space-y-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                    {character.name}
                    <Star
                      className="size-6 cursor-pointer hover:text-yellow-500 transition-all"
                      onClick={handleFavorite}
                      fill={isFavorite ? "yellow" : "none"}
                    />
                  </h1>
                  {character.house && (
                    <span
                      className={`inline-block px-3 py-1 rounded-full border-2 font-semibold text-sm ${HOUSES[character.house].softColor} ${HOUSES[character.house].borderColor}`}
                    >
                      {character.house}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {character.dateOfBirth && (
                    <CharacterInfo
                      label="Born"
                      value={character.dateOfBirth}
                      icon={<Calendar size={16} />}
                    />
                  )}

                  {character.species && (
                    <CharacterInfo
                      label="Species"
                      value={character.species}
                      icon={<Sparkles size={16} />}
                    />
                  )}

                  {character.actor && (
                    <CharacterInfo
                      label="Portrayed by"
                      value={character.actor}
                      icon={<User size={16} />}
                    />
                  )}

                  {character.patronus && (
                    <CharacterInfo
                      label="Patronus"
                      value={character.patronus}
                      icon={<Dog size={16} />}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </section>
  );
}
