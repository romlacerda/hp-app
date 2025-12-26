import { createRootRoute, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { TopBar } from "../components/top-bar";
import { HOUSES } from "../utils/houses";
import { AppProvider, useApp } from "../contexts/app-context";
import { HousesBar } from "../components/houses-bar";

export const Route = createRootRoute({
  component: () => <Root />,
});

function Root() {
  return (
    <AppProvider>
      <RootContent />
    </AppProvider>
  );
}

function RootContent() {
  const { house } = useApp();

  return (
    <>
      <TopBar color={house ? HOUSES[house].mainColor : "bg-white"} />
      <HousesBar />
      <Outlet />
      <TanStackRouterDevtools />
    </>
  );
}
