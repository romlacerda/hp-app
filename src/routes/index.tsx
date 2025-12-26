import { createFileRoute } from "@tanstack/react-router";
import { Card } from "../components/card";
import { GraduationCap, LibraryBig, User, WandSparkles } from "lucide-react";
import { PageCard } from "../components/page-card";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <section className="mx-auto py-4 px-4">
      <Card className="flex flex-col gap-y-12">
        <div className="flex flex-col gap-y-4">
          <h2 className="text-2xl font-bold">Welcome to Hogwarts!</h2>
          <p>
            Explore the magical world of Harry Potter. Discover characters,
            students, and staff members from the wizarding world.
          </p>
        </div>

        <div className="flex min-w-2xl justify-center mx-auto gap-4">
          <PageCard
            to="/characters"
            title="All Characters"
            description="Explore all characters of Harry Potter."
            icon={<User />}
          />
          <PageCard
            to="/characters"
            search={{ role: "students" }}
            title="All Students"
            description="Explore the students of Hogwarts."
            icon={<GraduationCap />}
          />
          <PageCard
            to="/characters"
            search={{ role: "staff" }}
            title="All Staff"
            description="Explore the staff of Hogwarts."
            icon={<LibraryBig />}
          />
          <PageCard
            to="/spells"
            title="All Spells"
            description="Explore the spells of Harry Potter."
            icon={<WandSparkles />}
          />
        </div>
      </Card>
    </section>
  );
}
