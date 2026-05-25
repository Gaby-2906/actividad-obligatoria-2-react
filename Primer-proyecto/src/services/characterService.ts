import { Character, ApiResponse } from '../types/character.types';


export const getCatalogoAPI = async (): Promise<Character[]> => {
  try {
    const response = await fetch("https://rickandmortyapi.com/api/character");
    
    if (!response.ok) {
      throw new Error("Error en la petición a la API");
    }

    const data: ApiResponse = await response.json();
    return data.results; 
  } catch (error) {
    console.error("Error al traer los personajes de la API:", error);
    return []; 
  }
};

