/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useContext } from "react";
import type { ReactNode } from "react";
import { HOUSES } from "../utils/houses";

type HouseType = keyof typeof HOUSES;

type AppContextType = {
  house: HouseType | null;
  setHouse: (house: HouseType | null) => void;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [house, setHouse] = useState<HouseType | null>("Gryffindor");

  return (
    <AppContext.Provider value={{ house, setHouse }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
