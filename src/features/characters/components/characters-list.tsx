import { useCharacters } from "../api/get-characters";
import { CharacterRow } from "./character-row";
import { Loading } from "../../../components/loading";

type Props = {
  role?: "students" | "staff";
};

export const CharactersList = ({ role }: Props) => {
  const { characters, isLoading } = useCharacters(role);

  if (isLoading) {
    return <Loading />;
  }

  if (!characters || characters.length === 0) {
    return <div className="text-center py-12">No characters found</div>;
  }

  return (
    <div className="space-y-3 w-full">
      {characters?.map((character) => (
        <CharacterRow key={character.id} character={character} />
      ))}
    </div>
  );
};
