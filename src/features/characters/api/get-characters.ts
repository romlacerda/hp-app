import { useEffect, useState } from "react";
import type { Character } from "../types/character";
import { API_URL } from "../../../config/api";


export const getCharacters = async (role?: "students" | "staff") => {
  
let url = `${API_URL}/characters`;

  if (role) {   
    url += `/${role}`;
  }

  const response = await fetch(url).then(r => r.json())
  return response as Character[];
};

export const useCharacters = (role?: "students" | "staff") => {
  const [characters, setCharacters] = useState<Character[]>([]);

  const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
      const fetchCharacters = async () => {
        const data = await getCharacters(role);
        setCharacters(data);
        setIsLoading(false);
      };
      fetchCharacters();
    }, [role]);

  return { characters, isLoading };
};