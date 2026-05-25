import { Character } from '../types/character.types';
import { ItemCard } from './ItemCard'; 

interface GridResultadosProps {
  characters: Character[];
}

export const GridResultados = ({ characters }: GridResultadosProps) => {
  return (
    <div className="grid-container">
      {characters.map((char) => (
        <ItemCard key={char.id} character={char} /> 
      ))}
    </div>
  );
};

