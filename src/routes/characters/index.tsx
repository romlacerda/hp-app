import { createFileRoute, Link } from "@tanstack/react-router";
import { Card } from "../../components/card";
import { CharactersList } from "../../features/characters/components/characters-list";
import { ArrowLeft } from "lucide-react";
import { Button } from "../../components/button";

type CharactersSearch = {
  role?: "students" | "staff";
};

export const Route = createFileRoute("/characters/")({
  component: Characters,
  validateSearch: (search: Record<string, unknown>): CharactersSearch => {
    return {
      role:
        search.role === "students" || search.role === "staff"
          ? search.role
          : undefined,
    };
  },
});

function Characters() {
  const { role } = Route.useSearch();

  const getTitle = () => {
    if (role === "students") return "All Students";
    if (role === "staff") return "All Staff";
    return "All Characters";
  };

  const getDescription = () => {
    if (role === "students") return "Explore the students of Hogwarts.";
    if (role === "staff") return "Explore the staff of Hogwarts.";
    return "Explore all characters from the Harry Potter universe.";
  };

  return (
    <section className="mx-auto py-4 px-4">
      <Card className="flex flex-col gap-y-6">
        <div className="flex items-center justify-between border-b pb-4 border-gray-200">
          <Link to="/">
            <Button>
              <ArrowLeft className="w-4 h-4" />
              Back to home
            </Button>
          </Link>
        </div>
        <div className="flex flex-col gap-y-6">
          <div className="text-center">
            <h2 className="text-3xl font-semibold text-gray-900">
              {getTitle()}
            </h2>
            <p className="mt-2 text-gray-600">{getDescription()}</p>
          </div>

          <div className="mt-4">
            <CharactersList role={role} />
          </div>
        </div>
      </Card>
    </section>
  );
}
