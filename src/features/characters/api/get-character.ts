import { useEffect, useState } from "react";
import { API_URL } from "../../../config/api";
import type { Character } from "../types/character";



export const getCharacter = async (id: string) => {
    if (!id) throw new Error("ID is required");
    const response = await fetch(`${API_URL}/character/${id}`).then(r => r.json())
    return response[0] as Character;
};

export const useCharacter = (id?: string) => {
    const [character, setCharacter] = useState<Character | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    
    useEffect(() => {
        const fetchCharacter = async () => {
            const data = await getCharacter(id as string);
            setCharacter(data);
            setIsLoading(false);
        };
        fetchCharacter();
    }, [id]);

    return { character, isLoading };
};